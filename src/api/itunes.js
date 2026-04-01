const BASE_URL = 'https://itunes.apple.com';

function normalizeTrack(item) {
  return {
    id: String(item.trackId || item.collectionId),
    title: item.trackName || item.collectionName || 'Unknown',
    artist: item.artistName || 'Unknown Artist',
    artistId: String(item.artistId || ''),
    album: item.collectionName || 'Unknown Album',
    albumId: String(item.collectionId || ''),
    artwork: item.artworkUrl100?.replace('100x100', '600x600') || '',
    artworkSmall: item.artworkUrl100 || '',
    previewUrl: item.previewUrl || '',
    duration: Math.round((item.trackTimeMillis || 30000) / 1000),
    genre: item.primaryGenreName || 'Music',
    releaseDate: item.releaseDate || '',
    trackNumber: item.trackNumber || 1,
    discNumber: item.discNumber || 1,
    explicit: item.trackExplicitness === 'explicit',
    type: 'track',
  };
}

function normalizeAlbum(item) {
  return {
    id: String(item.collectionId),
    title: item.collectionName || 'Unknown Album',
    artist: item.artistName || 'Unknown Artist',
    artistId: String(item.artistId || ''),
    artwork: item.artworkUrl100?.replace('100x100', '600x600') || '',
    artworkSmall: item.artworkUrl100 || '',
    trackCount: item.trackCount || 0,
    genre: item.primaryGenreName || 'Music',
    releaseDate: item.releaseDate || '',
    type: 'album',
  };
}

function normalizeArtist(item) {
  return {
    id: String(item.artistId),
    name: item.artistName || 'Unknown Artist',
    genre: item.primaryGenreName || 'Music',
    artwork: item.artworkUrl100?.replace('100x100', '600x600') || '',
    type: 'artist',
  };
}

export async function searchItunes(term, options = {}) {
  const {
    media = 'music',
    entity = 'musicTrack',
    limit = 25,
  } = options;

  try {
    const params = new URLSearchParams({
      term,
      media,
      entity,
      limit: String(limit),
    });

    const response = await fetch(`${BASE_URL}/search?${params}`);
    if (!response.ok) throw new Error('Search failed');

    const data = await response.json();
    return data.results.map(item => {
      if (entity === 'album' || item.wrapperType === 'collection') return normalizeAlbum(item);
      if (entity === 'musicArtist' || item.wrapperType === 'artist') return normalizeArtist(item);
      return normalizeTrack(item);
    });
  } catch (error) {
    console.error('iTunes search error:', error);
    return [];
  }
}

export async function searchAll(term, limit = 10) {
  try {
    const [tracks, albums, artists] = await Promise.all([
      searchItunes(term, { entity: 'musicTrack', limit }),
      searchItunes(term, { entity: 'album', limit }),
      searchItunes(term, { entity: 'musicArtist', limit }),
    ]);
    return { tracks, albums, artists };
  } catch (error) {
    console.error('Search all error:', error);
    return { tracks: [], albums: [], artists: [] };
  }
}

export async function getAlbumTracks(albumId) {
  try {
    const params = new URLSearchParams({
      id: String(albumId),
      entity: 'song',
    });

    const response = await fetch(`${BASE_URL}/lookup?${params}`);
    if (!response.ok) throw new Error('Lookup failed');

    const data = await response.json();
    return data.results
      .filter(item => item.wrapperType === 'track')
      .map(normalizeTrack);
  } catch (error) {
    console.error('Album tracks error:', error);
    return [];
  }
}

export async function getArtistAlbums(artistId) {
  try {
    const params = new URLSearchParams({
      id: String(artistId),
      entity: 'album',
      limit: '20',
    });

    const response = await fetch(`${BASE_URL}/lookup?${params}`);
    if (!response.ok) throw new Error('Lookup failed');

    const data = await response.json();
    return data.results
      .filter(item => item.wrapperType === 'collection')
      .map(normalizeAlbum);
  } catch (error) {
    console.error('Artist albums error:', error);
    return [];
  }
}

export async function getTopTracks(genre = '', limit = 25) {
  const queries = ['top hits 2024', 'best songs 2024', 'popular music', 'trending songs'];
  const term = genre || queries[Math.floor(Math.random() * queries.length)];
  return searchItunes(term, { limit });
}
