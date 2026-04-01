import { useState } from 'react';
import Modal from '../Common/Modal';
import useAuthStore from '../../stores/authStore';
import useUIStore from '../../stores/uiStore';
import { Music2 } from 'lucide-react';

export default function AuthModal({ isOpen, onClose }) {
  const [mode, setMode] = useState('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const { signIn, signUp } = useAuthStore();
  const { addToast } = useUIStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === 'signin') {
      signIn(email, password);
      addToast({ type: 'success', message: 'Welcome back!' });
    } else {
      signUp(email, password, name);
      addToast({ type: 'success', message: 'Account created!' });
    }
    onClose();
  };

  const inputStyle = {
    width: '100%', padding: '12px 16px',
    background: 'var(--bg-elevated)',
    borderRadius: 'var(--radius-md)',
    border: '1px solid var(--glass-border-lighter)',
    color: 'var(--text-primary)',
    fontSize: 'var(--text-sm)',
    transition: 'border-color 0.2s ease',
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem', padding: '1rem 0' }}>
        <div style={{
          width: 56, height: 56, borderRadius: 'var(--radius-lg)',
          background: 'var(--accent-gradient)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white',
          fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 800,
        }}>
          Y
        </div>

        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)' }}>
          {mode === 'signin' ? 'Welcome Back' : 'Join Y Music'}
        </h2>

        <form onSubmit={handleSubmit} style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {mode === 'signup' && (
            <input
              style={inputStyle}
              type="text"
              placeholder="Display name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          )}
          <input
            style={inputStyle}
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            style={inputStyle}
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            style={{
              width: '100%', padding: '14px',
              background: 'var(--accent-primary)',
              color: 'white', borderRadius: 'var(--radius-full)',
              fontWeight: 700, fontSize: 'var(--text-base)',
              transition: 'all 0.2s ease',
              border: 'none', cursor: 'pointer',
            }}
          >
            {mode === 'signin' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <button
          onClick={() => setMode(mode === 'signin' ? 'signup' : 'signin')}
          style={{
            fontSize: 'var(--text-sm)', color: 'var(--text-secondary)',
            transition: 'color 0.2s ease',
          }}
        >
          {mode === 'signin' ? "Don't have an account? Sign Up" : 'Already have an account? Sign In'}
        </button>
      </div>
    </Modal>
  );
}
