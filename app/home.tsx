import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import AnimatedButton from './components/AnimatedButton';
import { useUser } from '../context/UserContext';
import { useTheme } from '../store/hooks';
import { ThemeColors } from '../theme/colors';

const Home = () => {
  const navigation = useNavigation<any>();
  const { theme, toggleTheme } = useTheme();
  const { username, setUsername } = useUser();
  const colors = ThemeColors[theme];

  const tools = [
    { name: 'Calculator', route: '/calculator' },
    { name: 'Unit Converter', route: '/converter' },
    { name: 'BMI Calculator', route: '/bmi' },
    { name: 'Age Calculator', route: '/age' },
    { name: 'Tip Calculator', route: '/tip' },
    { name: 'Percentage', route: '/percentage' },
    { name: 'Sampledata', route:'/sampledata'},
    { name: 'Animations', route: '/animations' },
    { name: 'Device Hardware', route: '/hardware' },
  ];

  const handleLogout = () => {
    setUsername(null);
    navigation.navigate('login');
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ backgroundColor: colors.primary, paddingTop: 50, paddingBottom: 20, paddingHorizontal: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <View>
          <Text style={{ fontSize: 28, fontWeight: 'bold', color: 'white' }}>Toolly</Text>
          {username && <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)' }}>Welcome, {username}!</Text>}
        </View>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <AnimatedButton
            onPress={toggleTheme}
            title={theme === 'light' ? '🌙' : '☀️'}
            style={{ backgroundColor: 'rgba(255,255,255,0.3)', paddingVertical: 8, paddingHorizontal: 12 }}
            textStyle={{ color: 'white', fontWeight: '600', fontSize: 12 }}
          />
          <AnimatedButton
            onPress={handleLogout}
            title="Logout"
            style={{ backgroundColor: 'rgba(255,255,255,0.3)', paddingVertical: 8, paddingHorizontal: 16 }}
            textStyle={{ color: 'white', fontWeight: '600', fontSize: 14 }}
          />
        </View>
      </View>

      <ScrollView style={{ flex: 1, padding: 20 }} contentContainerStyle={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingBottom: 20 }}>
        {tools.map((tool, index) => (
          <AnimatedButton
            key={index}
            onPress={() => navigation.navigate(tool.route.substring(1))}
            title={tool.name}
            style={{
              width: '48%',
              backgroundColor: colors.background,
              padding: 20,
              marginBottom: 16,
              alignItems: 'center',
              shadowColor: 'black',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 3,
            }}
            textStyle={{ fontSize: 14, fontWeight: '600', color: colors.text, textAlign: 'center' }}
          />
        ))}
      </ScrollView>
    </View>
  );
};

export default Home;
