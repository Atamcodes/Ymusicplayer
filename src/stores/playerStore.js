import { create } from 'zustand';
import { storage } from '../utils/storage';
import { REPEAT_MODES, SHUFFLE_MODES } from '../utils/constants';

const usePlayerStore = create((set, get) => ({
  // Current track
  currentTrack: storage.get('currentTrack', null),
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  buffered: 0,
  isLoading: false,

  // Queue
  queue: storage.get('queue', []),
  queueIndex: storage.get('queueIndex', 0),
  history: storage.get('playHistory', []),
  originalQueue: [],

  // Controls
  volume: storage.get('volume', 0.7),
  isMuted: false,
  previousVolume: 0.7,
  playbackSpeed: storage.get('playbackSpeed', 1),
  repeatMode: storage.get('repeatMode', REPEAT_MODES.OFF),
  shuffleMode: storage.get('shuffleMode', SHUFFLE_MODES.OFF),
  recentShuffled: [],

  // Crossfade
  crossfadeDuration: storage.get('crossfadeDuration', 0),
  isCrossfading: false,

  // Sleep timer
  sleepTimerEnd: null,
  sleepTimerType: null,

  // Audio refs (set by useAudioEngine)
  audioRef: null,
  audioContextRef: null,
  analyserRef: null,

  // ── Actions ──

  setCurrentTrack: (track) => {
    set({ currentTrack: track, currentTime: 0, isLoading: true });
    storage.set('currentTrack', track);
  },

  setIsPlaying: (val) => set({ isPlaying: val }),
  setCurrentTime: (time) => set({ currentTime: time }),
  setDuration: (dur) => set({ duration: dur }),
  setBuffered: (val) => set({ buffered: val }),
  setIsLoading: (val) => set({ isLoading: val }),

  setAudioRefs: (audio, ctx, analyser) => set({ audioRef: audio, audioContextRef: ctx, analyserRef: analyser }),

  // Volume
  setVolume: (vol) => {
    const v = Math.max(0, Math.min(1, vol));
    set({ volume: v, isMuted: v === 0 });
    storage.set('volume', v);
  },

  toggleMute: () => {
    const { isMuted, volume, previousVolume } = get();
    if (isMuted) {
      set({ isMuted: false, volume: previousVolume || 0.7 });
      storage.set('volume', previousVolume || 0.7);
    } else {
      set({ isMuted: true, previousVolume: volume, volume: 0 });
      storage.set('volume', 0);
    }
  },

  // Playback speed
  setPlaybackSpeed: (speed) => {
    set({ playbackSpeed: speed });
    storage.set('playbackSpeed', speed);
  },

  // Repeat
  cycleRepeatMode: () => {
    const modes = [REPEAT_MODES.OFF, REPEAT_MODES.ALL, REPEAT_MODES.ONE];
    const { repeatMode } = get();
    const idx = modes.indexOf(repeatMode);
    const next = modes[(idx + 1) % modes.length];
    set({ repeatMode: next });
    storage.set('repeatMode', next);
  },

  // Shuffle
  toggleShuffle: () => {
    const { shuffleMode, queue, queueIndex } = get();
    if (shuffleMode === SHUFFLE_MODES.OFF) {
      const currentTrack = queue[queueIndex];
      const rest = queue.filter((_, i) => i !== queueIndex);
      // Fisher-Yates shuffle
      for (let i = rest.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [rest[i], rest[j]] = [rest[j], rest[i]];
      }
      const shuffled = [currentTrack, ...rest];
      set({
        shuffleMode: SHUFFLE_MODES.RANDOM,
        originalQueue: [...queue],
        queue: shuffled,
        queueIndex: 0,
      });
    } else {
      const { originalQueue, currentTrack } = get();
      const idx = originalQueue.findIndex(t => t.id === currentTrack?.id);
      set({
        shuffleMode: SHUFFLE_MODES.OFF,
        queue: originalQueue,
        queueIndex: idx >= 0 ? idx : 0,
        originalQueue: [],
      });
    }
    storage.set('shuffleMode', get().shuffleMode);
  },

  // Queue management
  setQueue: (tracks, startIndex = 0) => {
    set({
      queue: tracks,
      queueIndex: startIndex,
      originalQueue: [],
      shuffleMode: SHUFFLE_MODES.OFF,
    });
    storage.set('queue', tracks);
    storage.set('queueIndex', startIndex);
    if (tracks[startIndex]) {
      get().setCurrentTrack(tracks[startIndex]);
    }
  },

  addToQueue: (track) => {
    const { queue, queueIndex } = get();
    const newQueue = [...queue];
    newQueue.splice(queueIndex + 1, 0, track);
    set({ queue: newQueue });
    storage.set('queue', newQueue);
  },

  removeFromQueue: (index) => {
    const { queue, queueIndex } = get();
    if (index === queueIndex) return;
    const newQueue = queue.filter((_, i) => i !== index);
    const newIndex = index < queueIndex ? queueIndex - 1 : queueIndex;
    set({ queue: newQueue, queueIndex: newIndex });
    storage.set('queue', newQueue);
    storage.set('queueIndex', newIndex);
  },

  reorderQueue: (fromIndex, toIndex) => {
    const { queue, queueIndex } = get();
    const newQueue = [...queue];
    const [moved] = newQueue.splice(fromIndex, 1);
    newQueue.splice(toIndex, 0, moved);

    let newQueueIndex = queueIndex;
    if (fromIndex === queueIndex) {
      newQueueIndex = toIndex;
    } else if (fromIndex < queueIndex && toIndex >= queueIndex) {
      newQueueIndex--;
    } else if (fromIndex > queueIndex && toIndex <= queueIndex) {
      newQueueIndex++;
    }

    set({ queue: newQueue, queueIndex: newQueueIndex });
    storage.set('queue', newQueue);
    storage.set('queueIndex', newQueueIndex);
  },

  // Navigation
  playNext: () => {
    const { queue, queueIndex, repeatMode, history, currentTrack } = get();
    if (queue.length === 0) return;

    if (repeatMode === REPEAT_MODES.ONE) {
      set({ currentTime: 0 });
      return;
    }

    let nextIndex = queueIndex + 1;
    if (nextIndex >= queue.length) {
      if (repeatMode === REPEAT_MODES.ALL) {
        nextIndex = 0;
      } else {
        set({ isPlaying: false });
        return;
      }
    }

    const newHistory = currentTrack ? [currentTrack, ...history].slice(0, 50) : history;
    set({
      queueIndex: nextIndex,
      history: newHistory,
      currentTime: 0,
      isLoading: true,
    });
    get().setCurrentTrack(queue[nextIndex]);
    storage.set('queueIndex', nextIndex);
    storage.set('playHistory', newHistory);
  },

  playPrevious: () => {
    const { currentTime, queue, queueIndex } = get();
    if (currentTime > 3) {
      set({ currentTime: 0 });
      return;
    }

    let prevIndex = queueIndex - 1;
    if (prevIndex < 0) prevIndex = queue.length - 1;

    set({
      queueIndex: prevIndex,
      currentTime: 0,
      isLoading: true,
    });
    get().setCurrentTrack(queue[prevIndex]);
    storage.set('queueIndex', prevIndex);
  },

  playTrackAt: (index) => {
    const { queue } = get();
    if (index < 0 || index >= queue.length) return;
    set({ queueIndex: index, currentTime: 0, isLoading: true });
    get().setCurrentTrack(queue[index]);
    storage.set('queueIndex', index);
  },

  // Crossfade
  setCrossfadeDuration: (dur) => {
    set({ crossfadeDuration: dur });
    storage.set('crossfadeDuration', dur);
  },

  // Sleep timer
  setSleepTimer: (type) => {
    if (type === null) {
      set({ sleepTimerEnd: null, sleepTimerType: null });
      return;
    }
    if (type === 'endOfTrack') {
      set({ sleepTimerType: 'endOfTrack', sleepTimerEnd: null });
    } else {
      set({
        sleepTimerType: 'timed',
        sleepTimerEnd: Date.now() + type * 60 * 1000,
      });
    }
  },

  clearSleepTimer: () => {
    set({ sleepTimerEnd: null, sleepTimerType: null });
  },
}));

export default usePlayerStore;
