import { Play, Heart, MoreHorizontal, Music2, Pause } from 'lucide-react';
import usePlayerStore from '../../stores/playerStore';
import useLibraryStore from '../../stores/libraryStore';
import useUIStore from '../../stores/uiStore';
import { formatTime } from '../../utils/formatTime';
import { useNavigate } from 'react-router-dom';
import styles from './Cards.module.css';

// ── Album / Playlist Card ──
export function AlbumCard({ item, onClick }) {
  const navigate = useNavigate();
  const { setQueue, setIsPlaying } = usePlayerStore();

  const handleClick = () => {
    if (onClick) onClick();
    else if (item.type === 'album') navigate(`/album/${item.id}`);
    else if (item.type === 'playlist') navigate(`/playlist/${item.id}`);
  };

  const handlePlay = (e) => {
    e.stopPropagation();
    if (item.tracks?.length) {
      setQueue(item.tracks, 0);
      setIsPlaying(true);
    }
  };

  return (
    <div className={styles.card} onClick={handleClick} onContextMenu={(e) => {
      e.preventDefault();
      useUIStore.getState().showContextMenu(e.clientX, e.clientY, item.type || 'album', item);
    }}>
      <div className={styles.artworkWrapper}>
        {item.artwork ? (
          <img className={styles.artwork} src={item.artwork} alt={item.title || item.name} loading="lazy" />
        ) : item.gradient ? (
          <div className={styles.artworkPlaceholder} style={{ background: item.gradient }}>
            <Music2 size={32} />
          </div>
        ) : (
          <div className={styles.artworkPlaceholder}>
            <Music2 size={32} />
          </div>
        )}
        <button className={styles.playOverlay} onClick={handlePlay}>
          <Play size={20} fill="white" />
        </button>
      </div>
      <div className={styles.meta}>
        <div className={styles.title}>{item.title || item.name}</div>
        <div className={styles.subtitle}>{item.artist || item.description || item.subtext || ''}</div>
      </div>
    </div>
  );
}

// ── Artist Card ──
export function ArtistCard({ artist }) {
  const navigate = useNavigate();

  return (
    <div className={styles.card} onClick={() => navigate(`/artist/${artist.id}`)}>
      <div className={styles.artworkWrapper}>
        {artist.artwork ? (
          <img className={`${styles.artwork} ${styles.artistArtwork}`} src={artist.artwork} alt={artist.name} loading="lazy" />
        ) : (
          <div className={`${styles.artworkPlaceholder} ${styles.artistArtwork}`}>
            <Music2 size={32} />
          </div>
        )}
      </div>
      <div className={styles.meta}>
        <div className={styles.title}>{artist.name}</div>
        <div className={styles.subtitle}>Artist</div>
      </div>
    </div>
  );
}

// ── Track Row ──
export function TrackRow({ track, index, showArt = true, showNumber = true, isPlaying: isActive }) {
  const { setQueue, currentTrack, isPlaying, setIsPlaying } = usePlayerStore();
  const { toggleLike, isLiked } = useLibraryStore();
  const { showContextMenu, addToast } = useUIStore();

  const liked = isLiked(track.id);
  const isCurrent = currentTrack?.id === track.id;

  const handlePlay = () => {
    if (isCurrent) {
      setIsPlaying(!isPlaying);
    } else {
      setQueue([track], 0);
      setIsPlaying(true);
    }
  };

  return (
    <div
      className={`${styles.trackRow} ${isCurrent ? styles.trackRowActive : ''}`}
      onClick={handlePlay}
      onContextMenu={(e) => {
        e.preventDefault();
        showContextMenu(e.clientX, e.clientY, 'track', track);
      }}
    >
      {showNumber && (
        <>
          <span className={styles.trackNumber}>{isCurrent && isPlaying ? '♫' : index}</span>
          <span className={styles.trackPlayIcon}>
            {isCurrent && isPlaying ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
          </span>
        </>
      )}
      {showArt && (
        <div className={styles.trackArt}>
          {track.artwork ? (
            <img src={track.artworkSmall || track.artwork} alt="" loading="lazy" />
          ) : (
            <div style={{ width: '100%', height: '100%', background: 'var(--bg-elevated)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Music2 size={14} style={{ color: 'var(--text-tertiary)' }} />
            </div>
          )}
        </div>
      )}
      <div className={styles.trackMeta}>
        <div className={`${styles.trackTitle} ${isCurrent ? styles.trackTitlePlaying : ''}`}>
          {track.title}
          {track.explicit && <span className={styles.explicit}>E</span>}
        </div>
        <div className={styles.trackArtist}>{track.artist}</div>
      </div>
      <div className={styles.trackActions}>
        <button
          className={`${styles.trackActionBtn} ${liked ? styles.likedBtn : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            toggleLike(track.id);
            useLibraryStore.getState().addSong(track);
            addToast({ type: 'success', message: liked ? 'Removed from Liked' : 'Added to Liked' });
          }}
        >
          <Heart size={14} fill={liked ? 'currentColor' : 'none'} />
        </button>
        <button className={styles.trackActionBtn} onClick={(e) => {
          e.stopPropagation();
          showContextMenu(e.clientX, e.clientY, 'track', track);
        }}>
          <MoreHorizontal size={14} />
        </button>
      </div>
      <span className={styles.trackDuration}>{formatTime(track.duration)}</span>
    </div>
  );
}

// ── Genre Card ──
export function GenreCard({ genre, onClick }) {
  return (
    <div
      className={styles.genreCard}
      style={{ background: genre.gradient || genre.color }}
      onClick={onClick}
    >
      <span className={styles.genreEmoji}>{genre.icon}</span>
      <span className={styles.genreName}>{genre.name}</span>
    </div>
  );
}

// ── Recently Played Card (compact) ──
export function RecentCard({ item, onClick }) {
  return (
    <div className={styles.recentCard} onClick={onClick}>
      <div className={styles.recentArt}>
        {item.artwork ? (
          <img src={item.artwork} alt={item.name} loading="lazy" />
        ) : item.gradient ? (
          <div style={{ width: '100%', height: '100%', background: item.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Music2 size={18} style={{ color: 'white' }} />
          </div>
        ) : null}
      </div>
      <span className={styles.recentName}>{item.name}</span>
    </div>
  );
}
