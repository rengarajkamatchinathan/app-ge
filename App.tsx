import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import SignUpScreen from './screens/SignUpScreen';
import OTPVerificationScreen from './screens/OTPVerificationScreen';
import UserDetailsScreen from './screens/UserDetailsScreen';
import HomeScreen from './screens/HomeScreen';

export type RootStackParamList = {
  SignUp: undefined;
  OTPVerification: { phoneNumber: string };
  UserDetails: { phoneNumber: string };
  Home: { userDetails: { name: string; email: string; mobile: string } };
};

const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Stack.Navigator
        initialRouteName="SignUp"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="SignUp" component={SignUpScreen} />
        <Stack.Screen name="OTPVerification" component={OTPVerificationScreen} />
        <Stack.Screen name="UserDetails" component={UserDetailsScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}