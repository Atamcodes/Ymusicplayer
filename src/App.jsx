import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Layout/Sidebar';
import Header from './components/Layout/Header';
import MobileNav from './components/Layout/MobileNav';
import PlayerBar from './components/Player/PlayerBar';
import NowPlaying from './components/Player/NowPlaying';
import QueuePanel from './components/Player/QueuePanel';
import Equalizer from './components/Player/Equalizer';
import SleepTimer from './components/Player/SleepTimer';
import Toast from './components/Common/Toast';
import ContextMenu from './components/Common/ContextMenu';
import ErrorBoundary from './components/Common/ErrorBoundary';
import AuthModal from './components/Auth/AuthModal';
import ShareModal from './components/Social/ShareModal';
import AddToPlaylistModal from './components/Social/AddToPlaylistModal';
import FriendActivity from './components/Social/FriendActivity';
import Home from './pages/Home';
import Search from './pages/Search';
import Library from './pages/Library';
import PlaylistDetail from './pages/PlaylistDetail';
import AlbumDetail from './pages/AlbumDetail';
import ArtistDetail from './pages/ArtistDetail';
import LikedSongs from './pages/LikedSongs';
import Podcasts from './pages/Podcasts';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import useAudioEngine from './hooks/useAudioEngine';
import useKeyboardShortcuts from './hooks/useKeyboardShortcuts';
import useMediaSession from './hooks/useMediaSession';
import useUIStore from './stores/uiStore';
import './index.css';

function AppContent() {
  const { seek } = useAudioEngine();
  useKeyboardShortcuts(seek);
  useMediaSession();

  const { activeModal, modalData, closeModal } = useUIStore();

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div style={{
        flex: 1,
        marginLeft: 'var(--sidebar-width)',
        marginBottom: 'var(--player-height)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}>
        <Header />

        <main style={{ flex: 1, overflow: 'auto' }} id="main-content">
          <ErrorBoundary>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/search" element={<Search />} />
              <Route path="/library" element={<Library />} />
              <Route path="/playlist/:id" element={<PlaylistDetail />} />
              <Route path="/album/:id" element={<AlbumDetail />} />
              <Route path="/artist/:id" element={<ArtistDetail />} />
              <Route path="/liked" element={<LikedSongs />} />
              <Route path="/podcasts" element={<Podcasts />} />
              <Route path="/podcast/:id" element={<Podcasts />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </ErrorBoundary>
        </main>
      </div>

      {/* Player Bar */}
      <PlayerBar seek={seek} />

      {/* Panels */}
      <QueuePanel />
      <NowPlaying />
      <FriendActivity />

      {/* Mobile Nav */}
      <MobileNav />

      {/* Modals */}
      <Equalizer
        isOpen={activeModal === 'eq'}
        onClose={closeModal}
      />
      <SleepTimer
        isOpen={activeModal === 'sleepTimer'}
        onClose={closeModal}
      />
      <AuthModal
        isOpen={activeModal === 'auth'}
        onClose={closeModal}
      />
      <ShareModal
        isOpen={activeModal === 'share'}
        onClose={closeModal}
        data={modalData}
      />
      <AddToPlaylistModal
        isOpen={activeModal === 'addToPlaylist'}
        onClose={closeModal}
        track={modalData}
      />

      {/* Overlays */}
      <ContextMenu />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
