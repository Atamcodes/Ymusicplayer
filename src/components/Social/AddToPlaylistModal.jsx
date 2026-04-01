import { useState } from 'react';
import Modal from '../Common/Modal';
import useLibraryStore from '../../stores/libraryStore';
import useUIStore from '../../stores/uiStore';
import { mockPlaylists } from '../../api/mockData';
import { Plus, Music2, Check } from 'lucide-react';

export default function AddToPlaylistModal({ isOpen, onClose, track }) {
  const { playlists, addToPlaylist, createPlaylist } = useLibraryStore();
  const { addToast } = useUIStore();
  const [newName, setNewName] = useState('');
  const [showCreate, setShowCreate] = useState(false);

  const allPlaylists = playlists.length > 0 ? playlists : mockPlaylists.filter(p => !p.isSystem);

  const handleAdd = (playlistId, playlistName) => {
    if (track) {
      addToPlaylist(playlistId, track);
      addToast({ type: 'success', message: `Added to "${playlistName}"` });
    }
    onClose();
  };

  const handleCreate = () => {
    if (!newName.trim()) return;
    const pl = createPlaylist(newName.trim());
    if (track) {
      addToPlaylist(pl.id, track);
      addToast({ type: 'success', message: `Added to "${newName.trim()}"` });
    }
    setNewName('');
    setShowCreate(false);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add to Playlist">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {showCreate ? (
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <input
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Playlist name"
              autoFocus
              style={{
                flex: 1, padding: '10px 14px',
                background: 'var(--bg-elevated)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--glass-border-lighter)',
                color: 'var(--text-primary)',
                fontSize: 'var(--text-sm)',
              }}
              onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
            />
            <button
              onClick={handleCreate}
              style={{
                padding: '10px 16px', background: 'var(--accent-primary)',
                color: 'white', borderRadius: 'var(--radius-md)',
                fontWeight: 600, fontSize: 'var(--text-sm)',
              }}
            >
              Create
            </button>
          </div>
        ) : (
          <button
            onClick={() => setShowCreate(true)}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.75rem',
              padding: '12px 16px', borderRadius: 'var(--radius-md)',
              color: 'var(--text-secondary)', transition: 'background 0.15s ease',
            }}
            onMouseEnter={(e) => e.target.style.background = 'var(--bg-hover)'}
            onMouseLeave={(e) => e.target.style.background = 'transparent'}
          >
            <Plus size={18} /> New Playlist
          </button>
        )}

        {allPlaylists.map((pl) => {
          const hasTrack = pl.tracks?.some(t => t.id === track?.id);
          return (
            <button
              key={pl.id}
              onClick={() => !hasTrack && handleAdd(pl.id, pl.name)}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.75rem',
                padding: '10px 16px', borderRadius: 'var(--radius-md)',
                color: hasTrack ? 'var(--accent-primary)' : 'var(--text-secondary)',
                transition: 'background 0.15s ease',
                opacity: hasTrack ? 0.6 : 1,
              }}
              onMouseEnter={(e) => !hasTrack && (e.currentTarget.style.background = 'var(--bg-hover)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
            >
              <div style={{
                width: 36, height: 36, borderRadius: 'var(--radius-sm)',
                background: pl.gradient || 'var(--bg-elevated)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                overflow: 'hidden',
              }}>
                {pl.artwork ? (
                  <img src={pl.artwork} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <Music2 size={16} style={{ color: 'white' }} />
                )}
              </div>
              <span style={{ flex: 1, textAlign: 'left', fontSize: 'var(--text-sm)' }}>{pl.name}</span>
              {hasTrack && <Check size={16} />}
            </button>
          );
        })}
      </div>
    </Modal>
  );
}
