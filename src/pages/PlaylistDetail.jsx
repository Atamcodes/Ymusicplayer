import { useParams } from 'react-router-dom';
import useLibraryStore from '../stores/libraryStore';
import usePlayerStore from '../stores/playerStore';
import useUIStore from '../stores/uiStore';
import { TrackRow } from '../components/Cards/Cards';
import EmptyState from '../components/Common/EmptyState';
import { mockPlaylists } from '../api/mockData';
import { Play, Shuffle, Clock, MoreHorizontal, Music2, ListMusic, Edit3, Globe, Lock } from 'lucide-react';
import { formatTime } from '../utils/formatTime';

export default function PlaylistDetail() {
  const { id } = useParams();
  const { playlists, reorderPlaylistTracks } = useLibraryStore();
  const { setQueue, setIsPlaying } = usePlayerStore();
  const { addToast } = useUIStore();

  const allPlaylists = [...playlists, ...mockPlaylists];
  const playlist = allPlaylists.find(p => p.id === id);

  if (!playlist) {
    return (
      <div style={{ padding: 'var(--space-6)' }}>
        <EmptyState icon={ListMusic} title="Playlist not found" description="This playlist doesn't exist or has been deleted" />
      </div>
    );
  }

  const tracks = playlist.tracks || [];
  const totalDuration = tracks.reduce((sum, t) => sum + (t.duration || 0), 0);

  const playAll = () => {
    if (tracks.length > 0) {
      setQueue(tracks, 0);
      setIsPlaying(true);
    }
  };

  return (
    <div style={{ padding: 'var(--space-6)', animation: 'fadeInUp var(--duration-slow) var(--ease-out)' }}>
      {/* Hero */}
      <div style={{ display: 'flex', gap: 'var(--space-6)', marginBottom: 'var(--space-6)', alignItems: 'flex-end' }}>
        <div style={{
          width: 220, height: 220, borderRadius: 'var(--radius-lg)',
          overflow: 'hidden', flexShrink: 0, boxShadow: 'var(--shadow-xl)',
        }}>
          {playlist.artwork ? (
            <img src={playlist.artwork} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <div style={{
              width: '100%', height: '100%',
              background: playlist.gradient || 'var(--bg-elevated)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Music2 size={48} style={{ color: 'rgba(255,255,255,0.6)' }} />
            </div>
          )}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-tertiary)' }}>
              Playlist
            </span>
            {playlist.isPublic !== undefined && (
              playlist.isPublic ? <Globe size={12} style={{ color: 'var(--text-tertiary)' }} /> : <Lock size={12} style={{ color: 'var(--text-tertiary)' }} />
            )}
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-3xl)', lineHeight: 1.1 }}>
            {playlist.name}
          </h1>
          {playlist.description && (
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', maxWidth: 400 }}>
              {playlist.description}
            </p>
          )}
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
            <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{playlist.owner?.displayName || 'You'}</span>
            <span>•</span>
            <span>{tracks.length} songs{totalDuration > 0 ? `, ${formatTime(totalDuration)}` : ''}</span>
            {playlist.collaborative && (
              <>
                <span>•</span>
                <span style={{ color: 'var(--accent-primary)' }}>Collaborative</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
        <button
          onClick={playAll}
          style={{
            width: 52, height: 52, borderRadius: 'var(--radius-full)',
            background: 'var(--accent-primary)', color: 'white',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: 'var(--shadow-glow)', transition: 'transform 0.2s ease',
          }}
        >
          <Play size={22} fill="white" />
        </button>
        <button style={{ color: 'var(--text-secondary)' }}><Shuffle size={20} /></button>
        <button style={{ color: 'var(--text-secondary)' }}><MoreHorizontal size={20} /></button>
      </div>

      {/* Track list */}
      {tracks.length === 0 ? (
        <EmptyState
          icon={Music2}
          title="This playlist is empty"
          description="Find songs and add them to this playlist"
          action="Find Songs"
          onAction={() => {}}
        />
      ) : (
        <>
          <div style={{
            display: 'grid', gridTemplateColumns: '32px 1fr auto',
            padding: '0 var(--space-4)', marginBottom: 'var(--space-2)',
            fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)',
            textTransform: 'uppercase', letterSpacing: '0.05em',
            borderBottom: '1px solid var(--glass-border)', paddingBottom: 'var(--space-2)',
          }}>
            <span>#</span>
            <span>Title</span>
            <Clock size={14} />
          </div>
          {tracks.map((track, i) => (
            <TrackRow key={track.id + '-' + i} track={track} index={i + 1} />
          ))}
        </>
      )}
    </div>
  );
}
