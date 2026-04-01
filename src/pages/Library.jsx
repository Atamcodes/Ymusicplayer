import { useState } from 'react';
import useLibraryStore from '../stores/libraryStore';
import usePlayerStore from '../stores/playerStore';
import { AlbumCard, ArtistCard, TrackRow } from '../components/Cards/Cards';
import EmptyState from '../components/Common/EmptyState';
import { Library as LibraryIcon, Music, Disc3, User, ListMusic } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { mockPlaylists } from '../api/mockData';

const TABS = [
  { id: 'playlists', label: 'Playlists', icon: ListMusic },
  { id: 'songs', label: 'Songs', icon: Music },
  { id: 'albums', label: 'Albums', icon: Disc3 },
  { id: 'artists', label: 'Artists', icon: User },
];

export default function Library() {
  const [activeTab, setActiveTab] = useState('playlists');
  const { songs, albums, artists, playlists } = useLibraryStore();
  const { setQueue, setIsPlaying } = usePlayerStore();
  const navigate = useNavigate();

  const allPlaylists = playlists.length > 0 ? playlists : mockPlaylists.filter(p => !p.isSystem);

  return (
    <div style={{ padding: 'var(--space-6)', animation: 'fadeInUp var(--duration-slow) var(--ease-out)' }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', marginBottom: 'var(--space-6)' }}>
        Your Library
      </h1>

      <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-6)', overflowX: 'auto' }}>
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              padding: '8px 18px', borderRadius: 'var(--radius-full)',
              fontSize: 'var(--text-sm)', fontWeight: 600, whiteSpace: 'nowrap',
              background: activeTab === id ? 'var(--text-primary)' : 'var(--bg-elevated)',
              color: activeTab === id ? 'var(--bg-primary)' : 'var(--text-secondary)',
              transition: 'all 0.2s ease',
            }}
          >
            <Icon size={16} /> {label}
          </button>
        ))}
      </div>

      {activeTab === 'playlists' && (
        allPlaylists.length === 0 ? (
          <EmptyState
            icon={ListMusic}
            title="No playlists yet"
            description="Create your first playlist and start adding songs"
            action="Create Playlist"
            onAction={() => {
              const pl = useLibraryStore.getState().createPlaylist('My Playlist');
              navigate(`/playlist/${pl.id}`);
            }}
          />
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: 'var(--space-3)' }}>
            {allPlaylists.map((pl) => (
              <AlbumCard key={pl.id} item={{ ...pl, title: pl.name, type: 'playlist' }} />
            ))}
          </div>
        )
      )}

      {activeTab === 'songs' && (
        songs.length === 0 ? (
          <EmptyState
            icon={Music}
            title="No songs in your library"
            description="Like songs or add them from search to build your library"
            action="Find Songs"
            onAction={() => navigate('/search')}
          />
        ) : (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-4)' }}>
              <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-tertiary)' }}>
                {songs.length} songs
              </span>
              <button
                onClick={() => { setQueue(songs, 0); setIsPlaying(true); }}
                style={{
                  padding: '6px 16px', borderRadius: 'var(--radius-full)',
                  background: 'var(--accent-primary)', color: 'white',
                  fontSize: 'var(--text-sm)', fontWeight: 600,
                }}
              >
                Play All
              </button>
            </div>
            {songs.map((song, i) => (
              <TrackRow key={song.id} track={song} index={i + 1} />
            ))}
          </div>
        )
      )}

      {activeTab === 'albums' && (
        albums.length === 0 ? (
          <EmptyState
            icon={Disc3}
            title="No saved albums"
            description="Save albums you love to find them here"
            action="Browse Albums"
            onAction={() => navigate('/search')}
          />
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: 'var(--space-3)' }}>
            {albums.map((album) => (
              <AlbumCard key={album.id} item={album} />
            ))}
          </div>
        )
      )}

      {activeTab === 'artists' && (
        artists.length === 0 ? (
          <EmptyState
            icon={User}
            title="No followed artists"
            description="Follow artists to see their music here"
            action="Discover Artists"
            onAction={() => navigate('/search')}
          />
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: 'var(--space-3)' }}>
            {artists.map((artist) => (
              <ArtistCard key={artist.id} artist={artist} />
            ))}
          </div>
        )
      )}
    </div>
  );
}
