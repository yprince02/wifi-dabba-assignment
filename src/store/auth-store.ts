import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface User {
  email: string;
  name: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  hasCompletedOnboarding: boolean;
  setUser: (user: User) => Promise<void>;
  logout: () => Promise<void>;
  completeOnboarding: () => Promise<void>;
  loadUser: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  hasCompletedOnboarding: false,

  setUser: async (user: User) => {
    try {
      await AsyncStorage.setItem('user', JSON.stringify(user));
      set({ user, isAuthenticated: true });
    } catch (error) {
      console.error('Error saving user:', error);
    }
  },

  logout: async () => {
    try {
      await AsyncStorage.multiRemove(['user', 'hasCompletedOnboarding']);
      set({ user: null, isAuthenticated: false, hasCompletedOnboarding: false });
    } catch (error) {
      console.error('Error logging out:', error);
    }
  },

  completeOnboarding: async () => {
    try {
      await AsyncStorage.setItem('hasCompletedOnboarding', 'true');
      set({ hasCompletedOnboarding: true });
    } catch (error) {
      console.error('Error completing onboarding:', error);
    }
  },

  loadUser: async () => {
    try {
      const [userStr, onboardingStr] = await Promise.all([
        AsyncStorage.getItem('user'),
        AsyncStorage.getItem('hasCompletedOnboarding'),
      ]);
      
      const user = userStr ? JSON.parse(userStr) : null;
      const hasCompletedOnboarding = onboardingStr === 'true';
      
      set({
        user,
        isAuthenticated: !!user,
        hasCompletedOnboarding,
      });
    } catch (error) {
      console.error('Error loading user:', error);
    }
  },
}));

