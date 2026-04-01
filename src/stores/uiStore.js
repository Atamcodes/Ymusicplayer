import { create } from 'zustand';
import { storage } from '../utils/storage';

const useUIStore = create((set, get) => ({
  // Theme
  theme: storage.get('theme', 'dark'),
  viewMode: storage.get('viewMode', 'comfortable'), // comfortable | compact

  // Sidebar
  sidebarOpen: true,
  sidebarCollapsed: false,

  // Panels
  queueOpen: false,
  nowPlayingOpen: false,
  lyricsOpen: false,
  friendActivityOpen: false,

  // Modals
  activeModal: null, // 'share' | 'addToPlaylist' | 'createPlaylist' | 'sleepTimer' | 'shortcuts' | 'eq' | 'auth' | null
  modalData: null,

  // Context menu
  contextMenu: null, // { x, y, type, data } or null

  // Toasts
  toasts: [],

  // Navigation
  navigationHistory: [],
  navigationForward: [],

  // Search
  searchQuery: '',

  // Loading
  globalLoading: false,

  // ── Actions ──

  setTheme: (theme) => {
    set({ theme });
    storage.set('theme', theme);
  },

  setViewMode: (mode) => {
    set({ viewMode: mode });
    storage.set('viewMode', mode);
  },

  toggleSidebar: () => set(s => ({ sidebarOpen: !s.sidebarOpen })),
  setSidebarCollapsed: (val) => set({ sidebarCollapsed: val }),

  toggleQueue: () => set(s => ({ queueOpen: !s.queueOpen, nowPlayingOpen: false })),
  toggleNowPlaying: () => set(s => ({ nowPlayingOpen: !s.nowPlayingOpen })),
  toggleLyrics: () => set(s => ({ lyricsOpen: !s.lyricsOpen })),
  toggleFriendActivity: () => set(s => ({ friendActivityOpen: !s.friendActivityOpen })),

  openModal: (type, data = null) => set({ activeModal: type, modalData: data }),
  closeModal: () => set({ activeModal: null, modalData: null }),

  showContextMenu: (x, y, type, data) => set({ contextMenu: { x, y, type, data } }),
  hideContextMenu: () => set({ contextMenu: null }),

  addToast: (toast) => {
    const id = Date.now() + Math.random();
    const newToast = { id, duration: 3000, ...toast };
    set(s => ({ toasts: [...s.toasts, newToast] }));
    setTimeout(() => {
      set(s => ({ toasts: s.toasts.filter(t => t.id !== id) }));
    }, newToast.duration);
  },

  removeToast: (id) => {
    set(s => ({ toasts: s.toasts.filter(t => t.id !== id) }));
  },

  setSearchQuery: (query) => set({ searchQuery: query }),
  setGlobalLoading: (val) => set({ globalLoading: val }),
}));

export default useUIStore;
