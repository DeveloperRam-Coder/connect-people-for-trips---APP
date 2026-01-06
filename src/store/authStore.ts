import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import { User } from '../types';

interface AuthState {
  user: User | null;
  isLoading: boolean;
  login: (user: User) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: true,
  login: async (user) => {
    await SecureStore.setItemAsync('user', JSON.stringify(user));
    set({ user, isLoading: false });
  },
  logout: async () => {
    await SecureStore.deleteItemAsync('user');
    set({ user: null });
  },
  checkAuth: async () => {
    try {
      const userStr = await SecureStore.getItemAsync('user');
      if (userStr) {
        set({ user: JSON.parse(userStr), isLoading: false });
      } else {
        set({ isLoading: false });
      }
    } catch (e) {
      set({ isLoading: false });
    }
  },
}));
