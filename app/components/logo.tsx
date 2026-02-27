import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

const Logo = () => {
  const router = useRouter();

  const handleLogoPress = () => {
    router.push('/login');
  };

  return (
    <Pressable onPress={handleLogoPress}>
      <Text style={styles.logoText}>Toolly</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  logoText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#6200ee',
  },
});

export default Logo;