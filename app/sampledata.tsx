import AsyncStorage from '@react-native-async-storage/async-storage'
import { openDatabaseSync } from 'expo-sqlite'
import React, { useEffect, useState } from 'react'
import {
    ActivityIndicator,
    Alert,
    FlatList,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native'

// Initialize SQLite database
const db = openDatabaseSync('postsDatabase.db')

interface Post {
  userId: number
  id: number
  title: string
  body: string
}

const Sampledata = () => {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(false)
  const [refreshing, setRefreshing] = useState(false)
  const [dataSource, setDataSource] = useState('api') // 'api', 'async-storage', or 'sqlite'

  // Initialize SQLite table
  useEffect(() => {
    initializeDatabase()
  }, [])

  const initializeDatabase = async () => {
    try {
      await db.execAsync(`
        CREATE TABLE IF NOT EXISTS posts (
          id INTEGER PRIMARY KEY,
          userId INTEGER,
          title TEXT,
          body TEXT
        );
      `)
      console.log('Database initialized successfully')
    } catch (error) {
      console.error('Error initializing database:', error)
    }
  }

  // Fetch data from API using Fetch API and async/await
  const fetchDataFromAPI = async () => {
    setLoading(true)
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts')
      const data: Post[] = await response.json()
      // Limit to first 10 posts for better performance
      const limitedData = data.slice(0, 10)
      setPosts(limitedData)
      setDataSource('api')

      // Save to AsyncStorage
      await saveToAsyncStorage(limitedData)

      // Save to SQLite
      await saveToDB(limitedData)

      Alert.alert('Success', 'Data fetched from API and saved to storage')
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch data from API')
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  // Save data to AsyncStorage
  const saveToAsyncStorage = async (data: Post[]) => {
    try {
      await AsyncStorage.setItem('postsData', JSON.stringify(data))
      console.log('Data saved to AsyncStorage')
    } catch (error) {
      console.error('Error saving to AsyncStorage:', error)
    }
  }

  // Retrieve data from AsyncStorage
  const retrieveFromAsyncStorage = async () => {
    setLoading(true)
    try {
      const data = await AsyncStorage.getItem('postsData')
      if (data) {
        const parsedData: Post[] = JSON.parse(data)
        setPosts(parsedData)
        setDataSource('async-storage')
        Alert.alert('Success', 'Data retrieved from AsyncStorage')
      } else {
        Alert.alert('Info', 'No data in AsyncStorage. Fetch from API first.')
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to retrieve from AsyncStorage')
      console.error('Error retrieving data:', error)
    } finally {
      setLoading(false)
    }
  }

  // Save data to SQLite
  const saveToDB = async (data: Post[]) => {
    try {
      // Clear existing data
      await db.execAsync('DELETE FROM posts')

      // Insert new data
      for (const post of data) {
        await db.runAsync(
          'INSERT INTO posts (id, userId, title, body) VALUES (?, ?, ?, ?)',
          [post.id, post.userId, post.title, post.body]
        )
      }
      console.log('Data saved to SQLite')
    } catch (error) {
      console.error('Error saving to SQLite:', error)
    }
  }

  // Retrieve data from SQLite
  const retrieveFromSQLite = async () => {
    setLoading(true)
    try {
      const result = await db.getAllAsync('SELECT * FROM posts')
      if (result && result.length > 0) {
        setPosts(result as Post[])
        setDataSource('sqlite')
        Alert.alert('Success', 'Data retrieved from SQLite')
      } else {
        Alert.alert('Info', 'No data in SQLite. Fetch from API first.')
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to retrieve from SQLite')
      console.error('Error retrieving data:', error)
    } finally {
      setLoading(false)
    }
  }

  // Clear all data
  const clearAllData = async () => {
    try {
      await AsyncStorage.removeItem('postsData')
      await db.execAsync('DELETE FROM posts')
      setPosts([])
      setDataSource('api')
      Alert.alert('Success', 'All data cleared')
    } catch (error) {
      Alert.alert('Error', 'Failed to clear data')
      console.error('Error clearing data:', error)
    }
  }

  // Render post item for FlatList
  const renderPostItem = ({ item }: { item: Post }) => (
    <View style={styles.postContainer}>
      <Text style={styles.postId}>Post #{item.id}</Text>
      <Text style={styles.postTitle}>{item.title}</Text>
      <Text style={styles.postBody} numberOfLines={3}>
        {item.body}
      </Text>
      <Text style={styles.userId}>By User {item.userId}</Text>
    </View>
  )

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>📱 Sample Data Demo</Text>
      <Text style={styles.subtitle}>
        Data Source: <Text style={styles.sourceHighlight}>{dataSource.toUpperCase()}</Text>
      </Text>
      <Text style={styles.infoText}>Posts Loaded: {posts.length}</Text>

      {/* Control Buttons */}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity style={[styles.button, styles.fetchButton]} onPress={fetchDataFromAPI}>
          <Text style={styles.buttonText}>🔗 Fetch from API</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.asyncButton]} onPress={retrieveFromAsyncStorage}>
          <Text style={styles.buttonText}>💾 AsyncStorage</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.dbButton]} onPress={retrieveFromSQLite}>
          <Text style={styles.buttonText}>🗄️ SQLite</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.clearButton]} onPress={clearAllData}>
          <Text style={styles.buttonText}>🗑️ Clear All</Text>
        </TouchableOpacity>
      </View>

      {/* Loading Indicator */}
      {loading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#0066cc" />
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      )}

      {/* Posts List */}
      {posts.length > 0 && !loading && (
        <>
          <Text style={styles.listHeader}>📝 Posts List</Text>
          <FlatList
            data={posts}
            renderItem={renderPostItem}
            keyExtractor={(item) => item.id.toString()}
            scrollEnabled={false}
            contentContainerStyle={styles.listContainer}
          />
        </>
      )}

      {/* Empty State */}
      {posts.length === 0 && !loading && (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No data loaded yet.</Text>
          <Text style={styles.emptySubtext}>Tap "Fetch from API" to get started!</Text>
        </View>
      )}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    padding: 16,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
    marginTop: 10,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  sourceHighlight: {
    fontWeight: 'bold',
    color: '#0066cc',
  },
  infoText: {
    fontSize: 12,
    color: '#999',
    marginBottom: 16,
  },
  buttonsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  button: {
    flex: 1,
    minWidth: '47%',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fetchButton: {
    backgroundColor: '#0066cc',
  },
  asyncButton: {
    backgroundColor: '#ff9800',
  },
  dbButton: {
    backgroundColor: '#4caf50',
  },
  clearButton: {
    backgroundColor: '#f44336',
  },
  buttonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 12,
    textAlign: 'center',
  },
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  loadingText: {
    marginTop: 10,
    color: '#666',
    fontSize: 14,
  },
  listHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  listContainer: {
    paddingBottom: 20,
  },
  postContainer: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#0066cc',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  postId: {
    fontSize: 10,
    color: '#999',
    marginBottom: 4,
  },
  postTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  postBody: {
    fontSize: 12,
    color: '#666',
    lineHeight: 18,
    marginBottom: 8,
  },
  userId: {
    fontSize: 11,
    color: '#0066cc',
    fontWeight: '500',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#999',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#ccc',
  },
})

export default Sampledata