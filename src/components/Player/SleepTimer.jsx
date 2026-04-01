import Modal from '../Common/Modal';
import usePlayerStore from '../../stores/playerStore';
import useUIStore from '../../stores/uiStore';
import { SLEEP_TIMER_OPTIONS } from '../../utils/constants';
import { Timer, X } from 'lucide-react';

export default function SleepTimer({ isOpen, onClose }) {
  const { sleepTimerType, sleepTimerEnd, setSleepTimer, clearSleepTimer } = usePlayerStore();
  const { addToast } = useUIStore();

  const remaining = sleepTimerEnd ? Math.max(0, Math.ceil((sleepTimerEnd - Date.now()) / 60000)) : null;

  const handleSetTimer = (value) => {
    setSleepTimer(value);
    addToast({ type: 'info', message: value === 'endOfTrack' ? 'Sleep timer: end of track' : `Sleep timer: ${value} minutes` });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Sleep Timer">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {sleepTimerType && (
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '12px 16px', background: 'var(--accent-subtle)',
            borderRadius: 'var(--radius-md)', marginBottom: '0.5rem',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Timer size={16} style={{ color: 'var(--accent-primary)' }} />
              <span style={{ fontSize: 'var(--text-sm)', color: 'var(--accent-primary)' }}>
                {sleepTimerType === 'endOfTrack' ? 'End of track' : `${remaining} min remaining`}
              </span>
            </div>
            <button onClick={() => { clearSleepTimer(); addToast({ type: 'info', message: 'Sleep timer cancelled' }); }}>
              <X size={16} style={{ color: 'var(--accent-primary)' }} />
            </button>
          </div>
        )}

        {SLEEP_TIMER_OPTIONS.map(({ label, value }) => (
          <button
            key={value}
            onClick={() => handleSetTimer(value)}
            style={{
              padding: '12px 16px',
              borderRadius: 'var(--radius-md)',
              textAlign: 'left',
              fontSize: 'var(--text-sm)',
              color: 'var(--text-secondary)',
              transition: 'all 0.15s ease',
              background: 'transparent',
            }}
            onMouseEnter={(e) => e.target.style.background = 'var(--bg-hover)'}
            onMouseLeave={(e) => e.target.style.background = 'transparent'}
          >
            {label}
          </button>
        ))}
      </div>
    </Modal>
  );
}
