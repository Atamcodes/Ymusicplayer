import { useState } from 'react';
import Modal from '../Common/Modal';
import useSettingsStore from '../../stores/settingsStore';
import { EQ_PRESETS, EQ_FREQUENCIES } from '../../utils/constants';

export default function Equalizer({ isOpen, onClose }) {
  const { eqEnabled, eqPreset, eqGains, setEqEnabled, setEqPreset, setEqGain } = useSettingsStore();

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Equalizer">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* Enable toggle */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>Enable Equalizer</span>
          <button
            onClick={() => setEqEnabled(!eqEnabled)}
            style={{
              width: 48, height: 26, borderRadius: 13,
              background: eqEnabled ? 'var(--accent-primary)' : 'var(--bg-elevated)',
              position: 'relative', transition: 'background 0.2s ease',
              border: '1px solid var(--glass-border-lighter)',
            }}
          >
            <div style={{
              width: 20, height: 20, borderRadius: '50%', background: 'white',
              position: 'absolute', top: 2,
              left: eqEnabled ? 24 : 3,
              transition: 'left 0.2s ease',
              boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
            }} />
          </button>
        </div>

        {/* Presets */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {Object.entries(EQ_PRESETS).map(([key, preset]) => (
            <button
              key={key}
              onClick={() => setEqPreset(key)}
              style={{
                padding: '6px 14px',
                borderRadius: 'var(--radius-full)',
                fontSize: 'var(--text-xs)',
                fontWeight: 600,
                background: eqPreset === key ? 'var(--accent-primary)' : 'var(--bg-elevated)',
                color: eqPreset === key ? 'white' : 'var(--text-secondary)',
                border: '1px solid var(--glass-border)',
                transition: 'all 0.15s ease',
              }}
            >
              {preset.name}
            </button>
          ))}
        </div>

        {/* Frequency bands */}
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-end', justifyContent: 'center', height: 200 }}>
          {EQ_FREQUENCIES.map((freq, i) => (
            <div key={freq} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, flex: 1 }}>
              <div style={{ height: 150, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <input
                  type="range"
                  min="-12"
                  max="12"
                  step="1"
                  value={eqGains[i] || 0}
                  onChange={(e) => setEqGain(i, Number(e.target.value))}
                  disabled={!eqEnabled}
                  style={{
                    writingMode: 'vertical-lr',
                    direction: 'rtl',
                    appearance: 'slider-vertical',
                    height: 120,
                    width: 24,
                    accentColor: 'var(--accent-primary)',
                    opacity: eqEnabled ? 1 : 0.3,
                  }}
                />
              </div>
              <span style={{
                fontSize: '10px',
                color: 'var(--text-tertiary)',
                whiteSpace: 'nowrap',
              }}>
                {freq >= 1000 ? `${freq / 1000}k` : freq}
              </span>
              <span style={{
                fontSize: '10px',
                color: 'var(--accent-primary)',
                fontWeight: 600,
                fontVariantNumeric: 'tabular-nums',
              }}>
                {(eqGains[i] || 0) > 0 ? '+' : ''}{eqGains[i] || 0}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Modal>
  );
}
