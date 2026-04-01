import { useEffect, useRef, useCallback } from 'react';
import usePlayerStore from '../stores/playerStore';
import useLibraryStore from '../stores/libraryStore';
import useSettingsStore from '../stores/settingsStore';

export default function useAudioEngine() {
  const audioRef = useRef(null);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const sourceRef = useRef(null);
  const eqFiltersRef = useRef([]);
  const gainNodeRef = useRef(null);
  const connectedRef = useRef(false);

  const {
    currentTrack, isPlaying, volume, playbackSpeed,
    setIsPlaying, setCurrentTime, setDuration, setBuffered,
    setIsLoading, setAudioRefs, playNext, repeatMode,
    sleepTimerType, sleepTimerEnd, clearSleepTimer,
  } = usePlayerStore();

  const { eqEnabled, eqGains } = useSettingsStore();
  const { incrementPlayCount, addToRecentlyPlayed } = useLibraryStore();

  // Initialize audio element
  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.preload = 'auto';
      audioRef.current.crossOrigin = 'anonymous';
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
      }
    };
  }, []);

  // Setup Web Audio API context
  const setupAudioContext = useCallback(() => {
    if (audioContextRef.current || !audioRef.current) return;

    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      audioContextRef.current = ctx;

      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.8;
      analyserRef.current = analyser;

      const source = ctx.createMediaElementSource(audioRef.current);
      sourceRef.current = source;

      const gainNode = ctx.createGain();
      gainNodeRef.current = gainNode;

      // Create 10-band EQ
      const frequencies = [32, 64, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];
      const filters = frequencies.map((freq, i) => {
        const filter = ctx.createBiquadFilter();
        filter.type = i === 0 ? 'lowshelf' : i === frequencies.length - 1 ? 'highshelf' : 'peaking';
        filter.frequency.value = freq;
        filter.Q.value = 1.4;
        filter.gain.value = 0;
        return filter;
      });
      eqFiltersRef.current = filters;

      // Chain: source -> filters -> gain -> analyser -> destination
      let currentNode = source;
      filters.forEach(filter => {
        currentNode.connect(filter);
        currentNode = filter;
      });
      currentNode.connect(gainNode);
      gainNode.connect(analyser);
      analyser.connect(ctx.destination);

      connectedRef.current = true;

      setAudioRefs(audioRef.current, ctx, analyser);
    } catch (e) {
      console.warn('Web Audio API not available:', e);
      connectedRef.current = false;
    }
  }, [setAudioRefs]);

  // Load and play track
  useEffect(() => {
    if (!currentTrack?.previewUrl || !audioRef.current) return;

    const audio = audioRef.current;
    audio.src = currentTrack.previewUrl;
    audio.load();

    if (isPlaying) {
      setupAudioContext();
      if (audioContextRef.current?.state === 'suspended') {
        audioContextRef.current.resume();
      }
      audio.play().catch(e => console.warn('Playback failed:', e));
    }

    // Track listener
    incrementPlayCount(currentTrack.id);
    addToRecentlyPlayed({
      id: currentTrack.id,
      name: currentTrack.title,
      type: 'track',
      artwork: currentTrack.artwork,
      subtext: currentTrack.artist,
    });
  }, [currentTrack?.id]);

  // Play/Pause
  useEffect(() => {
    if (!audioRef.current) return;

    if (isPlaying) {
      setupAudioContext();
      if (audioContextRef.current?.state === 'suspended') {
        audioContextRef.current.resume();
      }
      audioRef.current.play().catch(() => {});
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, setupAudioContext]);

  // Volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Playback speed
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackSpeed;
    }
  }, [playbackSpeed]);

  // EQ gains
  useEffect(() => {
    eqFiltersRef.current.forEach((filter, i) => {
      filter.gain.value = eqEnabled ? (eqGains[i] || 0) : 0;
    });
  }, [eqEnabled, eqGains]);

  // Audio events
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onDurationChange = () => setDuration(audio.duration || 0);
    const onLoadedData = () => {
      setDuration(audio.duration || 0);
      setIsLoading(false);
    };
    const onWaiting = () => setIsLoading(true);
    const onCanPlay = () => setIsLoading(false);
    const onEnded = () => {
      if (sleepTimerType === 'endOfTrack') {
        setIsPlaying(false);
        clearSleepTimer();
        return;
      }
      if (repeatMode === 'one') {
        audio.currentTime = 0;
        audio.play().catch(() => {});
      } else {
        playNext();
      }
    };
    const onProgress = () => {
      if (audio.buffered.length > 0) {
        setBuffered(audio.buffered.end(audio.buffered.length - 1));
      }
    };
    const onError = () => {
      console.error('Audio error:', audio.error);
      setIsLoading(false);
    };

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('durationchange', onDurationChange);
    audio.addEventListener('loadeddata', onLoadedData);
    audio.addEventListener('waiting', onWaiting);
    audio.addEventListener('canplay', onCanPlay);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('progress', onProgress);
    audio.addEventListener('error', onError);

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('durationchange', onDurationChange);
      audio.removeEventListener('loadeddata', onLoadedData);
      audio.removeEventListener('waiting', onWaiting);
      audio.removeEventListener('canplay', onCanPlay);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('progress', onProgress);
      audio.removeEventListener('error', onError);
    };
  }, [repeatMode, sleepTimerType, playNext, clearSleepTimer]);

  // Sleep timer check
  useEffect(() => {
    if (!sleepTimerEnd || sleepTimerType !== 'timed') return;
    const interval = setInterval(() => {
      if (Date.now() >= sleepTimerEnd) {
        setIsPlaying(false);
        clearSleepTimer();
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [sleepTimerEnd, sleepTimerType]);

  // Seek function
  const seek = useCallback((time) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  }, [setCurrentTime]);

  return { audioRef, seek };
}
