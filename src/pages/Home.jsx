import { useState, useEffect } from 'react';
import { AlbumCard, RecentCard } from '../components/Cards/Cards';
import { SkeletonCardRow } from '../components/Common/Skeleton';
import { searchItunes } from '../api/itunes';
import { homeSections, generateMockRecentlyPlayed } from '../api/mockData';
import usePlayerStore from '../stores/playerStore';
import styles from './Home.module.css';

export default function Home() {
  const [trending, setTrending] = useState([]);
  const [newReleases, setNewReleases] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const { setQueue, setIsPlaying } = usePlayerStore();

  const recentlyPlayed = generateMockRecentlyPlayed();

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      try {
        const [trendingData, releasesData] = await Promise.all([
          searchItunes('top hits 2024', { limit: 15 }),
          searchItunes('new music 2024', { entity: 'album', limit: 15 }),
        ]);
        setTrending(trendingData);
        setNewReleases(releasesData);
      } catch (e) {
        console.error('Failed to load home data:', e);
      }
      setIsLoading(false);
    }
    loadData();
  }, []);

  const handlePlayTrending = () => {
    if (trending.length > 0) {
      setQueue(trending, 0);
      setIsPlaying(true);
    }
  };

  return (
    <div className={styles.page}>
      <h1 className={styles.greeting}>{greeting}</h1>

      {/* Recently Played grid */}
      <div className={styles.recentGrid}>
        {recentlyPlayed.map((item) => (
          <RecentCard key={item.id} item={item} onClick={() => {}} />
        ))}
      </div>

      {/* Made For You */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>{homeSections.madeForYou.title}</h2>
          <button className={styles.showAll}>Show all</button>
        </div>
        <div className={styles.cardScroll}>
          {homeSections.madeForYou.items.map((item) => (
            <AlbumCard key={item.id} item={{ ...item, title: item.name, type: 'playlist' }} />
          ))}
        </div>
      </section>

      {/* Trending */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>{homeSections.trending.title}</h2>
          <button className={styles.showAll} onClick={handlePlayTrending}>Play all</button>
        </div>
        {isLoading ? (
          <SkeletonCardRow count={6} />
        ) : (
          <div className={styles.cardScroll}>
            {trending.map((track) => (
              <AlbumCard
                key={track.id}
                item={track}
                onClick={() => {
                  setQueue(trending, trending.indexOf(track));
                  setIsPlaying(true);
                }}
              />
            ))}
          </div>
        )}
      </section>

      {/* New Releases */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>{homeSections.newReleases.title}</h2>
          <button className={styles.showAll}>Show all</button>
        </div>
        {isLoading ? (
          <SkeletonCardRow count={6} />
        ) : (
          <div className={styles.cardScroll}>
            {newReleases.map((album) => (
              <AlbumCard key={album.id} item={album} />
            ))}
          </div>
        )}
      </section>

      {/* Featured Playlists */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>{homeSections.featuredPlaylists.title}</h2>
          <button className={styles.showAll}>Show all</button>
        </div>
        <div className={styles.cardScroll}>
          {homeSections.featuredPlaylists.items.map((item) => (
            <AlbumCard key={item.id} item={{ ...item, title: item.name, type: 'playlist' }} />
          ))}
        </div>
      </section>
    </div>
  );
}
