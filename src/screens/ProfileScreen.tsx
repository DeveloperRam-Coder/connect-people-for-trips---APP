import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { GlassView } from '../components/GlassView';
import { Button } from '../components/Button';
import { colors } from '../theme/colors';
import { useAuthStore } from '../store/authStore';
import { SafeAreaView } from 'react-native-safe-area-context';

export const ProfileScreen = () => {
  const { user, logout } = useAuthStore();

  if (!user) return null;

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[colors.background, '#2c3e50']}
        style={StyleSheet.absoluteFill}
      />
      <SafeAreaView style={styles.content}>
         <View style={styles.header}>
            <View style={styles.avatarPlaceholder}>
                <Text style={styles.avatarText}>{user.name[0].toUpperCase()}</Text>
            </View>
            <Text style={styles.name}>{user.name}</Text>
            <Text style={styles.email}>{user.email}</Text>
         </View>

         <GlassView style={styles.infoCard}>
            <Text style={styles.label}>Bio</Text>
            <Text style={styles.value}>{user.bio || 'No bio set'}</Text>
            
            <Text style={[styles.label, { marginTop: 16 }]}>Location</Text>
            <Text style={styles.value}>{user.location || 'Unknown'}</Text>
            
            <Text style={[styles.label, { marginTop: 16 }]}>Interests</Text>
            <Text style={styles.value}>{user.interests || 'None'}</Text>
         </GlassView>

         <Button 
            title="Logout" 
            onPress={logout} 
            variant="glass" 
            style={{ marginTop: 32 }}
         />
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  avatarText: {
    color: 'white',
    fontSize: 40,
    fontWeight: 'bold',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  email: {
    fontSize: 16,
    color: colors.glass.textSecondary,
  },
  infoCard: {
    padding: 20,
  },
  label: {
    color: colors.glass.textSecondary,
    fontSize: 14,
    marginBottom: 4,
  },
  value: {
    color: 'white',
    fontSize: 16,
  },
});
