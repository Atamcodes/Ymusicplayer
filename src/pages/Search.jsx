import { useState, useEffect } from 'react';
import { searchAll } from '../api/itunes';
import useUIStore from '../stores/uiStore';
import usePlayerStore from '../stores/playerStore';
import useDebounce from '../hooks/useDebounce';
import { AlbumCard, ArtistCard, TrackRow, GenreCard } from '../components/Cards/Cards';
import { SkeletonTrackList, SkeletonCardRow } from '../components/Common/Skeleton';
import { GENRES, MOODS } from '../utils/constants';
import { Search as SearchIcon } from 'lucide-react';
import styles from './Search.module.css';

const TABS = ['All', 'Songs', 'Artists', 'Albums', 'Playlists'];

export default function Search() {
  const { searchQuery } = useUIStore();
  const { setQueue, setIsPlaying } = usePlayerStore();
  const debouncedQuery = useDebounce(searchQuery, 300);
  const [activeTab, setActiveTab] = useState('All');
  const [results, setResults] = useState({ tracks: [], albums: [], artists: [] });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!debouncedQuery || debouncedQuery.length < 2) {
      setResults({ tracks: [], albums: [], artists: [] });
      return;
    }

    const fetchResults = async () => {
      setIsLoading(true);
      try {
        const data = await searchAll(debouncedQuery, 15);
        setResults(data);
      } catch (e) {
        console.error('Search error:', e);
      }
      setIsLoading(false);
    };

    fetchResults();
  }, [debouncedQuery]);

  const hasResults = results.tracks.length > 0 || results.albums.length > 0 || results.artists.length > 0;
  const showBrowse = !debouncedQuery || debouncedQuery.length < 2;

  return (
    <div className={styles.page}>
      {showBrowse ? (
        <>
          <h2 className={styles.browseTitle}>Browse All</h2>

          <div className={styles.genreGrid}>
            {GENRES.map((genre) => (
              <GenreCard
                key={genre.id}
                genre={genre}
                onClick={() => {
                  useUIStore.getState().setSearchQuery(genre.name);
                }}
              />
            ))}
          </div>

          <h3 className={styles.sectionTitle} style={{ marginTop: 'var(--space-8)' }}>Moods</h3>
          <div className={styles.moodGrid}>
            {MOODS.map((mood) => (
              <div
                key={mood.id}
                className={styles.moodCard}
                style={{ background: mood.gradient }}
                onClick={() => useUIStore.getState().setSearchQuery(mood.name + ' music')}
              >
                {mood.name}
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className={styles.tabs}>
            {TABS.map((tab) => (
              <button
                key={tab}
                className={`${styles.tab} ${activeTab === tab ? styles.tabActive : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          {isLoading ? (
            <>
              <SkeletonTrackList count={5} />
              <div style={{ marginTop: 'var(--space-6)' }}>
                <SkeletonCardRow count={5} />
              </div>
            </>
          ) : !hasResults ? (
            <div className={styles.noResults}>
              <SearchIcon size={48} style={{ opacity: 0.3, marginBottom: 16 }} />
              <p>No results found for "{debouncedQuery}"</p>
            </div>
          ) : (
            <>
              {(activeTab === 'All' || activeTab === 'Songs') && results.tracks.length > 0 && (
                <section className={styles.resultsSection}>
                  <h3 className={styles.sectionTitle}>Songs</h3>
                  {results.tracks.slice(0, activeTab === 'All' ? 5 : 25).map((track, i) => (
                    <TrackRow
                      key={track.id}
                      track={track}
                      index={i + 1}
                      showArt
                    />
                  ))}
                </section>
              )}

              {(activeTab === 'All' || activeTab === 'Artists') && results.artists.length > 0 && (
                <section className={styles.resultsSection}>
                  <h3 className={styles.sectionTitle}>Artists</h3>
                  <div className={styles.cardScroll}>
                    {results.artists.map((artist) => (
                      <ArtistCard key={artist.id} artist={artist} />
                    ))}
                  </div>
                </section>
              )}

              {(activeTab === 'All' || activeTab === 'Albums') && results.albums.length > 0 && (
                <section className={styles.resultsSection}>
                  <h3 className={styles.sectionTitle}>Albums</h3>
                  <div className={styles.cardScroll}>
                    {results.albums.map((album) => (
                      <AlbumCard key={album.id} item={album} />
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}
