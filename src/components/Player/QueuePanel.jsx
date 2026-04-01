import { X, GripVertical, Music2, Trash2 } from 'lucide-react';
import usePlayerStore from '../../stores/playerStore';
import useUIStore from '../../stores/uiStore';
import useDragDrop from '../../hooks/useDragDrop';
import styles from './QueuePanel.module.css';

export default function QueuePanel() {
  const {
    queue, queueIndex, currentTrack,
    playTrackAt, removeFromQueue, reorderQueue,
  } = usePlayerStore();
  const { queueOpen, toggleQueue } = useUIStore();
  const { getDragProps } = useDragDrop(reorderQueue);

  if (!queueOpen) return null;

  const upNext = queue.slice(queueIndex + 1);

  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <h3 className={styles.title}>Queue</h3>
        <button className={styles.closeBtn} onClick={toggleQueue}>
          <X size={18} />
        </button>
      </div>

      {currentTrack && (
        <>
          <div className={styles.nowPlayingLabel}>Now Playing</div>
          <div className={styles.currentTrack}>
            <div className={styles.trackArt}>
              {currentTrack.artwork ? (
                <img src={currentTrack.artwork} alt="" />
              ) : (
                <Music2 size={18} />
              )}
            </div>
            <div className={styles.trackMeta}>
              <div className={styles.trackTitle}>{currentTrack.title}</div>
              <div className={styles.trackArtist}>{currentTrack.artist}</div>
            </div>
          </div>
        </>
      )}

      <div className={styles.upNextLabel}>Up Next ({upNext.length})</div>

      <div className={styles.list}>
        {upNext.length === 0 ? (
          <div className={styles.emptyQueue}>No tracks in queue</div>
        ) : (
          upNext.map((track, i) => {
            const actualIndex = queueIndex + 1 + i;
            return (
              <div
                key={`${track.id}-${actualIndex}`}
                className={styles.queueItem}
                onClick={() => playTrackAt(actualIndex)}
                {...getDragProps(actualIndex)}
              >
                <div className={styles.dragHandle}>
                  <GripVertical size={14} />
                </div>
                <div className={styles.queueArt}>
                  {track.artwork ? (
                    <img src={track.artwork} alt="" />
                  ) : (
                    <div style={{ width: '100%', height: '100%', background: 'var(--bg-elevated)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Music2 size={14} style={{ color: 'var(--text-tertiary)' }} />
                    </div>
                  )}
                </div>
                <div className={styles.queueMeta}>
                  <div className={styles.queueTitle}>{track.title}</div>
                  <div className={styles.queueArtist}>{track.artist}</div>
                </div>
                <button
                  className={styles.removeBtn}
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFromQueue(actualIndex);
                  }}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
