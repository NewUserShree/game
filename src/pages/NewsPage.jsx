import React, { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { fetchFootballNews, fetchTrendingNews } from '../features/news/newsSlice';
import NewsCard from '../components/cards/NewsCard';
import SkeletonGrid from '../components/common/SkeletonGrid';
import ErrorState from '../components/common/ErrorState';
import EmptyState from '../components/common/EmptyState';

function NewsPage() {
  const dispatch = useAppDispatch();
  const { articles, trending, status, error } = useAppSelector((s) => s.news);

  useEffect(() => {
    dispatch(fetchFootballNews());
    dispatch(fetchTrendingNews());
  }, [dispatch]);

  return (
    <div className="gp-animate-in">
      <h1 style={{ fontFamily: 'var(--gp-font-display)', fontSize: 28, marginBottom: 20 }}>News & Highlights</h1>

      {!import.meta.env.VITE_NEWS_API_KEY && (
        <EmptyState
          title="News source not configured"
          subtitle="Set VITE_NEWS_API_KEY in your .env to pull live football news (e.g. from GNews)."
        />
      )}

      {import.meta.env.VITE_NEWS_API_KEY && (
        <>
          {status === 'loading' && <SkeletonGrid count={6} />}
          {status === 'failed' && <ErrorState message={error} onRetry={() => dispatch(fetchFootballNews())} />}
          {status === 'succeeded' && articles.length === 0 && trending.length === 0 && (
            <EmptyState title="No news right now" />
          )}

          {trending.length > 0 && (
            <section style={{ marginBottom: 28 }}>
              <h2 style={{ fontSize: 16, marginBottom: 12 }}>Trending</h2>
              <div className="gp-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))' }}>
                {trending.map((a, i) => (
                  <NewsCard key={i} article={a} />
                ))}
              </div>
            </section>
          )}

          {articles.length > 0 && (
            <section>
              <h2 style={{ fontSize: 16, marginBottom: 12 }}>Latest</h2>
              <div className="gp-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))' }}>
                {articles.map((a, i) => (
                  <NewsCard key={i} article={a} />
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}

export default NewsPage;
