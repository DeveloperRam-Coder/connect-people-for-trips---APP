import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { colors } from '../theme/colors';
import client from '../api/client';
import { useAuthStore } from '../store/authStore';
import { Image } from 'react-native';

export const SignupScreen = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation<any>();
  const login = useAuthStore((state) => state.login);

  const handleSignup = async () => {
    if (!name || !email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    setLoading(true);
    try {
      const response = await client.post('/users/signup', { name, email, password });
      await login(response.data);
      // Navigation will happen automatically via AppNavigator when user state updates
      setLoading(false);
    } catch (error: any) {
      Alert.alert('Error', error.response?.data?.message || 'Signup failed');
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[colors.background, '#2c3e50']}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      />
      <View style={styles.content} >
        <Image
          source={require('../../assets/images/ConnectPeople_for_Trips-removebg-preview.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <View style={styles.divider} />

        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Join us to connect for trips</Text>

        <Input
          placeholder="Full Name"
          value={name}
          onChangeText={setName}
        />
        <Input
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <Input
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <Button title="Sign Up" onPress={handleSignup} loading={loading} />

        <Button
          title="Already have an account? Login"
          onPress={() => navigation.navigate('Login')}
          variant="glass"
          style={{ marginTop: 16 }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',

  },
  content: {
    padding: 20,
    alignItems: 'center', // center horizontally

  },
  logo: {
    width: '100%',        // full width
    height: 250,          // adjust height as needed
    // marginBottom: 32,     // space below image
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
    textAlign: 'center',  // center text

  },
  subtitle: {
    fontSize: 16,
    color: colors.glass.textSecondary,
    marginBottom: 32,
    textAlign: 'center',  // center text

  },
  divider: {
    width: '100%',          // length of the divider
    height: 1,             // thickness
    backgroundColor: colors.glass.textSecondary, // light color
    marginVertical: 24,    // space above & below
    alignSelf: 'center',   // center the line
  },

});
