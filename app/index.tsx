import React from 'react';
import { useWindowDimensions, View } from 'react-native';
import { useTheme } from '../store/hooks';
import { ThemeColors } from '../theme/colors';
import Logo from './components/logo';

const Index = () => {
  const {width,height} = useWindowDimensions();
  const { theme } = useTheme();
  const colors = ThemeColors[theme];
  return (
    <View style={{
      justifyContent:"center",
      alignItems:"center",
      width:width,
      height:height,
      backgroundColor:colors.background
    }}>
     <Logo />
    </View>
  );
}

export default Index