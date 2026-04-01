import { create } from 'zustand';
import { storage } from '../utils/storage';

const useLibraryStore = create((set, get) => ({
  // Songs in library
  songs: storage.get('librarySongs', []),
  // Liked song IDs
  likedSongs: new Set(storage.get('likedSongs', [])),
  // Albums saved
  albums: storage.get('libraryAlbums', []),
  // Artists followed
  artists: storage.get('libraryArtists', []),
  // Playlists
  playlists: storage.get('playlists', []),
  // Recently played
  recentlyPlayed: storage.get('recentlyPlayed', []),
  // Play counts
  playCounts: storage.get('playCounts', {}),
  // Downloaded (mock)
  downloadedIds: new Set(storage.get('downloadedIds', [])),

  // ── Song Actions ──

  addSong: (song) => {
    const { songs } = get();
    if (songs.find(s => s.id === song.id)) return;
    const withMeta = { ...song, addedAt: new Date().toISOString(), playCount: 0 };
    const updated = [withMeta, ...songs];
    set({ songs: updated });
    storage.set('librarySongs', updated);
  },

  removeSong: (songId) => {
    const updated = get().songs.filter(s => s.id !== songId);
    set({ songs: updated });
    storage.set('librarySongs', updated);
  },

  // ── Like Actions ──

  toggleLike: (songId) => {
    const likes = new Set(get().likedSongs);
    if (likes.has(songId)) {
      likes.delete(songId);
    } else {
      likes.add(songId);
    }
    set({ likedSongs: likes });
    storage.set('likedSongs', [...likes]);
  },

  isLiked: (songId) => get().likedSongs.has(songId),

  getLikedSongs: () => {
    const { songs, likedSongs } = get();
    return songs.filter(s => likedSongs.has(s.id));
  },

  // ── Album Actions ──

  saveAlbum: (album) => {
    const { albums } = get();
    if (albums.find(a => a.id === album.id)) return;
    const updated = [{ ...album, addedAt: new Date().toISOString() }, ...albums];
    set({ albums: updated });
    storage.set('libraryAlbums', updated);
  },

  removeAlbum: (albumId) => {
    const updated = get().albums.filter(a => a.id !== albumId);
    set({ albums: updated });
    storage.set('libraryAlbums', updated);
  },

  isAlbumSaved: (albumId) => get().albums.some(a => a.id === albumId),

  // ── Artist Actions ──

  followArtist: (artist) => {
    const { artists } = get();
    if (artists.find(a => a.id === artist.id)) return;
    const updated = [{ ...artist, followedAt: new Date().toISOString() }, ...artists];
    set({ artists: updated });
    storage.set('libraryArtists', updated);
  },

  unfollowArtist: (artistId) => {
    const updated = get().artists.filter(a => a.id !== artistId);
    set({ artists: updated });
    storage.set('libraryArtists', updated);
  },

  isFollowing: (artistId) => get().artists.some(a => a.id === artistId),

  // ── Playlist Actions ──

  createPlaylist: (name, description = '') => {
    const id = 'pl_' + Date.now();
    const playlist = {
      id,
      name,
      description,
      artwork: null,
      owner: { displayName: 'You' },
      collaborative: false,
      isPublic: false,
      tracks: [],
      createdAt: new Date().toISOString(),
      gradient: `linear-gradient(135deg, hsl(${Math.random() * 360}, 60%, 40%), hsl(${Math.random() * 360}, 70%, 50%))`,
    };
    const updated = [...get().playlists, playlist];
    set({ playlists: updated });
    storage.set('playlists', updated);
    return playlist;
  },

  deletePlaylist: (playlistId) => {
    const updated = get().playlists.filter(p => p.id !== playlistId);
    set({ playlists: updated });
    storage.set('playlists', updated);
  },

  renamePlaylist: (playlistId, name) => {
    const updated = get().playlists.map(p =>
      p.id === playlistId ? { ...p, name } : p
    );
    set({ playlists: updated });
    storage.set('playlists', updated);
  },

  duplicatePlaylist: (playlistId) => {
    const playlist = get().playlists.find(p => p.id === playlistId);
    if (!playlist) return;
    return get().createPlaylist(playlist.name + ' (Copy)', playlist.description);
  },

  addToPlaylist: (playlistId, track) => {
    const updated = get().playlists.map(p => {
      if (p.id !== playlistId) return p;
      if (p.tracks.find(t => t.id === track.id)) return p;
      return { ...p, tracks: [...p.tracks, { ...track, addedAt: new Date().toISOString() }] };
    });
    set({ playlists: updated });
    storage.set('playlists', updated);
  },

  removeFromPlaylist: (playlistId, trackId) => {
    const updated = get().playlists.map(p => {
      if (p.id !== playlistId) return p;
      return { ...p, tracks: p.tracks.filter(t => t.id !== trackId) };
    });
    set({ playlists: updated });
    storage.set('playlists', updated);
  },

  reorderPlaylistTracks: (playlistId, fromIndex, toIndex) => {
    const updated = get().playlists.map(p => {
      if (p.id !== playlistId) return p;
      const tracks = [...p.tracks];
      const [moved] = tracks.splice(fromIndex, 1);
      tracks.splice(toIndex, 0, moved);
      return { ...p, tracks };
    });
    set({ playlists: updated });
    storage.set('playlists', updated);
  },

  // ── Recently Played ──

  addToRecentlyPlayed: (item) => {
    const { recentlyPlayed } = get();
    const filtered = recentlyPlayed.filter(r => r.id !== item.id);
    const updated = [{ ...item, playedAt: new Date().toISOString() }, ...filtered].slice(0, 50);
    set({ recentlyPlayed: updated });
    storage.set('recentlyPlayed', updated);
  },

  clearRecentlyPlayed: () => {
    set({ recentlyPlayed: [] });
    storage.set('recentlyPlayed', []);
  },

  // ── Play Count ──

  incrementPlayCount: (trackId) => {
    const counts = { ...get().playCounts };
    counts[trackId] = (counts[trackId] || 0) + 1;
    set({ playCounts: counts });
    storage.set('playCounts', counts);
  },

  getPlayCount: (trackId) => get().playCounts[trackId] || 0,

  // ── Download (mock) ──

  toggleDownload: (trackId) => {
    const downloads = new Set(get().downloadedIds);
    if (downloads.has(trackId)) {
      downloads.delete(trackId);
    } else {
      downloads.add(trackId);
    }
    set({ downloadedIds: downloads });
    storage.set('downloadedIds', [...downloads]);
  },

  isDownloaded: (trackId) => get().downloadedIds.has(trackId),
}));

export default useLibraryStore;
