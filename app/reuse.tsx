import React, { useState } from 'react';
import {
  Pressable,
  Text,
  useWindowDimensions,
  View
} from 'react-native';
const LIGHT_LEAF_GREEN = '#90EE90';
const DARK_LEAF_GREEN = '#2D5016';
const Reuse = () => {
     const {width,height} = useWindowDimensions();
      const [backgroundColor, setBackgroundColor] = useState(LIGHT_LEAF_GREEN);
      
      const handleLogoPress = () => {
        setBackgroundColor(backgroundColor === LIGHT_LEAF_GREEN ? DARK_LEAF_GREEN : LIGHT_LEAF_GREEN);
      };
      const handleTextInp = () =>{
        setBackgroundColor(backgroundColor === LIGHT_LEAF_GREEN ? DARK_LEAF_GREEN:LIGHT_LEAF_GREEN);
      };
  return (
    <View style={{
      flexDirection:"column",
      justifyContent:'center',
      alignItems:'center',
      height:height,
      width:width,
      backgroundColor: backgroundColor}}
      >
        <Text style={{
                fontSize: 40,
                fontWeight: 'bold',
                marginBottom: 50,
                color: backgroundColor === LIGHT_LEAF_GREEN ? '#000' : '#fff'
              }}>
                tooly
              </Text>
              
              <Pressable 
                onPress={handleLogoPress}
                style={{
                  width: 120,
                  height: 120,
                  backgroundColor: '#000',
                  borderRadius: 10,
                  justifyContent: 'center',
                  alignItems: 'center'
                }}
              >
                <Text style={{
                  color: '#666',
                  fontSize: 14
                }}>
                  Will figure out how to add the logo here
                </Text>
              </Pressable>
              <TextInput onChange={handleTextInp}
              style={{
                backgroundColor:'#000',
                color:'#fff',
                marginTop:50,
                height:height*0.1,
                width:width*0.35,
                fontSize: 32,
                borderRadius:30,
                textAlign:'center'
              }}
              placeholder='Epilepsy warning'></TextInput>
    </View>
  )
}

export default Reuse