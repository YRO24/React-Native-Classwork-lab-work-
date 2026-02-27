import { Stack } from "expo-router";

export default function RootLayout() {
  return <Stack screenOptions={{
    headerShown: false
  }} >
    <Stack.Screen name="index" />
    <Stack.Screen name="login" />
    <Stack.Screen name="home" />
    <Stack.Screen name="calculator" />
    <Stack.Screen name="converter" />
    <Stack.Screen name="bmi" />
    <Stack.Screen name="age" />
    <Stack.Screen name="tip" />
    <Stack.Screen name="percentage" />
  </Stack>
}
