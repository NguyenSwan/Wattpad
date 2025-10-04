import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import React from "react";
import LoginScreen from "../screens/Login/LoginScreen.tsx";

export type RootStackParamList = {
    Home: undefined;
    Login: undefined;
    Register: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

const AppNavigator: React.FC<{ initialRouteName?: 'Login' | 'Home' }> = ({ initialRouteName = 'Login' }) => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={initialRouteName}>
       <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
         {/* <Stack.Screen name="Register" component={RegisterScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} /> */}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;