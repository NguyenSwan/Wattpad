import 'react-native-gesture-handler'; // quan trọng: đặt ở đầu entry file
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { setAuthToken } from './src/api/axios';
import AppNavigator from './src/navigation/AppNavigation';

const App: React.FC = () => {
  const [initialRoute, setInitialRoute] = useState<'Login' | 'Home'>('Login');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const check = async () => {
      const token = await AsyncStorage.getItem('token');
      if (token) {
        setAuthToken(token);
        setInitialRoute('Home');
      }
      setLoading(false);
    };
    check();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return <AppNavigator initialRouteName={initialRoute} />;
};

export default App;