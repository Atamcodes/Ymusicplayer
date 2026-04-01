import { useEffect } from 'react';
import usePlayerStore from '../stores/playerStore';

export default function useMediaSession() {
  const { currentTrack, isPlaying, setIsPlaying, playNext, playPrevious } = usePlayerStore();

  useEffect(() => {
    if (!('mediaSession' in navigator)) return;

    if (currentTrack) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: currentTrack.title || 'Unknown Track',
        artist: currentTrack.artist || 'Unknown Artist',
        album: currentTrack.album || '',
        artwork: currentTrack.artwork ? [
          { src: currentTrack.artwork, sizes: '512x512', type: 'image/jpeg' },
        ] : [],
      });
    }

    navigator.mediaSession.playbackState = isPlaying ? 'playing' : 'paused';

    navigator.mediaSession.setActionHandler('play', () => setIsPlaying(true));
    navigator.mediaSession.setActionHandler('pause', () => setIsPlaying(false));
    navigator.mediaSession.setActionHandler('nexttrack', playNext);
    navigator.mediaSession.setActionHandler('previoustrack', playPrevious);
    navigator.mediaSession.setActionHandler('stop', () => setIsPlaying(false));

  }, [currentTrack, isPlaying, setIsPlaying, playNext, playPrevious]);
}
