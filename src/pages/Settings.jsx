import useSettingsStore from '../stores/settingsStore';
import useAuthStore from '../stores/authStore';
import useUIStore from '../stores/uiStore';
import { storage } from '../utils/storage';
import { AUDIO_QUALITY_OPTIONS } from '../utils/constants';
import {
  User, Headphones, Monitor, Bell, Shield, Keyboard, HardDrive, Trash2, ChevronRight
} from 'lucide-react';

function Toggle({ checked, onChange }) {
  return (
    <button
      onClick={onChange}
      style={{
        width: 44, height: 24, borderRadius: 12,
        background: checked ? 'var(--accent-primary)' : 'var(--bg-elevated)',
        position: 'relative', transition: 'background 0.2s ease',
        border: '1px solid var(--glass-border-lighter)', flexShrink: 0,
      }}
    >
      <div style={{
        width: 18, height: 18, borderRadius: '50%', background: 'white',
        position: 'absolute', top: 2,
        left: checked ? 22 : 3,
        transition: 'left 0.2s ease',
        boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
      }} />
    </button>
  );
}

function SettingRow({ label, description, children }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: 'var(--space-4) 0',
      borderBottom: '1px solid var(--glass-border)',
      gap: 'var(--space-4)',
    }}>
      <div>
        <div style={{ fontSize: 'var(--text-sm)', fontWeight: 500 }}>{label}</div>
        {description && (
          <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', marginTop: 2 }}>
            {description}
          </div>
        )}
      </div>
      {children}
    </div>
  );
}

function Section({ icon: Icon, title, children }) {
  return (
    <div style={{ marginBottom: 'var(--space-8)' }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
        marginBottom: 'var(--space-4)', paddingBottom: 'var(--space-3)',
        borderBottom: '1px solid var(--glass-border)',
      }}>
        <Icon size={18} style={{ color: 'var(--accent-primary)' }} />
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)' }}>{title}</h2>
      </div>
      {children}
    </div>
  );
}

export default function Settings() {
  const {
    crossfadeDuration, setCrossfadeDuration,
    audioQuality, setAudioQuality,
    normalizeVolume, toggleNormalizeVolume,
    monoAudio, toggleMonoAudio,
    gaplessPlayback, toggleGaplessPlayback,
    notifications, toggleNotification,
    listeningHistoryEnabled, toggleListeningHistory,
    privateSession, togglePrivateSession,
  } = useSettingsStore();

  const { user } = useAuthStore();
  const { addToast, openModal } = useUIStore();

  const cacheSize = (storage.getSize() / 1024).toFixed(1);

  return (
    <div style={{
      padding: 'var(--space-6)', maxWidth: 680, margin: '0 auto',
      animation: 'fadeInUp var(--duration-slow) var(--ease-out)',
    }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', marginBottom: 'var(--space-8)' }}>
        Settings
      </h1>

      {/* Account */}
      <Section icon={User} title="Account">
        <SettingRow label="Display Name" description={user?.displayName || 'Not signed in'}>
          <button style={{ fontSize: 'var(--text-sm)', color: 'var(--accent-primary)' }}>Edit</button>
        </SettingRow>
        <SettingRow label="Email" description={user?.email || '—'} />
      </Section>

      {/* Playback */}
      <Section icon={Headphones} title="Playback">
        <SettingRow label="Crossfade" description={`${crossfadeDuration}s between tracks`}>
          <input
            type="range" min="0" max="12" step="1"
            value={crossfadeDuration}
            onChange={(e) => setCrossfadeDuration(Number(e.target.value))}
            style={{ width: 120, accentColor: 'var(--accent-primary)' }}
          />
        </SettingRow>
        <SettingRow label="Audio Quality">
          <select
            value={audioQuality}
            onChange={(e) => setAudioQuality(e.target.value)}
            style={{
              padding: '6px 12px', borderRadius: 'var(--radius-md)',
              background: 'var(--bg-elevated)', border: '1px solid var(--glass-border)',
              color: 'var(--text-primary)', fontSize: 'var(--text-sm)',
            }}
          >
            {AUDIO_QUALITY_OPTIONS.map(({ label, value }) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </SettingRow>
        <SettingRow label="Normalize Volume" description="Set same volume level for all tracks">
          <Toggle checked={normalizeVolume} onChange={toggleNormalizeVolume} />
        </SettingRow>
        <SettingRow label="Mono Audio" description="Combine stereo channels">
          <Toggle checked={monoAudio} onChange={toggleMonoAudio} />
        </SettingRow>
        <SettingRow label="Gapless Playback" description="Seamless transitions between tracks">
          <Toggle checked={gaplessPlayback} onChange={toggleGaplessPlayback} />
        </SettingRow>
      </Section>

      {/* Notifications */}
      <Section icon={Bell} title="Notifications">
        {Object.entries(notifications).map(([key, val]) => (
          <SettingRow key={key} label={key.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase())}>
            <Toggle checked={val} onChange={() => toggleNotification(key)} />
          </SettingRow>
        ))}
      </Section>

      {/* Privacy */}
      <Section icon={Shield} title="Privacy">
        <SettingRow label="Private Session" description="Don't record listening history">
          <Toggle checked={privateSession} onChange={togglePrivateSession} />
        </SettingRow>
        <SettingRow label="Listening History" description="Show what you've been listening to">
          <Toggle checked={listeningHistoryEnabled} onChange={toggleListeningHistory} />
        </SettingRow>
      </Section>

      {/* Shortcuts */}
      <Section icon={Keyboard} title="Keyboard Shortcuts">
        {[
          ['Space', 'Play / Pause'],
          ['← →', 'Seek ±5s'],
          ['↑ ↓', 'Volume ±5%'],
          ['M', 'Mute'],
          ['L', 'Like'],
          ['N', 'Next track'],
          ['P', 'Previous track'],
          ['Q', 'Toggle queue'],
          ['F', 'Full screen now playing'],
        ].map(([key, action]) => (
          <SettingRow key={key} label={action}>
            <kbd style={{
              padding: '4px 10px', borderRadius: 'var(--radius-sm)',
              background: 'var(--bg-elevated)', border: '1px solid var(--glass-border)',
              fontSize: 'var(--text-xs)', fontFamily: 'var(--font-mono)',
              color: 'var(--text-secondary)',
            }}>
              {key}
            </kbd>
          </SettingRow>
        ))}
      </Section>

      {/* Storage */}
      <Section icon={HardDrive} title="Storage & Cache">
        <SettingRow label="Cache Size" description={`${cacheSize} KB used`}>
          <button
            onClick={() => { storage.clear(); addToast({ type: 'success', message: 'Cache cleared' }); }}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              padding: '6px 14px', borderRadius: 'var(--radius-md)',
              background: 'rgba(248, 113, 113, 0.1)', color: 'var(--error)',
              fontSize: 'var(--text-sm)', fontWeight: 600,
            }}
          >
            <Trash2 size={14} /> Clear
          </button>
        </SettingRow>
      </Section>
    </div>
  );
}
