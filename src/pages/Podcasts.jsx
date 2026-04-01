import { mockPodcasts } from '../api/mockData';
import { Play, Clock } from 'lucide-react';
import { formatDuration } from '../utils/formatTime';

export default function Podcasts() {
  return (
    <div style={{ padding: 'var(--space-6)', animation: 'fadeInUp var(--duration-slow) var(--ease-out)' }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', marginBottom: 'var(--space-6)' }}>
        Podcasts
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 'var(--space-4)' }}>
        {mockPodcasts.map((podcast) => (
          <div
            key={podcast.id}
            style={{
              background: 'var(--bg-elevated)',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              border: '1px solid var(--glass-border)',
              transition: 'all 0.2s ease',
              cursor: 'pointer',
            }}
          >
            <div style={{ display: 'flex', gap: 'var(--space-4)', padding: 'var(--space-4)' }}>
              <img
                src={podcast.artwork}
                alt={podcast.title}
                style={{ width: 100, height: 100, borderRadius: 'var(--radius-md)', objectFit: 'cover' }}
              />
              <div style={{ flex: 1 }}>
                <h3 style={{ fontWeight: 600, marginBottom: 4 }}>{podcast.title}</h3>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', marginBottom: 8 }}>{podcast.author}</p>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', lineHeight: 1.4, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {podcast.description}
                </p>
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--glass-border)', padding: 'var(--space-2) var(--space-4)' }}>
              {podcast.episodes.slice(0, 2).map((ep) => (
                <div
                  key={ep.id}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
                    padding: 'var(--space-2) 0',
                    borderBottom: '1px solid var(--glass-border)',
                  }}
                >
                  <button style={{
                    width: 32, height: 32, borderRadius: 'var(--radius-full)',
                    background: 'var(--accent-primary)', color: 'white',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>
                    <Play size={14} fill="white" />
                  </button>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 'var(--text-sm)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {ep.title}
                    </div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', display: 'flex', gap: 'var(--space-2)' }}>
                      <span>{ep.date}</span>
                      <span>•</span>
                      <span>{formatDuration(ep.duration)}</span>
                      {ep.resumePosition > 0 && (
                        <>
                          <span>•</span>
                          <span style={{ color: 'var(--accent-primary)' }}>
                            {Math.round((ep.resumePosition / ep.duration) * 100)}% played
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
