import { useRef, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Repeat1,
  Volume2, Volume1, VolumeX, Heart, Music2, ListMusic, Mic2,
  Maximize2, Timer, Gauge
} from 'lucide-react';
import usePlayerStore from '../../stores/playerStore';
import useLibraryStore from '../../stores/libraryStore';
import useUIStore from '../../stores/uiStore';
import { formatTime } from '../../utils/formatTime';
import { REPEAT_MODES, PLAYBACK_SPEEDS } from '../../utils/constants';
import styles from './PlayerBar.module.css';

export default function PlayerBar({ seek }) {
  const navigate = useNavigate();
  const seekBarRef = useRef(null);
  const volumeBarRef = useRef(null);
  const [isDraggingSeek, setIsDraggingSeek] = useState(false);
  const [dragTime, setDragTime] = useState(0);

  const {
    currentTrack, isPlaying, currentTime, duration, buffered, isLoading,
    volume, isMuted, playbackSpeed, repeatMode, shuffleMode,
    setIsPlaying, setVolume, toggleMute, setPlaybackSpeed,
    cycleRepeatMode, toggleShuffle, playNext, playPrevious,
    sleepTimerType,
  } = usePlayerStore();

  const { toggleLike, isLiked } = useLibraryStore();
  const { toggleNowPlaying, toggleQueue, openModal, addToast } = useUIStore();

  const liked = currentTrack ? isLiked(currentTrack.id) : false;

  // Seek bar interaction
  const handleSeekClick = useCallback((e) => {
    if (!seekBarRef.current || !duration) return;
    const rect = seekBarRef.current.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    seek?.(pct * duration);
  }, [duration, seek]);

  const handleSeekMouseDown = useCallback((e) => {
    setIsDraggingSeek(true);
    handleSeekClick(e);

    const onMove = (ev) => {
      if (!seekBarRef.current || !duration) return;
      const rect = seekBarRef.current.getBoundingClientRect();
      const pct = Math.max(0, Math.min(1, (ev.clientX - rect.left) / rect.width));
      setDragTime(pct * duration);
    };

    const onUp = (ev) => {
      if (seekBarRef.current && duration) {
        const rect = seekBarRef.current.getBoundingClientRect();
        const pct = Math.max(0, Math.min(1, (ev.clientX - rect.left) / rect.width));
        seek?.(pct * duration);
      }
      setIsDraggingSeek(false);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  }, [duration, seek]);

  // Volume bar interaction
  const handleVolumeClick = useCallback((e) => {
    if (!volumeBarRef.current) return;
    const rect = volumeBarRef.current.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    setVolume(pct);
  }, [setVolume]);

  const handleVolumeMouseDown = useCallback((e) => {
    handleVolumeClick(e);
    const onMove = (ev) => {
      if (!volumeBarRef.current) return;
      const rect = volumeBarRef.current.getBoundingClientRect();
      const pct = Math.max(0, Math.min(1, (ev.clientX - rect.left) / rect.width));
      setVolume(pct);
    };
    const onUp = () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  }, [setVolume]);

  // Volume scroll
  const handleVolumeWheel = useCallback((e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.05 : 0.05;
    setVolume(volume + delta);
  }, [volume, setVolume]);

  // Speed cycle
  const handleSpeedCycle = () => {
    const idx = PLAYBACK_SPEEDS.indexOf(playbackSpeed);
    const next = PLAYBACK_SPEEDS[(idx + 1) % PLAYBACK_SPEEDS.length];
    setPlaybackSpeed(next);
  };

  const VolumeIcon = isMuted || volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2;
  const displayTime = isDraggingSeek ? dragTime : currentTime;
  const progressPct = duration > 0 ? (displayTime / duration) * 100 : 0;
  const bufferedPct = duration > 0 ? (buffered / duration) * 100 : 0;

  const RepeatIcon = repeatMode === REPEAT_MODES.ONE ? Repeat1 : Repeat;

  if (!currentTrack) {
    return (
      <div className={styles.playerBar}>
        <div className={styles.emptyPlayer}>
          <div className={styles.emptyArt}>
            <Music2 size={20} />
          </div>
          <span className={styles.emptyText}>Choose something to play</span>
        </div>
        <div />
        <div />
      </div>
    );
  }

  return (
    <div className={styles.playerBar}>
      {/* Left — Track Info */}
      <div className={styles.trackInfo}>
        <div className={styles.artwork} onClick={toggleNowPlaying}>
          {currentTrack.artwork ? (
            <img src={currentTrack.artwork} alt={currentTrack.title} />
          ) : (
            <div className={styles.artworkPlaceholder}>
              <Music2 size={20} />
            </div>
          )}
        </div>
        <div className={styles.meta}>
          <span className={styles.title} onClick={toggleNowPlaying}>
            {currentTrack.title}
          </span>
          <span
            className={styles.artist}
            onClick={() => currentTrack.artistId && navigate(`/artist/${currentTrack.artistId}`)}
          >
            {currentTrack.artist}
          </span>
        </div>
        <button
          className={`${styles.likeBtn} ${liked ? styles.likeBtnActive : ''}`}
          onClick={() => {
            toggleLike(currentTrack.id);
            useLibraryStore.getState().addSong(currentTrack);
            addToast({
              type: 'success',
              message: liked ? 'Removed from Liked Songs' : 'Added to Liked Songs',
            });
          }}
        >
          <Heart size={16} fill={liked ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Center — Controls */}
      <div className={styles.controls}>
        <div className={styles.buttons}>
          <button
            className={`${styles.controlBtn} ${shuffleMode !== 'off' ? styles.controlBtnActive : ''}`}
            onClick={toggleShuffle}
            title="Shuffle"
          >
            <Shuffle size={16} />
          </button>
          <button className={styles.controlBtn} onClick={playPrevious} title="Previous">
            <SkipBack size={18} fill="currentColor" />
          </button>
          <button
            className={styles.playBtn}
            onClick={() => setIsPlaying(!isPlaying)}
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isLoading ? (
              <div className={styles.loadingDot} />
            ) : isPlaying ? (
              <Pause size={18} fill="currentColor" />
            ) : (
              <Play size={18} fill="currentColor" style={{ marginLeft: 2 }} />
            )}
          </button>
          <button className={styles.controlBtn} onClick={playNext} title="Next">
            <SkipForward size={18} fill="currentColor" />
          </button>
          <button
            className={`${styles.controlBtn} ${repeatMode !== REPEAT_MODES.OFF ? styles.controlBtnActive : ''}`}
            onClick={cycleRepeatMode}
            title={`Repeat: ${repeatMode}`}
          >
            <RepeatIcon size={16} />
          </button>
        </div>

        <div className={styles.seekWrapper}>
          <span className={styles.time}>{formatTime(displayTime)}</span>
          <div
            className={styles.seekBar}
            ref={seekBarRef}
            onMouseDown={handleSeekMouseDown}
          >
            <div className={styles.seekBuffered} style={{ width: `${bufferedPct}%` }} />
            <div className={styles.seekProgress} style={{ width: `${progressPct}%` }} />
            <div className={styles.seekThumb} style={{ left: `${progressPct}%` }} />
          </div>
          <span className={styles.time}>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Right — Volume & Extras */}
      <div className={styles.rightControls}>
        <button
          className={`${styles.controlBtn} ${styles.speedBtn} ${playbackSpeed !== 1 ? styles.speedBtnActive : ''}`}
          onClick={handleSpeedCycle}
          title={`Speed: ${playbackSpeed}x`}
        >
          {playbackSpeed}x
        </button>
        <button
          className={styles.controlBtn}
          onClick={() => openModal('sleepTimer')}
          title="Sleep Timer"
        >
          <Timer size={16} style={sleepTimerType ? { color: 'var(--accent-primary)' } : {}} />
        </button>
        <button className={styles.controlBtn} onClick={toggleQueue} title="Queue">
          <ListMusic size={16} />
        </button>
        <button className={styles.controlBtn} onClick={() => openModal('eq')} title="Equalizer">
          <Gauge size={16} />
        </button>

        <div className={styles.volumeWrapper} onWheel={handleVolumeWheel}>
          <button className={styles.controlBtn} onClick={toggleMute} title="Volume">
            <VolumeIcon size={16} />
          </button>
          <div
            className={styles.volumeBar}
            ref={volumeBarRef}
            onMouseDown={handleVolumeMouseDown}
          >
            <div className={styles.volumeProgress} style={{ width: `${volume * 100}%` }} />
            <div className={styles.volumeThumb} style={{ left: `${volume * 100}%` }} />
          </div>
        </div>

        <button className={styles.controlBtn} onClick={toggleNowPlaying} title="Now Playing">
          <Maximize2 size={16} />
        </button>
      </div>
    </div>
  );
}
