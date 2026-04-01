// =========================================
// Y MUSIC PLAYER — CURATED MOCK DATA
// Rich, realistic data for all sections
// =========================================

const ARTWORK_BASE = 'https://is1-ssl.mzstatic.com/image/thumb';

// Helper to generate realistic artwork URLs
const art = (id) => `https://picsum.photos/seed/${id}/600/600`;

export const mockUsers = {
  currentUser: {
    id: 'user_1',
    displayName: 'Alex Rivera',
    email: 'alex@example.com',
    avatar: art('avatar1'),
    followers: 284,
    following: 152,
    joinDate: '2023-03-15',
    privateSession: false,
  },
  friends: [
    { id: 'f1', name: 'Sarah Chen', avatar: art('sarah'), listeningTo: 'Blinding Lights', artist: 'The Weeknd', time: '2m ago' },
    { id: 'f2', name: 'Marcus Johnson', avatar: art('marcus'), listeningTo: 'Bohemian Rhapsody', artist: 'Queen', time: '5m ago' },
    { id: 'f3', name: 'Priya Sharma', avatar: art('priya'), listeningTo: 'Bad Guy', artist: 'Billie Eilish', time: '12m ago' },
    { id: 'f4', name: 'Jake Williams', avatar: art('jake'), listeningTo: 'Levitating', artist: 'Dua Lipa', time: '18m ago' },
    { id: 'f5', name: 'Luna Perez', avatar: art('luna'), listeningTo: 'Watermelon Sugar', artist: 'Harry Styles', time: '34m ago' },
    { id: 'f6', name: 'Noah Kim', avatar: art('noah'), listeningTo: 'positions', artist: 'Ariana Grande', time: '1h ago' },
  ],
};

export const mockPlaylists = [
  {
    id: 'pl_liked',
    name: 'Liked Songs',
    description: 'All the songs you\'ve liked',
    artwork: null,
    isLiked: true,
    isSystem: true,
    owner: mockUsers.currentUser,
    collaborative: false,
    isPublic: false,
    tracks: [],
    createdAt: '2023-03-15',
    gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
  },
  {
    id: 'pl_1',
    name: 'Midnight Drive',
    description: 'Atmospheric beats for late night cruising through city lights',
    artwork: art('midnight'),
    owner: mockUsers.currentUser,
    collaborative: false,
    isPublic: true,
    tracks: [],
    createdAt: '2024-01-12',
    gradient: 'linear-gradient(135deg, #0f172a, #1e3a5f)',
  },
  {
    id: 'pl_2',
    name: 'Golden Hour',
    description: 'Warm, sun-kissed melodies for the perfect sunset',
    artwork: art('golden'),
    owner: mockUsers.currentUser,
    collaborative: false,
    isPublic: true,
    tracks: [],
    createdAt: '2024-02-20',
    gradient: 'linear-gradient(135deg, #f59e0b, #ef4444)',
  },
  {
    id: 'pl_3',
    name: 'Deep Focus',
    description: 'Minimal electronic for maximum concentration',
    artwork: art('focus'),
    owner: mockUsers.currentUser,
    collaborative: true,
    isPublic: true,
    collaborators: [mockUsers.friends[0], mockUsers.friends[2]],
    tracks: [],
    createdAt: '2024-03-05',
    gradient: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
  },
  {
    id: 'pl_4',
    name: 'Velvet Lounge',
    description: 'Smooth jazz and neo-soul for the sophisticated ear',
    artwork: art('velvet'),
    owner: mockUsers.currentUser,
    collaborative: false,
    isPublic: true,
    tracks: [],
    createdAt: '2024-04-18',
    gradient: 'linear-gradient(135deg, #7c3aed, #db2777)',
  },
  {
    id: 'pl_5',
    name: 'Morning Ritual',
    description: 'Gentle tracks to start your day right',
    artwork: art('morning'),
    owner: mockUsers.currentUser,
    collaborative: false,
    isPublic: false,
    tracks: [],
    createdAt: '2024-05-22',
    gradient: 'linear-gradient(135deg, #34d399, #06b6d4)',
  },
  {
    id: 'pl_6',
    name: 'Electric Dreams',
    description: 'Synthwave and retro-futuristic soundscapes',
    artwork: art('electric'),
    owner: mockUsers.currentUser,
    collaborative: false,
    isPublic: true,
    tracks: [],
    createdAt: '2024-06-10',
    gradient: 'linear-gradient(135deg, #ec4899, #8b5cf6)',
  },
];

export const mockPodcasts = [
  {
    id: 'pod_1',
    title: 'Sound & Story',
    author: 'NPR Music',
    artwork: art('podcast1'),
    description: 'Conversations with the artists shaping today\'s musical landscape. Deep dives into the stories behind the songs.',
    category: 'Music',
    episodes: [
      { id: 'ep_1', title: 'The Making of a Hit Record', duration: 2340, date: '2024-06-15', description: 'Inside the studio with Grammy-winning producers', resumePosition: 0, played: false },
      { id: 'ep_2', title: 'Vinyl Revival: Why Records Still Matter', duration: 1980, date: '2024-06-08', description: 'The analog renaissance in a digital world', resumePosition: 1200, played: false },
      { id: 'ep_3', title: 'AI and the Future of Music', duration: 2700, date: '2024-06-01', description: 'How artificial intelligence is reshaping composition', resumePosition: 0, played: true },
    ],
  },
  {
    id: 'pod_2',
    title: 'Rhythm & Flow',
    author: 'Music Weekly',
    artwork: art('podcast2'),
    description: 'Your weekly guide to new music releases, industry news, and exclusive interviews.',
    category: 'Music Commentary',
    episodes: [
      { id: 'ep_4', title: 'Album Review: The Year\'s Best So Far', duration: 3120, date: '2024-06-14', description: 'Our picks for the standout albums of the year', resumePosition: 0, played: false },
      { id: 'ep_5', title: 'Genre Blending: The New Normal', duration: 2580, date: '2024-06-07', description: 'Why genre boundaries are dissolving', resumePosition: 0, played: false },
    ],
  },
  {
    id: 'pod_3',
    title: 'Bassline Theory',
    author: 'DJ Archives',
    artwork: art('podcast3'),
    description: 'Exploring electronic music\'s evolution from underground clubs to mainstream charts.',
    category: 'Electronic',
    episodes: [
      { id: 'ep_6', title: 'The Birth of House Music', duration: 3600, date: '2024-06-12', description: 'Chicago, 1984: where it all began', resumePosition: 0, played: false },
      { id: 'ep_7', title: 'Techno: Detroit to Berlin', duration: 2880, date: '2024-06-05', description: 'Tracing the transatlantic journey of techno', resumePosition: 600, played: false },
    ],
  },
];

export const mockLyrics = {
  lines: [
    { time: 0, text: '♪ Instrumental ♪' },
    { time: 5, text: 'Walking through the city at midnight' },
    { time: 10, text: 'Neon lights reflecting off the rain' },
    { time: 15, text: 'Every corner holds a memory' },
    { time: 20, text: 'Every shadow whispers your name' },
    { time: 25, text: '' },
    { time: 27, text: 'We were strangers in the static' },
    { time: 32, text: 'Two signals lost in the noise' },
    { time: 37, text: 'But something in the frequency' },
    { time: 42, text: 'Brought us back to find our voice' },
    { time: 47, text: '' },
    { time: 49, text: 'Turn it up now, feel the bass line' },
    { time: 54, text: 'Let the rhythm take control' },
    { time: 59, text: 'In this moment we\'re alive and' },
    { time: 64, text: 'Music\'s all we need to know' },
    { time: 69, text: '' },
    { time: 71, text: 'Dancing in the afterglow' },
    { time: 76, text: 'Colors bleeding through the sound' },
    { time: 81, text: 'Every beat another heartbeat' },
    { time: 86, text: 'Every note, familiar ground' },
    { time: 91, text: '' },
    { time: 93, text: '♪ Instrumental break ♪' },
    { time: 103, text: 'So let the music play on tonight' },
    { time: 108, text: 'We don\'t need a reason why' },
    { time: 113, text: 'Just the feeling of the stereo' },
    { time: 118, text: 'And the stars across the sky' },
  ],
};

export const mockSongCredits = {
  producer: 'Alex Thompson',
  songwriter: ['Alex Thompson', 'Maya Chen', 'Jordan Blake'],
  mixedBy: 'Chris Bellamy',
  masteredBy: 'Sterling Sound',
  recordLabel: 'Sonic Voyage Records',
  recordedAt: 'Electric Garden Studios, Los Angeles',
  year: '2024',
};

export const homeSections = {
  recentlyPlayed: {
    title: 'Recently Played',
    type: 'mixed',
  },
  madeForYou: {
    title: 'Made For You',
    type: 'playlist',
    items: [
      { id: 'mfy_1', name: 'Your Daily Mix 1', description: 'The Weeknd, Dua Lipa, Post Malone and more', artwork: art('dailymix1'), gradient: 'linear-gradient(135deg, #1a1a2e, #e94560)' },
      { id: 'mfy_2', name: 'Your Daily Mix 2', description: 'Tame Impala, MGMT, Glass Animals', artwork: art('dailymix2'), gradient: 'linear-gradient(135deg, #0d7377, #14ffec)' },
      { id: 'mfy_3', name: 'Discover Weekly', description: 'Fresh picks based on your listening', artwork: art('discover'), gradient: 'linear-gradient(135deg, #6366f1, #a78bfa)' },
      { id: 'mfy_4', name: 'Release Radar', description: 'New music from artists you follow', artwork: art('release'), gradient: 'linear-gradient(135deg, #059669, #34d399)' },
      { id: 'mfy_5', name: 'Your Top Songs 2024', description: 'Your most played tracks this year', artwork: art('topsongs'), gradient: 'linear-gradient(135deg, #b91c1c, #fbbf24)' },
    ],
  },
  newReleases: {
    title: 'New Releases',
    type: 'album',
  },
  trending: {
    title: 'Trending Now',
    type: 'track',
  },
  featuredPlaylists: {
    title: 'Featured Playlists',
    type: 'playlist',
    items: [
      { id: 'fp_1', name: 'Today\'s Top Hits', description: 'The biggest songs right now', artwork: art('tophits'), gradient: 'linear-gradient(135deg, #7c3aed, #2563eb)' },
      { id: 'fp_2', name: 'RapCaviar', description: 'Hip-Hop\'s heavyweight playlist', artwork: art('rapcaviar'), gradient: 'linear-gradient(135deg, #1f2937, #6b7280)' },
      { id: 'fp_3', name: 'Chill Vibes', description: 'Kick back to the best chill tracks', artwork: art('chillvibes'), gradient: 'linear-gradient(135deg, #2dd4bf, #3b82f6)' },
      { id: 'fp_4', name: 'Summer Anthems', description: 'Sun-soaked hits for the season', artwork: art('summer'), gradient: 'linear-gradient(135deg, #fbbf24, #ef4444)' },
      { id: 'fp_5', name: 'Acoustic Morning', description: 'Gentle acoustic songs for a fresh start', artwork: art('acoustic'), gradient: 'linear-gradient(135deg, #a78bfa, #f0abfc)' },
    ],
  },
  recommendedArtists: {
    title: 'Recommended Artists',
    type: 'artist',
  },
};

export const smartPlaylists = [
  {
    id: 'sp_1',
    name: 'Top 25 Most Played',
    description: 'Your all-time favorites by play count',
    icon: '🏆',
    gradient: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
    filter: (tracks) => [...tracks].sort((a, b) => (b.playCount || 0) - (a.playCount || 0)).slice(0, 25),
  },
  {
    id: 'sp_2',
    name: 'Recently Added',
    description: 'Newest additions to your library',
    icon: '🆕',
    gradient: 'linear-gradient(135deg, #34d399, #06b6d4)',
    filter: (tracks) => [...tracks].sort((a, b) => new Date(b.addedAt || 0) - new Date(a.addedAt || 0)).slice(0, 50),
  },
  {
    id: 'sp_3',
    name: 'Long Tracks',
    description: 'Songs over 6 minutes for the deep listeners',
    icon: '⏱️',
    gradient: 'linear-gradient(135deg, #6366f1, #a78bfa)',
    filter: (tracks) => tracks.filter(t => t.duration > 360),
  },
];

export function generateMockRecentlyPlayed() {
  return [
    { id: 'rp_1', name: 'Midnight Drive', type: 'playlist', artwork: art('midnight'), subtext: 'Playlist • 24 songs' },
    { id: 'rp_2', name: 'After Hours', type: 'album', artwork: art('afterhours'), subtext: 'The Weeknd' },
    { id: 'rp_3', name: 'Future Nostalgia', type: 'album', artwork: art('futurenostalgia'), subtext: 'Dua Lipa' },
    { id: 'rp_4', name: 'Deep Focus', type: 'playlist', artwork: art('focus'), subtext: 'Playlist • 48 songs' },
    { id: 'rp_5', name: 'Harry Styles', type: 'artist', artwork: art('harrystyles'), subtext: 'Artist' },
    { id: 'rp_6', name: 'Velvet Lounge', type: 'playlist', artwork: art('velvet'), subtext: 'Playlist • 32 songs' },
  ];
}
