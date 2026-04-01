import useAuthStore from '../stores/authStore';
import useLibraryStore from '../stores/libraryStore';
import useUIStore from '../stores/uiStore';
import { AlbumCard } from '../components/Cards/Cards';
import { mockUsers, mockPlaylists } from '../api/mockData';
import { Settings, LogOut, Users, Music, Heart, ListMusic } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const { user, isAuthenticated, signOut } = useAuthStore();
  const { playlists, songs, likedSongs } = useLibraryStore();
  const { openModal, addToast } = useUIStore();
  const navigate = useNavigate();

  const displayUser = isAuthenticated && user ? user : mockUsers.currentUser;
  const allPlaylists = playlists.length > 0 ? playlists : mockPlaylists.filter(p => !p.isSystem && p.isPublic);

  const stats = [
    { icon: ListMusic, label: 'Playlists', value: allPlaylists.length },
    { icon: Music, label: 'Songs', value: songs.length },
    { icon: Heart, label: 'Liked', value: likedSongs.size },
    { icon: Users, label: 'Following', value: displayUser.following },
  ];

  return (
    <div style={{ animation: 'fadeInUp var(--duration-slow) var(--ease-out)' }}>
      {/* Profile header */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 'var(--space-6)',
        padding: 'var(--space-8) var(--space-6) var(--space-6)',
        background: 'linear-gradient(180deg, var(--bg-elevated) 0%, var(--bg-primary) 100%)',
      }}>
        <img
          src={displayUser.avatar}
          alt={displayUser.displayName}
          style={{
            width: 160, height: 160, borderRadius: 'var(--radius-full)',
            objectFit: 'cover', boxShadow: 'var(--shadow-xl)',
            border: '4px solid rgba(255,255,255,0.1)',
          }}
        />
        <div>
          <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-tertiary)' }}>
            Profile
          </span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-3xl)', marginBottom: 'var(--space-2)' }}>
            {displayUser.displayName}
          </h1>
          <div style={{ display: 'flex', gap: 'var(--space-4)', fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
            <span><strong>{displayUser.followers}</strong> followers</span>
            <span><strong>{displayUser.following}</strong> following</span>
          </div>
        </div>
      </div>

      <div style={{ padding: 'var(--space-6)' }}>
        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-3)', marginBottom: 'var(--space-8)' }}>
          {stats.map(({ icon: Icon, label, value }) => (
            <div key={label} style={{
              background: 'var(--bg-elevated)', borderRadius: 'var(--radius-lg)',
              padding: 'var(--space-5)', textAlign: 'center',
              border: '1px solid var(--glass-border)',
            }}>
              <Icon size={20} style={{ color: 'var(--accent-primary)', marginBottom: 8 }} />
              <div style={{ fontSize: 'var(--text-2xl)', fontWeight: 700, fontFamily: 'var(--font-display)' }}>{value}</div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Public Playlists */}
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)', marginBottom: 'var(--space-4)' }}>
          Public Playlists
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: 'var(--space-3)', marginBottom: 'var(--space-8)' }}>
          {allPlaylists.map((pl) => (
            <AlbumCard key={pl.id} item={{ ...pl, title: pl.name, type: 'playlist' }} />
          ))}
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
          <button
            onClick={() => navigate('/settings')}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              padding: '10px 20px', borderRadius: 'var(--radius-full)',
              background: 'var(--bg-elevated)', border: '1px solid var(--glass-border)',
              fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-secondary)',
            }}
          >
            <Settings size={16} /> Settings
          </button>
          {isAuthenticated && (
            <button
              onClick={() => { signOut(); addToast({ type: 'info', message: 'Signed out' }); }}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.5rem',
                padding: '10px 20px', borderRadius: 'var(--radius-full)',
                background: 'var(--bg-elevated)', border: '1px solid var(--glass-border)',
                fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--error)',
              }}
            >
              <LogOut size={16} /> Sign Out
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
