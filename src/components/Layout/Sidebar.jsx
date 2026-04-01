import { NavLink, useNavigate } from 'react-router-dom';
import {
  Home, Search, Library, Heart, Mic2, User, Plus, Music2, ListMusic
} from 'lucide-react';
import useLibraryStore from '../../stores/libraryStore';
import useUIStore from '../../stores/uiStore';
import { mockPlaylists } from '../../api/mockData';
import styles from './Sidebar.module.css';

const NAV_ITEMS = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/search', icon: Search, label: 'Search' },
  { to: '/library', icon: Library, label: 'Your Library' },
];

const LIBRARY_ITEMS = [
  { to: '/liked', icon: Heart, label: 'Liked Songs' },
  { to: '/podcasts', icon: Mic2, label: 'Podcasts' },
  { to: '/profile', icon: User, label: 'Profile' },
];

export default function Sidebar() {
  const { playlists } = useLibraryStore();
  const { openModal, addToast } = useUIStore();
  const navigate = useNavigate();

  const allPlaylists = playlists.length > 0 ? playlists : mockPlaylists.filter(p => !p.isSystem);

  const handleCreatePlaylist = () => {
    const { createPlaylist } = useLibraryStore.getState();
    const playlist = createPlaylist('My Playlist #' + (allPlaylists.length + 1));
    addToast({ type: 'success', message: 'Playlist created' });
    navigate(`/playlist/${playlist.id}`);
  };

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <div className={styles.logoIcon}>Y</div>
        <span className={styles.logoText}>Y Music</span>
      </div>

      <nav className={styles.nav}>
        {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `${styles.navItem} ${isActive && to === '/' ? styles.navItemActive : ''}`
            }
            end={to === '/'}
          >
            {({ isActive }) => (
              <>
                <span className={styles.navIcon}><Icon size={20} /></span>
                <span className={styles.navLabel}>{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className={styles.divider} />

      <nav className={styles.nav}>
        {LIBRARY_ITEMS.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `${styles.navItem} ${isActive ? styles.navItemActive : ''}`
            }
          >
            <span className={styles.navIcon}><Icon size={20} /></span>
            <span className={styles.navLabel}>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className={styles.divider} />

      <div className={styles.playlistSection}>
        <div className={styles.playlistHeader}>
          <span className={styles.playlistTitle}>Playlists</span>
          <button className={styles.createBtn} onClick={handleCreatePlaylist} title="Create Playlist">
            <Plus size={16} />
          </button>
        </div>

        {allPlaylists.map((playlist) => (
          <NavLink
            key={playlist.id}
            to={`/playlist/${playlist.id}`}
            className={({ isActive }) =>
              `${styles.playlistItem} ${isActive ? styles.playlistItemActive : ''}`
            }
          >
            <div className={styles.playlistIcon}>
              {playlist.artwork ? (
                <img src={playlist.artwork} alt="" />
              ) : (
                <ListMusic size={16} style={{ color: 'var(--text-tertiary)' }} />
              )}
            </div>
            <span className={styles.playlistName}>{playlist.name}</span>
          </NavLink>
        ))}
      </div>
    </aside>
  );
}
