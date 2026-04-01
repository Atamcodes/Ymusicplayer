import { useNavigate, useLocation } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Search, Bell, Ghost, Settings } from 'lucide-react';
import useUIStore from '../../stores/uiStore';
import useAuthStore from '../../stores/authStore';
import useSettingsStore from '../../stores/settingsStore';
import styles from './Header.module.css';

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const { searchQuery, setSearchQuery } = useUIStore();
  const { user, isAuthenticated } = useAuthStore();
  const { privateSession } = useSettingsStore();

  const handleSearch = (e) => {
    const val = e.target.value;
    setSearchQuery(val);
    if (val && location.pathname !== '/search') {
      navigate('/search');
    }
  };

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <button className={styles.navBtn} onClick={() => navigate(-1)}>
          <ChevronLeft size={18} />
        </button>
        <button className={styles.navBtn} onClick={() => navigate(1)}>
          <ChevronRight size={18} />
        </button>
      </div>

      <div className={styles.center}>
        <div className={styles.searchWrapper}>
          <Search size={16} className={styles.searchIcon} />
          <input
            className={styles.searchInput}
            type="text"
            placeholder="What do you want to listen to?"
            value={searchQuery}
            onChange={handleSearch}
            id="global-search"
          />
        </div>
      </div>

      <div className={styles.right}>
        {privateSession && (
          <div className={styles.privateIndicator}>
            <Ghost size={14} />
            <span>Private</span>
          </div>
        )}

        <button className={styles.iconBtn} onClick={() => navigate('/settings')} title="Settings">
          <Settings size={18} />
        </button>

        {isAuthenticated && user ? (
          <img
            src={user.avatar}
            alt={user.displayName}
            className={styles.avatar}
            onClick={() => navigate('/profile')}
          />
        ) : (
          <button
            className={styles.iconBtn}
            onClick={() => useUIStore.getState().openModal('auth')}
            style={{ background: 'var(--accent-primary)', color: 'white' }}
          >
            <span style={{ fontSize: '12px', fontWeight: 700 }}>IN</span>
          </button>
        )}
      </div>
    </header>
  );
}
