import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { searchItunes, getArtistAlbums } from '../api/itunes';
import usePlayerStore from '../stores/playerStore';
import useLibraryStore from '../stores/libraryStore';
import useUIStore from '../stores/uiStore';
import { TrackRow, AlbumCard } from '../components/Cards/Cards';
import { SkeletonTrackList, SkeletonCardRow } from '../components/Common/Skeleton';
import { Play, UserPlus, UserCheck, Share2, Music2 } from 'lucide-react';

export default function ArtistDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [topTracks, setTopTracks] = useState([]);
  const [albums, setAlbums] = useState([]);
  const [artistName, setArtistName] = useState('');
  const [artistArt, setArtistArt] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const { setQueue, setIsPlaying } = usePlayerStore();
  const { followArtist, unfollowArtist, isFollowing } = useLibraryStore();
  const { addToast, openModal } = useUIStore();

  const following = isFollowing(id);

  useEffect(() => {
    async function load() {
      setIsLoading(true);
      try {
        const [albumsData] = await Promise.all([
          getArtistAlbums(id),
        ]);
        setAlbums(albumsData);

        if (albumsData.length > 0) {
          setArtistName(albumsData[0].artist);
          setArtistArt(albumsData[0].artwork);

          const tracksData = await searchItunes(albumsData[0].artist, { limit: 10 });
          setTopTracks(tracksData);
        }
      } catch (e) {
        console.error('Artist load error:', e);
      }
      setIsLoading(false);
    }
    load();
  }, [id]);

  const handleFollow = () => {
    if (following) {
      unfollowArtist(id);
      addToast({ type: 'info', message: 'Unfollowed' });
    } else {
      followArtist({ id, name: artistName, artwork: artistArt, type: 'artist' });
      addToast({ type: 'success', message: `Following ${artistName}` });
    }
  };

  return (
    <div style={{ animation: 'fadeInUp var(--duration-slow) var(--ease-out)' }}>
      {/* Hero banner */}
      <div style={{
        position: 'relative', height: 340, overflow: 'hidden',
        marginBottom: 'var(--space-6)',
      }}>
        {artistArt && (
          <div style={{
            position: 'absolute', inset: '-20px',
            backgroundImage: `url(${artistArt})`,
            backgroundSize: 'cover', backgroundPosition: 'center',
            filter: 'blur(40px) brightness(0.4)', transform: 'scale(1.1)',
          }} />
        )}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(transparent 30%, var(--bg-primary) 100%)',
        }} />
        <div style={{
          position: 'relative', height: '100%', display: 'flex',
          alignItems: 'flex-end', padding: 'var(--space-6)', gap: 'var(--space-6)',
        }}>
          <div style={{
            width: 180, height: 180, borderRadius: 'var(--radius-full)',
            overflow: 'hidden', flexShrink: 0, boxShadow: 'var(--shadow-xl)',
            border: '4px solid rgba(255,255,255,0.1)',
          }}>
            {artistArt ? (
              <img src={artistArt} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <div style={{ width: '100%', height: '100%', background: 'var(--bg-elevated)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Music2 size={48} style={{ color: 'var(--text-tertiary)' }} />
              </div>
            )}
          </div>
          <div>
            <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-tertiary)' }}>
              Artist
            </span>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-4xl)', lineHeight: 1.1, marginBottom: 'var(--space-2)' }}>
              {isLoading ? 'Loading...' : artistName || 'Unknown Artist'}
            </h1>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
              {Math.floor(Math.random() * 50 + 5)}M monthly listeners
            </p>
          </div>
        </div>
      </div>

      <div style={{ padding: '0 var(--space-6)' }}>
        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-8)' }}>
          <button
            onClick={() => { if (topTracks.length) { setQueue(topTracks, 0); setIsPlaying(true); } }}
            style={{
              width: 52, height: 52, borderRadius: 'var(--radius-full)',
              background: 'var(--accent-primary)', color: 'white',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: 'var(--shadow-glow)', transition: 'transform 0.2s ease',
            }}
          >
            <Play size={22} fill="white" />
          </button>
          <button
            onClick={handleFollow}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              padding: '8px 20px', borderRadius: 'var(--radius-full)',
              border: '1px solid var(--glass-border-lighter)',
              fontSize: 'var(--text-sm)', fontWeight: 600,
              color: following ? 'var(--accent-primary)' : 'var(--text-secondary)',
              transition: 'all 0.2s ease',
            }}
          >
            {following ? <UserCheck size={16} /> : <UserPlus size={16} />}
            {following ? 'Following' : 'Follow'}
          </button>
          <button onClick={() => openModal('share', { name: artistName, id })} style={{ color: 'var(--text-secondary)' }}>
            <Share2 size={20} />
          </button>
        </div>

        {/* Top tracks */}
        <section style={{ marginBottom: 'var(--space-10)' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)', marginBottom: 'var(--space-4)' }}>
            Popular
          </h2>
          {isLoading ? (
            <SkeletonTrackList count={5} />
          ) : (
            topTracks.slice(0, 5).map((track, i) => (
              <TrackRow key={track.id} track={track} index={i + 1} />
            ))
          )}
        </section>

        {/* Discography */}
        <section style={{ marginBottom: 'var(--space-10)' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)', marginBottom: 'var(--space-4)' }}>
            Discography
          </h2>
          {isLoading ? (
            <SkeletonCardRow count={5} />
          ) : (
            <div style={{ display: 'flex', gap: 'var(--space-3)', overflowX: 'auto', paddingBottom: 'var(--space-2)' }}>
              {albums.map((album) => (
                <AlbumCard key={album.id} item={album} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
