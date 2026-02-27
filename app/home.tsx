import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

const Home = () => {
  const router = useRouter();

  const tools = [
    { name: 'Calculator', route: '/calculator' },
    { name: 'Unit Converter', route: '/converter' },
    { name: 'BMI Calculator', route: '/bmi' },
    { name: 'Age Calculator', route: '/age' },
    { name: 'Tip Calculator', route: '/tip' },
    { name: 'Percentage', route: '/percentage' },
  ];

  const handleLogout = () => {
    router.push('/login');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Toolly</Text>
        <Pressable onPress={handleLogout} style={styles.logoutBtn}>
          <Text style={styles.logoutText}>Logout</Text>
        </Pressable>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.grid}>
        {tools.map((tool, index) => (
          <Pressable
            key={index}
            onPress={() => router.push(tool.route)}
            style={({ pressed }) => [
              styles.toolCard,
              { opacity: pressed ? 0.7 : 1 }
            ]}
          >
            <Text style={styles.toolName}>{tool.name}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#6200ee',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  logoutBtn: {
    backgroundColor: 'rgba(255,255,255,0.3)',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 0,
  },
  logoutText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingBottom: 20,
  },
  toolCard: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 0,
    padding: 20,
    marginBottom: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  toolName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
});

export default Home;
