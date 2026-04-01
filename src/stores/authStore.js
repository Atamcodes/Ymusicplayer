import { create } from 'zustand';
import { storage } from '../utils/storage';
import { mockUsers } from '../api/mockData';

const useAuthStore = create((set, get) => ({
  isAuthenticated: storage.get('isAuthenticated', false),
  user: storage.get('user', null),

  signIn: (email, password) => {
    // Mock auth
    const user = {
      ...mockUsers.currentUser,
      email,
    };
    set({ isAuthenticated: true, user });
    storage.set('isAuthenticated', true);
    storage.set('user', user);
    return { success: true };
  },

  signUp: (email, password, displayName) => {
    const user = {
      id: 'user_' + Date.now(),
      displayName,
      email,
      avatar: `https://picsum.photos/seed/${Date.now()}/200/200`,
      followers: 0,
      following: 0,
      joinDate: new Date().toISOString(),
      privateSession: false,
    };
    set({ isAuthenticated: true, user });
    storage.set('isAuthenticated', true);
    storage.set('user', user);
    return { success: true };
  },

  signOut: () => {
    set({ isAuthenticated: false, user: null });
    storage.set('isAuthenticated', false);
    storage.remove('user');
  },

  updateProfile: (updates) => {
    const user = { ...get().user, ...updates };
    set({ user });
    storage.set('user', user);
  },

  togglePrivateSession: () => {
    const user = { ...get().user, privateSession: !get().user?.privateSession };
    set({ user });
    storage.set('user', user);
  },
}));

export default useAuthStore;
