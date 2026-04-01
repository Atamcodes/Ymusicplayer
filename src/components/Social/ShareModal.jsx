import Modal from '../Common/Modal';
import { Link2, ExternalLink, MessageCircle, Mail, Globe, Copy } from 'lucide-react';
import useUIStore from '../../stores/uiStore';

const PLATFORMS = [
  { name: 'Copy Link', icon: Copy, action: 'copy' },
  { name: 'Twitter', icon: ExternalLink, action: 'twitter' },
  { name: 'Facebook', icon: Globe, action: 'facebook' },
  { name: 'Messages', icon: MessageCircle, action: 'message' },
  { name: 'Email', icon: Mail, action: 'email' },
];

export default function ShareModal({ isOpen, onClose, data }) {
  const { addToast } = useUIStore();

  const mockLink = `https://y-player.app/track/${data?.id || ''}`;

  const handleShare = (action) => {
    if (action === 'copy') {
      navigator.clipboard?.writeText(mockLink);
      addToast({ type: 'success', message: 'Link copied to clipboard' });
    } else {
      addToast({ type: 'info', message: `Shared via ${action}` });
    }
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Share">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {data && (
          <div style={{
            display: 'flex', alignItems: 'center', gap: '1rem',
            padding: '12px', background: 'var(--bg-elevated)',
            borderRadius: 'var(--radius-md)',
          }}>
            {data.artwork && (
              <img src={data.artwork} alt="" style={{ width: 48, height: 48, borderRadius: 'var(--radius-sm)', objectFit: 'cover' }} />
            )}
            <div>
              <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>{data.title || data.name}</div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>{data.artist || ''}</div>
            </div>
          </div>
        )}

        {/* Link preview */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '0.5rem',
          padding: '10px 14px', background: 'var(--bg-elevated)',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--glass-border)',
        }}>
          <Link2 size={14} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
          <span style={{
            fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)',
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          }}>
            {mockLink}
          </span>
        </div>

        {/* Platform buttons */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0.75rem' }}>
          {PLATFORMS.map(({ name, icon: Icon, action }) => (
            <button
              key={action}
              onClick={() => handleShare(action)}
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
                padding: '12px 8px', borderRadius: 'var(--radius-md)',
                transition: 'background 0.15s ease',
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-hover)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
            >
              <div style={{
                width: 44, height: 44, borderRadius: 'var(--radius-full)',
                background: 'var(--bg-elevated)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--text-secondary)',
              }}>
                <Icon size={20} />
              </div>
              <span style={{ fontSize: '10px', color: 'var(--text-tertiary)' }}>{name}</span>
            </button>
          ))}
        </div>
      </div>
    </Modal>
  );
}
