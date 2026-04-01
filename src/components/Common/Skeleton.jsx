import styles from './Skeleton.module.css';

export function SkeletonBox({ width, height, style, className = '' }) {
  return (
    <div
      className={`${styles.skeleton} ${className}`}
      style={{ width, height, ...style }}
    />
  );
}

export function SkeletonText({ width = '100%', lines = 1 }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className={`${styles.skeleton} ${styles.text}`}
          style={{ width: i === lines - 1 && lines > 1 ? '60%' : width }}
        />
      ))}
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', minWidth: 160 }}>
      <div className={`${styles.skeleton} ${styles.card}`} />
      <SkeletonText width='80%' />
      <SkeletonText width='50%' />
    </div>
  );
}

export function SkeletonCardRow({ count = 5 }) {
  return (
    <div className={styles.cardRow}>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

export function SkeletonTrackRow() {
  return (
    <div className={styles.trackRow}>
      <div className={`${styles.skeleton} ${styles.trackArt}`} />
      <div className={styles.trackInfo}>
        <SkeletonText width='180px' />
        <SkeletonText width='120px' />
      </div>
    </div>
  );
}

export function SkeletonTrackList({ count = 8 }) {
  return (
    <div>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonTrackRow key={i} />
      ))}
    </div>
  );
}
