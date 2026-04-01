import { useEffect, useRef } from 'react';
import {
  Play, ListPlus, Heart, Radio, User, Disc3, Share2, Copy,
  Download, Trash2, Edit3, Plus
} from 'lucide-react';
import useUIStore from '../../stores/uiStore';
import usePlayerStore from '../../stores/playerStore';
import useLibraryStore from '../../stores/libraryStore';
import { useNavigate } from 'react-router-dom';
import styles from './ContextMenu.module.css';

export default function ContextMenu() {
  const { contextMenu, hideContextMenu, addToast, openModal } = useUIStore();
  const { setQueue, addToQueue, queue } = usePlayerStore();
  const { toggleLike, isLiked, addSong } = useLibraryStore();
  const menuRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClick = () => hideContextMenu();
    const handleScroll = () => hideContextMenu();
    window.addEventListener('click', handleClick);
    window.addEventListener('scroll', handleScroll, true);
    return () => {
      window.removeEventListener('click', handleClick);
      window.removeEventListener('scroll', handleScroll, true);
    };
  }, [hideContextMenu]);

  if (!contextMenu) return null;

  const { x, y, type, data } = contextMenu;
  const isTrack = type === 'track';
  const liked = isTrack && data?.id ? isLiked(data.id) : false;

  // Position to stay in viewport
  const posStyle = {
    left: Math.min(x, window.innerWidth - 240),
    top: Math.min(y, window.innerHeight - 400),
  };

  const handlePlay = () => {
    if (isTrack && data?.previewUrl) {
      setQueue([data], 0);
      addToast({ type: 'info', message: `Playing ${data.title}` });
    }
  };

  const handleAddToQueue = () => {
    if (isTrack) {
      addToQueue(data);
      addToast({ type: 'success', message: 'Added to queue' });
    }
  };

  const handleLike = () => {
    if (data?.id) {
      toggleLike(data.id);
      addSong(data);
      addToast({
        type: 'success',
        message: liked ? 'Removed from Liked Songs' : 'Added to Liked Songs',
      });
    }
  };

  const handleAddToPlaylist = () => {
    openModal('addToPlaylist', data);
  };

  const handleGoToArtist = () => {
    if (data?.artistId) navigate(`/artist/${data.artistId}`);
  };

  const handleGoToAlbum = () => {
    if (data?.albumId) navigate(`/album/${data.albumId}`);
  };

  const handleShare = () => {
    openModal('share', data);
  };

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(`https://y-player.app/track/${data?.id || ''}`);
    addToast({ type: 'success', message: 'Link copied to clipboard' });
  };

  return (
    <div className={styles.menu} style={posStyle} ref={menuRef} onClick={(e) => e.stopPropagation()}>
      {isTrack && (
        <>
          <button className={styles.item} onClick={handlePlay}>
            <span className={styles.icon}><Play size={16} /></span>
            <span className={styles.label}>Play</span>
          </button>
          <button className={styles.item} onClick={handleAddToQueue}>
            <span className={styles.icon}><ListPlus size={16} /></span>
            <span className={styles.label}>Add to Queue</span>
          </button>
          <div className={styles.separator} />
          <button className={styles.item} onClick={handleLike}>
            <span className={styles.icon}><Heart size={16} fill={liked ? 'currentColor' : 'none'} /></span>
            <span className={styles.label}>{liked ? 'Remove from Liked' : 'Like'}</span>
          </button>
          <button className={styles.item} onClick={handleAddToPlaylist}>
            <span className={styles.icon}><Plus size={16} /></span>
            <span className={styles.label}>Add to Playlist</span>
          </button>
          <div className={styles.separator} />
          <button className={styles.item} onClick={handleGoToArtist}>
            <span className={styles.icon}><User size={16} /></span>
            <span className={styles.label}>Go to Artist</span>
          </button>
          <button className={styles.item} onClick={handleGoToAlbum}>
            <span className={styles.icon}><Disc3 size={16} /></span>
            <span className={styles.label}>Go to Album</span>
          </button>
          <div className={styles.separator} />
          <button className={styles.item} onClick={handleShare}>
            <span className={styles.icon}><Share2 size={16} /></span>
            <span className={styles.label}>Share</span>
          </button>
          <button className={styles.item} onClick={handleCopyLink}>
            <span className={styles.icon}><Copy size={16} /></span>
            <span className={styles.label}>Copy Link</span>
          </button>
        </>
      )}
      {type === 'playlist' && (
        <>
          <button className={styles.item} onClick={handlePlay}>
            <span className={styles.icon}><Play size={16} /></span>
            <span className={styles.label}>Play</span>
          </button>
          <button className={styles.item} onClick={() => {
            openModal('renamePlaylist', data);
          }}>
            <span className={styles.icon}><Edit3 size={16} /></span>
            <span className={styles.label}>Rename</span>
          </button>
          <button className={styles.item} onClick={handleShare}>
            <span className={styles.icon}><Share2 size={16} /></span>
            <span className={styles.label}>Share</span>
          </button>
          <div className={styles.separator} />
          <button className={`${styles.item} ${styles.itemDanger}`} onClick={() => {
            addToast({ type: 'success', message: 'Playlist deleted' });
          }}>
            <span className={styles.icon}><Trash2 size={16} /></span>
            <span className={styles.label}>Delete</span>
          </button>
        </>
      )}
      {type === 'artist' && (
        <>
          <button className={styles.item} onClick={() => navigate(`/artist/${data?.id}`)}>
            <span className={styles.icon}><User size={16} /></span>
            <span className={styles.label}>Go to Artist</span>
          </button>
          <button className={styles.item} onClick={handlePlay}>
            <span className={styles.icon}><Radio size={16} /></span>
            <span className={styles.label}>Start Radio</span>
          </button>
          <button className={styles.item} onClick={handleShare}>
            <span className={styles.icon}><Share2 size={16} /></span>
            <span className={styles.label}>Share</span>
          </button>
        </>
      )}
      {type === 'album' && (
        <>
          <button className={styles.item} onClick={handlePlay}>
            <span className={styles.icon}><Play size={16} /></span>
            <span className={styles.label}>Play</span>
          </button>
          <button className={styles.item} onClick={() => navigate(`/album/${data?.id}`)}>
            <span className={styles.icon}><Disc3 size={16} /></span>
            <span className={styles.label}>Go to Album</span>
          </button>
          <button className={styles.item} onClick={handleShare}>
            <span className={styles.icon}><Share2 size={16} /></span>
            <span className={styles.label}>Share</span>
          </button>
        </>
      )}
    </div>
  );
}
