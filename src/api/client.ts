import axios from 'axios';
import { Platform } from 'react-native';

// Use localhost for Web/iOS Simulator, and local IP for Android Device
export const BASE_URL = Platform.OS === 'web' 
  ? 'http://localhost:3000' 
  : 'http://192.168.31.156:3000';

const client = axios.create({
  baseURL: BASE_URL,
});

export default client;
