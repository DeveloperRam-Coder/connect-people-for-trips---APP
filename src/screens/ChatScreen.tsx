import React, { useEffect, useState, useRef } from 'react';
import { View, Text, FlatList, StyleSheet, KeyboardAvoidingView, Platform, TextInput, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRoute } from '@react-navigation/native';
import { io, Socket } from 'socket.io-client';
import { GlassView } from '../components/GlassView';
import { colors } from '../theme/colors';
import client, { BASE_URL } from '../api/client';
import { Message } from '../types';
import { useAuthStore } from '../store/authStore';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Send } from 'lucide-react-native';

export const ChatScreen = () => {
  const route = useRoute<any>();
  const { otherUserId, otherUserName } = route.params;
  const currentUser = useAuthStore((state) => state.user);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const socketRef = useRef<Socket | null>(null);
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    // Fetch history
    fetchHistory();

    // Connect Socket
    if (currentUser) {
      socketRef.current = io(BASE_URL, {
        query: { userId: currentUser.id },
      });

      socketRef.current.on('connect', () => {
        console.log('Connected to socket');
      });

      socketRef.current.on('newMessage', (message: Message) => {
        setMessages((prev) => {
            // Avoid duplicates if we already added it optimistically
            if (prev.find(m => m.id === message.id)) return prev;
            return [...prev, message];
        });
        setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
      });
    }

    return () => {
      socketRef.current?.disconnect();
    };
  }, []);

  const fetchHistory = async () => {
    if (!currentUser) return;
    try {
      const response = await client.get(`/messages?user1Id=${currentUser.id}&user2Id=${otherUserId}`);
      setMessages(response.data);
      setTimeout(() => flatListRef.current?.scrollToEnd({ animated: false }), 100);
    } catch (error) {
      console.error(error);
    }
  };

  const sendMessage = () => {
    if (!newMessage.trim() || !currentUser) return;

    const messagePayload = {
      senderId: currentUser.id,
      receiverId: otherUserId,
      content: newMessage,
    };

    socketRef.current?.emit('sendMessage', messagePayload, (response: Message) => {
        setMessages((prev) => [...prev, response]);
        setNewMessage('');
        setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
    });
  };

  const renderItem = ({ item }: { item: Message }) => {
    const isMe = item.senderId === currentUser?.id;
    return (
      <View style={[styles.messageContainer, isMe ? styles.myMessage : styles.otherMessage]}>
        <GlassView style={[styles.messageBubble, isMe ? styles.myBubble : styles.otherBubble]} intensity={isMe ? 40 : 20}>
          <Text style={styles.messageText}>{item.content}</Text>
        </GlassView>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[colors.background, '#2c3e50']}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      />
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>{otherUserName}</Text>
        </View>
        
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderItem}
          keyExtractor={(item) => item.id || Math.random().toString()}
          contentContainerStyle={styles.list}
        />
        
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <GlassView style={styles.inputContainer} intensity={30}>
            <TextInput
              style={styles.input}
              value={newMessage}
              onChangeText={setNewMessage}
              placeholder="Type a message..."
              placeholderTextColor={colors.glass.textSecondary}
            />
            <TouchableOpacity onPress={sendMessage}>
                <Send color="white" size={24} />
            </TouchableOpacity>
          </GlassView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.glass.border,
  },
  headerTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  list: {
    padding: 16,
  },
  messageContainer: {
    marginBottom: 12,
    flexDirection: 'row',
  },
  myMessage: {
    justifyContent: 'flex-end',
  },
  otherMessage: {
    justifyContent: 'flex-start',
  },
  messageBubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 16,
  },
  myBubble: {
    borderBottomRightRadius: 4,
    backgroundColor: 'rgba(138, 43, 226, 0.3)', // Purple tint
  },
  otherBubble: {
    borderBottomLeftRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  messageText: {
    color: 'white',
    fontSize: 16,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    margin: 16,
    borderRadius: 30,
  },
  input: {
    flex: 1,
    color: 'white',
    marginRight: 12,
    fontSize: 16,
  },
});
