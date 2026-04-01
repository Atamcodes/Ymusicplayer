import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getAlbumTracks } from '../api/itunes';
import usePlayerStore from '../stores/playerStore';
import useLibraryStore from '../stores/libraryStore';
import useUIStore from '../stores/uiStore';
import { TrackRow } from '../components/Cards/Cards';
import { SkeletonTrackList } from '../components/Common/Skeleton';
import { Play, Heart, Share2, MoreHorizontal, Clock, Music2 } from 'lucide-react';
import { formatTime, formatDate } from '../utils/formatTime';

export default function AlbumDetail() {
  const { id } = useParams();
  const [tracks, setTracks] = useState([]);
  const [albumInfo, setAlbumInfo] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const { setQueue, setIsPlaying } = usePlayerStore();
  const { saveAlbum, removeAlbum, isAlbumSaved } = useLibraryStore();
  const { addToast } = useUIStore();

  const saved = albumInfo ? isAlbumSaved(id) : false;

  useEffect(() => {
    async function load() {
      setIsLoading(true);
      const data = await getAlbumTracks(id);
      if (data.length > 0) {
        setTracks(data);
        setAlbumInfo({
          id,
          title: data[0].album,
          artist: data[0].artist,
          artistId: data[0].artistId,
          artwork: data[0].artwork,
          releaseDate: data[0].releaseDate,
          genre: data[0].genre,
          trackCount: data.length,
          type: 'album',
        });
      }
      setIsLoading(false);
    }
    load();
  }, [id]);

  const playAll = () => {
    if (tracks.length > 0) {
      setQueue(tracks, 0);
      setIsPlaying(true);
    }
  };

  const totalDuration = tracks.reduce((sum, t) => sum + (t.duration || 0), 0);

  return (
    <div style={{ padding: 'var(--space-6)', animation: 'fadeInUp var(--duration-slow) var(--ease-out)' }}>
      {/* Hero header */}
      <div style={{ display: 'flex', gap: 'var(--space-6)', marginBottom: 'var(--space-6)', alignItems: 'flex-end' }}>
        <div style={{
          width: 220, height: 220, borderRadius: 'var(--radius-lg)',
          overflow: 'hidden', flexShrink: 0,
          boxShadow: 'var(--shadow-xl)',
        }}>
          {albumInfo?.artwork ? (
            <img src={albumInfo.artwork} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <div style={{ width: '100%', height: '100%', background: 'var(--bg-elevated)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Music2 size={48} style={{ color: 'var(--text-tertiary)' }} />
            </div>
          )}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
          <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-tertiary)' }}>
            Album
          </span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-3xl)', lineHeight: 1.1 }}>
            {isLoading ? 'Loading...' : albumInfo?.title || 'Unknown Album'}
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
            <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{albumInfo?.artist}</span>
            <span>•</span>
            <span>{albumInfo?.releaseDate ? new Date(albumInfo.releaseDate).getFullYear() : ''}</span>
            <span>•</span>
            <span>{tracks.length} songs, {formatTime(totalDuration)}</span>
          </div>
        </div>
      </div>

      {/* Action bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
        <button
          onClick={playAll}
          style={{
            width: 52, height: 52, borderRadius: 'var(--radius-full)',
            background: 'var(--accent-primary)', color: 'white',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.2s ease', boxShadow: 'var(--shadow-glow)',
          }}
        >
          <Play size={22} fill="white" />
        </button>
        <button
          onClick={() => {
            if (albumInfo) {
              if (saved) { removeAlbum(id); addToast({ type: 'info', message: 'Removed from library' }); }
              else { saveAlbum(albumInfo); addToast({ type: 'success', message: 'Saved to library' }); }
            }
          }}
          style={{ color: saved ? 'var(--accent-primary)' : 'var(--text-secondary)', transition: 'transform 0.2s ease' }}
        >
          <Heart size={24} fill={saved ? 'currentColor' : 'none'} />
        </button>
        <button style={{ color: 'var(--text-secondary)' }}>
          <MoreHorizontal size={24} />
        </button>
      </div>

      {/* Track list header */}
      <div style={{
        display: 'grid', gridTemplateColumns: '32px 1fr auto',
        padding: '0 var(--space-4)', marginBottom: 'var(--space-2)',
        fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)',
        textTransform: 'uppercase', letterSpacing: '0.05em',
        borderBottom: '1px solid var(--glass-border)', paddingBottom: 'var(--space-2)',
      }}>
        <span>#</span>
        <span>Title</span>
        <Clock size={14} />
      </div>

      {/* Tracks */}
      {isLoading ? (
        <SkeletonTrackList count={10} />
      ) : (
        tracks.map((track, i) => (
          <TrackRow
            key={track.id}
            track={track}
            index={i + 1}
            showArt={false}
          />
        ))
      )}
    </div>
  );
}
