export const REPEAT_MODES = {
  OFF: 'off',
  ALL: 'all',
  ONE: 'one',
};

export const SHUFFLE_MODES = {
  OFF: 'off',
  RANDOM: 'random',
  SMART: 'smart',
};

export const PLAYBACK_SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];

export const SLEEP_TIMER_OPTIONS = [
  { label: '15 minutes', value: 15 },
  { label: '30 minutes', value: 30 },
  { label: '45 minutes', value: 45 },
  { label: '60 minutes', value: 60 },
  { label: 'End of track', value: 'endOfTrack' },
];

export const EQ_PRESETS = {
  flat: { name: 'Flat', gains: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
  bassBoost: { name: 'Bass Boost', gains: [6, 5, 4, 2, 0, 0, 0, 0, 0, 0] },
  trebleBoost: { name: 'Treble Boost', gains: [0, 0, 0, 0, 0, 1, 3, 5, 6, 7] },
  vocal: { name: 'Vocal', gains: [-2, -1, 0, 2, 4, 4, 3, 1, 0, -1] },
  acoustic: { name: 'Acoustic', gains: [3, 2, 1, 0, 1, 1, 2, 3, 3, 2] },
  electronic: { name: 'Electronic', gains: [4, 3, 1, 0, -1, 1, 0, 2, 4, 5] },
  rock: { name: 'Rock', gains: [4, 3, 1, 0, -1, 0, 1, 3, 4, 4] },
  pop: { name: 'Pop', gains: [-1, 0, 2, 4, 5, 4, 2, 0, -1, -2] },
  jazz: { name: 'Jazz', gains: [3, 2, 1, 2, -1, -1, 0, 1, 2, 3] },
  classical: { name: 'Classical', gains: [4, 3, 2, 1, -1, -1, 0, 2, 3, 4] },
};

export const EQ_FREQUENCIES = [32, 64, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];

export const AUDIO_QUALITY_OPTIONS = [
  { label: 'Low (96 kbps)', value: 'low' },
  { label: 'Normal (160 kbps)', value: 'normal' },
  { label: 'High (256 kbps)', value: 'high' },
  { label: 'Very High (320 kbps)', value: 'very_high' },
];

export const GENRES = [
  { id: 'pop', name: 'Pop', color: '#ec4899', icon: '🎤' },
  { id: 'rock', name: 'Rock', color: '#ef4444', icon: '🎸' },
  { id: 'hiphop', name: 'Hip-Hop', color: '#f97316', icon: '🎧' },
  { id: 'rnb', name: 'R&B', color: '#8b5cf6', icon: '💜' },
  { id: 'electronic', name: 'Electronic', color: '#06b6d4', icon: '🎹' },
  { id: 'jazz', name: 'Jazz', color: '#eab308', icon: '🎷' },
  { id: 'classical', name: 'Classical', color: '#a78bfa', icon: '🎻' },
  { id: 'country', name: 'Country', color: '#84cc16', icon: '🤠' },
  { id: 'latin', name: 'Latin', color: '#f43f5e', icon: '💃' },
  { id: 'indie', name: 'Indie', color: '#14b8a6', icon: '🌿' },
  { id: 'metal', name: 'Metal', color: '#6b7280', icon: '🤘' },
  { id: 'soul', name: 'Soul', color: '#d946ef', icon: '✨' },
  { id: 'blues', name: 'Blues', color: '#3b82f6', icon: '🎵' },
  { id: 'reggae', name: 'Reggae', color: '#22c55e', icon: '🌴' },
  { id: 'punk', name: 'Punk', color: '#e11d48', icon: '⚡' },
  { id: 'ambient', name: 'Ambient', color: '#6366f1', icon: '🌊' },
];

export const MOODS = [
  { id: 'chill', name: 'Chill', gradient: 'linear-gradient(135deg, #667eea, #764ba2)' },
  { id: 'energy', name: 'Energy', gradient: 'linear-gradient(135deg, #f093fb, #f5576c)' },
  { id: 'focus', name: 'Focus', gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)' },
  { id: 'happy', name: 'Happy', gradient: 'linear-gradient(135deg, #43e97b, #38f9d7)' },
  { id: 'sad', name: 'Sad', gradient: 'linear-gradient(135deg, #a18cd1, #fbc2eb)' },
  { id: 'workout', name: 'Workout', gradient: 'linear-gradient(135deg, #ff9a9e, #fecfef)' },
  { id: 'sleep', name: 'Sleep', gradient: 'linear-gradient(135deg, #2c3e50, #4ca1af)' },
  { id: 'romance', name: 'Romance', gradient: 'linear-gradient(135deg, #ee9ca7, #ffdde1)' },
];
