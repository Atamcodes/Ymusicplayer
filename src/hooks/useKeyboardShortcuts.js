import { useEffect } from 'react';
import usePlayerStore from '../stores/playerStore';
import useUIStore from '../stores/uiStore';
import useLibraryStore from '../stores/libraryStore';

export default function useKeyboardShortcuts(seekFn) {
  const {
    isPlaying, setIsPlaying, volume, setVolume, toggleMute,
    playNext, playPrevious, currentTrack,
  } = usePlayerStore();

  const { toggleNowPlaying, toggleQueue } = useUIStore();
  const { toggleLike } = useLibraryStore();

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Don't trigger if typing in an input
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable) {
        return;
      }

      switch (e.code) {
        case 'Space':
          e.preventDefault();
          setIsPlaying(!isPlaying);
          break;
        case 'ArrowRight':
          e.preventDefault();
          if (e.shiftKey) {
            playNext();
          } else if (seekFn) {
            const { currentTime } = usePlayerStore.getState();
            seekFn(currentTime + 5);
          }
          break;
        case 'ArrowLeft':
          e.preventDefault();
          if (e.shiftKey) {
            playPrevious();
          } else if (seekFn) {
            const { currentTime } = usePlayerStore.getState();
            seekFn(Math.max(0, currentTime - 5));
          }
          break;
        case 'ArrowUp':
          e.preventDefault();
          setVolume(Math.min(1, volume + 0.05));
          break;
        case 'ArrowDown':
          e.preventDefault();
          setVolume(Math.max(0, volume - 0.05));
          break;
        case 'KeyM':
          e.preventDefault();
          toggleMute();
          break;
        case 'KeyL':
          e.preventDefault();
          if (currentTrack) toggleLike(currentTrack.id);
          break;
        case 'KeyN':
          e.preventDefault();
          playNext();
          break;
        case 'KeyP':
          e.preventDefault();
          playPrevious();
          break;
        case 'KeyQ':
          e.preventDefault();
          toggleQueue();
          break;
        case 'KeyF':
          if (e.metaKey || e.ctrlKey) {
            // Allow browser find
            return;
          }
          e.preventDefault();
          toggleNowPlaying();
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying, volume, currentTrack]);
}
