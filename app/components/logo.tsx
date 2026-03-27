import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { Pressable, Text, useWindowDimensions } from 'react-native';
const Logo = () => {
  const navigation = useNavigation<any>();
  const [width,height] = useWindowDimensions();
  const handleLogoPress = () => {
    navigation.navigate('login');
  };

  return (
    <Pressable onPress={handleLogoPress} style={{

    }}>
      <Text style={{ fontSize: 48, fontWeight: 'bold', color: 'blueviolet', textAlign: 'center' }}>Toolly</Text>
    </Pressable>
  );
};

export default Logo;
