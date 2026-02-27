import React from 'react';
import { useWindowDimensions, View } from 'react-native';
import Logo from './components/logo';
const index = () => {
  const {width,height} = useWindowDimensions();
  return (
    <View style={{
      justifyContent:"center",
      alignItems:"center",
      width:width,
      height:height
    }}>
     <Logo />
    </View>
  );
}

export default index