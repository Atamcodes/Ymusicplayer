import useLibraryStore from '../stores/libraryStore';
import usePlayerStore from '../stores/playerStore';
import { TrackRow } from '../components/Cards/Cards';
import EmptyState from '../components/Common/EmptyState';
import { Heart, Play, Shuffle, Clock } from 'lucide-react';
import { formatTime } from '../utils/formatTime';

export default function LikedSongs() {
  const { songs, likedSongs } = useLibraryStore();
  const { setQueue, setIsPlaying } = usePlayerStore();

  const liked = songs.filter(s => likedSongs.has(s.id));
  const totalDuration = liked.reduce((sum, t) => sum + (t.duration || 0), 0);

  return (
    <div style={{ animation: 'fadeInUp var(--duration-slow) var(--ease-out)' }}>
      {/* Hero banner */}
      <div style={{
        background: 'linear-gradient(135deg, #6366f1, #8b5cf6, #a78bfa)',
        padding: 'var(--space-10) var(--space-6) var(--space-6)',
        marginBottom: 'var(--space-6)',
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 'var(--space-6)' }}>
          <div style={{
            width: 200, height: 200, borderRadius: 'var(--radius-lg)',
            background: 'linear-gradient(135deg, #4338ca, #7c3aed)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: 'var(--shadow-xl)',
          }}>
            <Heart size={64} fill="white" style={{ color: 'white' }} />
          </div>
          <div>
            <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700, textTransform: 'uppercase' }}>Playlist</span>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-4xl)', lineHeight: 1.1, marginBottom: 'var(--space-2)' }}>
              Liked Songs
            </h1>
            <p style={{ fontSize: 'var(--text-sm)', opacity: 0.8 }}>
              {liked.length} songs{totalDuration > 0 ? ` • ${formatTime(totalDuration)}` : ''}
            </p>
          </div>
        </div>
      </div>

      <div style={{ padding: '0 var(--space-6)' }}>
        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
          <button
            onClick={() => { if (liked.length) { setQueue(liked, 0); setIsPlaying(true); } }}
            style={{
              width: 52, height: 52, borderRadius: 'var(--radius-full)',
              background: 'var(--accent-primary)', color: 'white',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: 'var(--shadow-glow)',
            }}
          >
            <Play size={22} fill="white" />
          </button>
          <button style={{ color: 'var(--text-secondary)' }}><Shuffle size={20} /></button>
        </div>

        {liked.length === 0 ? (
          <EmptyState
            icon={Heart}
            title="Songs you like will appear here"
            description="Like songs by tapping the heart icon"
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
            {liked.map((track, i) => (
              <TrackRow key={track.id} track={track} index={i + 1} />
            ))}
          </>
        )}
      </div>
    </div>
  );
}
