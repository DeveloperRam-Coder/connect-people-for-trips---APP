import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { GlassView } from '../components/GlassView';
import { Button } from '../components/Button';
import { colors } from '../theme/colors';
import client from '../api/client';
import { TripRequest } from '../types';
import { useAuthStore } from '../store/authStore';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

export const TripRequestsScreen = () => {
  const [requests, setRequests] = useState<TripRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const currentUser = useAuthStore((state) => state.user);
  const navigation = useNavigation<any>();

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    if (!currentUser) return;
    try {
      const response = await client.get(`/trip-requests?userId=${currentUser.id}`);
      setRequests(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id: string, status: 'ACCEPTED' | 'DECLINED') => {
    try {
      await client.patch(`/trip-requests/${id}/status`, { status });
      fetchRequests(); // Refresh list
    } catch (error) {
      Alert.alert('Error', 'Failed to update status');
    }
  };

  const renderItem = ({ item }: { item: TripRequest }) => {
    const isReceived = item.receiverId === currentUser?.id;
    const otherUser = isReceived ? item.sender : item.receiver;

    return (
      <GlassView style={styles.card}>
        <View style={styles.cardContent}>
          <Text style={[
            styles.status, 
            { color: item.status === 'ACCEPTED' ? colors.success : item.status === 'DECLINED' ? colors.error : '#FFD700' }
          ]}>{item.status}</Text>
          <Text style={styles.name}>
            {isReceived ? 'From: ' : 'To: '} {otherUser.name}
          </Text>
          {item.message && <Text style={styles.message}>"{item.message}"</Text>}
        </View>
        
        {item.status === 'PENDING' && isReceived && (
          <View style={styles.actions}>
            <Button
              title="Accept"
              onPress={() => handleStatusUpdate(item.id, 'ACCEPTED')}
              style={{ flex: 1, marginRight: 8 }}
              variant="primary"
            />
            <Button
              title="Decline"
              onPress={() => handleStatusUpdate(item.id, 'DECLINED')}
              style={{ flex: 1, marginLeft: 8 }}
              variant="glass"
            />
          </View>
        )}
        
        {item.status === 'ACCEPTED' && (
           <Button
              title="Chat"
              onPress={() => navigation.navigate('Chat', { 
                otherUserId: otherUser.id, 
                otherUserName: otherUser.name 
              })}
              style={{ marginTop: 12 }}
              variant="secondary"
            />
        )}
      </GlassView>
    );
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[colors.background, '#2c3e50']}
        style={StyleSheet.absoluteFill}
      />
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Trip Requests</Text>
        </View>
        <FlatList
          data={requests}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          refreshing={loading}
          onRefresh={fetchRequests}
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
    marginBottom: 12,
  },
  status: {
    fontWeight: 'bold',
    fontSize: 12,
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  name: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  message: {
    color: colors.glass.textSecondary,
    fontStyle: 'italic',
  },
  actions: {
    flexDirection: 'row',
  },
});
