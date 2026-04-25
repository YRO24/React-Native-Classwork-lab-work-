import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { Provider } from 'react-redux';
import { UserProvider } from '../context/UserContext';
import { store } from '../store/store';
import Age from './age';
import Animations from './animations';
import BMI from './bmi';
import Calculator from './calculator';
import Converter from './converter';
import Hardware from './hardware';
import Home from './home';
import Index from './index';
import Login from './login';
import Percentage from './percentage';
import Sampledata from './sampledata';
import Tip from './tip';

const Stack = createNativeStackNavigator();

export type RootStackParamList = {
  index: undefined;
  login: undefined;
  home: undefined;
  calculator: undefined;
  converter: undefined;
  bmi: undefined;
  age: undefined;
  tip: undefined;
  percentage: undefined;
  animations: undefined;
  hardware: undefined;
};

function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="index" component={Index} />
        <Stack.Screen name="login" component={Login} />
        <Stack.Screen name="home" component={Home} />
        <Stack.Screen name="calculator" component={Calculator} />
        <Stack.Screen name="converter" component={Converter} />
        <Stack.Screen name="bmi" component={BMI} />
        <Stack.Screen name="age" component={Age} />
        <Stack.Screen name="tip" component={Tip} />
        <Stack.Screen name="percentage" component={Percentage} />
        <Stack.Screen name="sampledata" component={Sampledata} />
        <Stack.Screen name="animations" component={Animations} />
        <Stack.Screen name="hardware" component={Hardware} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Provider store={store}>
        <UserProvider>
          <RootNavigator />
        </UserProvider>
      </Provider>
    </GestureHandlerRootView>
  );
}
