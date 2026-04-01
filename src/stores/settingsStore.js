import { create } from 'zustand';
import { storage } from '../utils/storage';
import { EQ_PRESETS } from '../utils/constants';

const useSettingsStore = create((set, get) => ({
  // Playback
  crossfadeDuration: storage.get('crossfadeDuration', 0),
  audioQuality: storage.get('audioQuality', 'high'),
  normalizeVolume: storage.get('normalizeVolume', false),
  monoAudio: storage.get('monoAudio', false),
  gaplessPlayback: storage.get('gaplessPlayback', true),

  // Equalizer
  eqEnabled: storage.get('eqEnabled', false),
  eqPreset: storage.get('eqPreset', 'flat'),
  eqGains: storage.get('eqGains', EQ_PRESETS.flat.gains),

  // Display
  language: storage.get('language', 'en'),

  // Notifications
  notifications: storage.get('notifications', {
    newMusic: true,
    playlistUpdates: true,
    friendActivity: true,
    recommendations: true,
  }),

  // Privacy
  listeningHistoryEnabled: storage.get('listeningHistory', true),
  privateSession: storage.get('privateSession', false),

  // ── Actions ──

  setCrossfadeDuration: (dur) => {
    set({ crossfadeDuration: dur });
    storage.set('crossfadeDuration', dur);
  },

  setAudioQuality: (q) => {
    set({ audioQuality: q });
    storage.set('audioQuality', q);
  },

  toggleNormalizeVolume: () => {
    const val = !get().normalizeVolume;
    set({ normalizeVolume: val });
    storage.set('normalizeVolume', val);
  },

  toggleMonoAudio: () => {
    const val = !get().monoAudio;
    set({ monoAudio: val });
    storage.set('monoAudio', val);
  },

  toggleGaplessPlayback: () => {
    const val = !get().gaplessPlayback;
    set({ gaplessPlayback: val });
    storage.set('gaplessPlayback', val);
  },

  // EQ
  setEqEnabled: (val) => {
    set({ eqEnabled: val });
    storage.set('eqEnabled', val);
  },

  setEqPreset: (preset) => {
    const gains = EQ_PRESETS[preset]?.gains || EQ_PRESETS.flat.gains;
    set({ eqPreset: preset, eqGains: [...gains] });
    storage.set('eqPreset', preset);
    storage.set('eqGains', gains);
  },

  setEqGain: (index, value) => {
    const gains = [...get().eqGains];
    gains[index] = value;
    set({ eqGains: gains, eqPreset: 'custom' });
    storage.set('eqGains', gains);
  },

  // Notifications
  toggleNotification: (key) => {
    const notifs = { ...get().notifications, [key]: !get().notifications[key] };
    set({ notifications: notifs });
    storage.set('notifications', notifs);
  },

  // Privacy
  toggleListeningHistory: () => {
    const val = !get().listeningHistoryEnabled;
    set({ listeningHistoryEnabled: val });
    storage.set('listeningHistory', val);
  },

  togglePrivateSession: () => {
    const val = !get().privateSession;
    set({ privateSession: val });
    storage.set('privateSession', val);
  },
}));

export default useSettingsStore;
