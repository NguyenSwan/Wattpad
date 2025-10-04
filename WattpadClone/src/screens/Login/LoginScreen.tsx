import React, { useState } from 'react'
import  Snackbar  from '../../components/Snackbar/Snackbar.tsx';
import { styles } from './LoginScreen.ts';
import { authApi } from "../../api/authApi.ts";
import { Button, TextInput, View } from 'react-native';

const LoginScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [snackbar, setSnackbar] = useState({ visible: false, message: "" });

  const handleLogin = async () => {
    const res = await authApi.login(email, password);

    if (!res.success) {
      setSnackbar({ visible: true, message: res.message });
    } else {
      setSnackbar({ visible: true, message: "Đăng nhập thành công!" });
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <Button title="Login" onPress={handleLogin} />

      <Snackbar
        visible={snackbar.visible}
        message={snackbar.message}
        onHide={() => setSnackbar({ ...snackbar, visible: false })}
      />
    </View>
  );
}

export default LoginScreen
