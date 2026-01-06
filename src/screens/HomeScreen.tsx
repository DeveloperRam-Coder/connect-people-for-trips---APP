import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { GlassView } from '../components/GlassView';
import { Button } from '../components/Button';
import { colors } from '../theme/colors';
import client from '../api/client';
import { User } from '../types';
import { useAuthStore } from '../store/authStore';
import { SafeAreaView } from 'react-native-safe-area-context';

export const HomeScreen = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const currentUser = useAuthStore((state) => state.user);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await client.get('/users');
      setUsers(response.data.filter((u: User) => u.id !== currentUser?.id));
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const sendTripRequest = async (receiverId: string) => {
    if (!currentUser) return;
    try {
      await client.post('/trip-requests', {
        senderId: currentUser.id,
        receiverId,
        message: 'Hey! I would like to connect for a trip.',
      });
      Alert.alert('Success', 'Trip request sent!');
    } catch (error: any) {
      if (error.response?.status === 409) { // Conflict/Duplicate
         Alert.alert('Info', 'Request already sent.');
      } else {
         Alert.alert('Error', error.response?.data?.message || 'Failed to send request');
      }
    }
  };

  const renderItem = ({ item }: { item: User }) => (
    <GlassView style={styles.card}>
      <View style={styles.cardContent}>
        <View style={styles.avatarPlaceholder}>
          <Text style={styles.avatarText}>{item.name[0].toUpperCase()}</Text>
        </View>
        <View style={styles.info}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.location}>{item.location || 'Unknown Location'}</Text>
          <Text style={styles.bio} numberOfLines={2}>{item.bio || 'No bio available'}</Text>
        </View>
      </View>
      <Button
        title="Connect"
        onPress={() => sendTripRequest(item.id)}
        style={{ marginTop: 12 }}
        variant="secondary"
      />
    </GlassView>
  );

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[colors.background, '#2c3e50']}
        style={StyleSheet.absoluteFill}
      />
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Discover People</Text>
        </View>
        <FlatList
          data={users}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          refreshing={loading}
          onRefresh={fetchUsers}
        />
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
  },
  list: {
    padding: 20,
    gap: 16,
  },
  card: {
    padding: 16,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarPlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  avatarText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  info: {
    flex: 1,
  },
  name: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  location: {
    color: colors.glass.textSecondary,
    fontSize: 14,
    marginBottom: 4,
  },
  bio: {
    color: colors.glass.textSecondary,
    fontSize: 14,
  },
});
