import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Heart, Share2, ListPlus, Music2, Radio, Disc3, User } from 'lucide-react';
import usePlayerStore from '../../stores/playerStore';
import useLibraryStore from '../../stores/libraryStore';
import useUIStore from '../../stores/uiStore';
import useColorExtractor from '../../hooks/useColorExtractor';
import Visualizer from './Visualizer';
import { mockLyrics, mockSongCredits } from '../../api/mockData';
import styles from './NowPlaying.module.css';

export default function NowPlaying() {
  const navigate = useNavigate();
  const { currentTrack, isPlaying, currentTime, analyserRef } = usePlayerStore();
  const { toggleLike, isLiked } = useLibraryStore();
  const { nowPlayingOpen, toggleNowPlaying, openModal, addToast } = useUIStore();
  const { gradient } = useColorExtractor(currentTrack?.artwork);

  const liked = currentTrack ? isLiked(currentTrack.id) : false;

  const activeLyricIndex = useMemo(() => {
    if (!currentTime) return 0;
    let idx = 0;
    for (let i = 0; i < mockLyrics.lines.length; i++) {
      if (mockLyrics.lines[i].time <= currentTime) idx = i;
      else break;
    }
    return idx;
  }, [currentTime]);

  if (!nowPlayingOpen || !currentTrack) return null;

  return (
    <div className={styles.overlay}>
      {/* Ambient background */}
      <div className={styles.background}>
        {currentTrack.artwork && (
          <div
            className={styles.backgroundImage}
            style={{ backgroundImage: `url(${currentTrack.artwork})` }}
          />
        )}
        <div className={styles.darkOverlay} style={{ background: gradient || undefined }} />
      </div>

      <button className={styles.closeBtn} onClick={toggleNowPlaying}>
        <X size={20} />
      </button>

      <div className={styles.content}>
        {/* Left — Album Art */}
        <div className={styles.artSection}>
          <div className={styles.artworkWrapper}>
            {currentTrack.artwork ? (
              <img src={currentTrack.artwork} alt={currentTrack.title} />
            ) : (
              <div className={styles.artworkPlaceholder}>
                <Music2 size={64} />
              </div>
            )}
          </div>
        </div>

        {/* Right — Track Info */}
        <div className={styles.infoSection}>
          <div>
            <h1 className={styles.trackTitle}>{currentTrack.title}</h1>
            <p
              className={styles.trackArtist}
              onClick={() => {
                toggleNowPlaying();
                if (currentTrack.artistId) navigate(`/artist/${currentTrack.artistId}`);
              }}
            >
              {currentTrack.artist}
            </p>
            <p className={styles.trackAlbum}>{currentTrack.album}</p>
          </div>

          <div className={styles.actions}>
            <button
              className={`${styles.actionBtn} ${liked ? styles.actionBtnActive : ''}`}
              onClick={() => {
                toggleLike(currentTrack.id);
                useLibraryStore.getState().addSong(currentTrack);
                addToast({ type: 'success', message: liked ? 'Removed from Liked' : 'Added to Liked' });
              }}
            >
              <Heart size={20} fill={liked ? 'currentColor' : 'none'} />
            </button>
            <button className={styles.actionBtn} onClick={() => openModal('addToPlaylist', currentTrack)}>
              <ListPlus size={20} />
            </button>
            <button className={styles.actionBtn} onClick={() => openModal('share', currentTrack)}>
              <Share2 size={20} />
            </button>
            <button
              className={styles.actionBtn}
              onClick={() => {
                toggleNowPlaying();
                if (currentTrack.artistId) navigate(`/artist/${currentTrack.artistId}`);
              }}
            >
              <User size={20} />
            </button>
            <button
              className={styles.actionBtn}
              onClick={() => {
                toggleNowPlaying();
                if (currentTrack.albumId) navigate(`/album/${currentTrack.albumId}`);
              }}
            >
              <Disc3 size={20} />
            </button>
          </div>

          {/* Lyrics */}
          <div className={styles.lyricsPanel}>
            {mockLyrics.lines.map((line, i) => (
              <div
                key={i}
                className={`${styles.lyricLine} ${i === activeLyricIndex ? styles.lyricLineActive : ''}`}
              >
                {line.text || '\u00A0'}
              </div>
            ))}
          </div>

          {/* Credits */}
          <div className={styles.credits}>
            <div className={styles.creditsTitle}>Song Credits</div>
            {Object.entries({
              'Producer': mockSongCredits.producer,
              'Songwriters': mockSongCredits.songwriter.join(', '),
              'Mixed by': mockSongCredits.mixedBy,
              'Mastered by': mockSongCredits.masteredBy,
              'Label': mockSongCredits.recordLabel,
            }).map(([label, value]) => (
              <div key={label} className={styles.creditRow}>
                <span className={styles.creditLabel}>{label}</span>
                <span className={styles.creditValue}>{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Visualizer at bottom */}
      <div className={styles.visualizerWrapper}>
        <Visualizer />
      </div>
    </div>
  );
}
