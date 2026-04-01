import { mockUsers } from '../../api/mockData';
import { X, Music2 } from 'lucide-react';
import useUIStore from '../../stores/uiStore';

export default function FriendActivity() {
  const { friendActivityOpen, toggleFriendActivity } = useUIStore();

  if (!friendActivityOpen) return null;

  return (
    <div style={{
      position: 'fixed', right: 0, top: 0, bottom: 88,
      width: 300, background: 'var(--bg-secondary)',
      borderLeft: '1px solid var(--glass-border)',
      zIndex: 'var(--z-sidebar)',
      animation: 'slideInRight var(--duration-normal) var(--ease-out)',
      display: 'flex', flexDirection: 'column',
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: 'var(--space-5)',
        borderBottom: '1px solid var(--glass-border)',
      }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)' }}>Friend Activity</h3>
        <button
          onClick={toggleFriendActivity}
          style={{ width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}
        >
          <X size={18} />
        </button>
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: 'var(--space-3)' }}>
        {mockUsers.friends.map((friend) => (
          <div
            key={friend.id}
            style={{
              display: 'flex', gap: 'var(--space-3)', padding: 'var(--space-3)',
              borderRadius: 'var(--radius-md)',
              cursor: 'pointer', transition: 'background 0.15s ease',
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-hover)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
          >
            <img
              src={friend.avatar}
              alt={friend.name}
              style={{ width: 36, height: 36, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }}
            />
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, marginBottom: 2 }}>
                {friend.name}
              </div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                <Music2 size={10} style={{ display: 'inline', marginRight: 4, verticalAlign: 'middle' }} /> {friend.listeningTo}
              </div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>
                {friend.artist} • {friend.time}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
