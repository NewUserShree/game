import React, { useState } from 'react';
import { useAppSelector } from '../../app/hooks';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/common/EmptyState';

const STORAGE_KEY = 'goalpulse:admin:featuredArticles';

function loadFeatured() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

/**
 * News content itself comes from an external source (see NewsPage) — this
 * screen manages which articles are pinned as "Featured" on the site,
 * persisted locally since there's no CMS backend in this build.
 */
function AdminNews() {
  const { articles } = useAppSelector((s) => s.news);
  const [featured, setFeatured] = useState(loadFeatured);
  const [filter, setFilter] = useState('');

  const toggle = (article) => {
    const key = article.url || article.title;
    const exists = featured.some((f) => (f.url || f.title) === key);
    const next = exists
      ? featured.filter((f) => (f.url || f.title) !== key)
      : [...featured, article];
    setFeatured(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const visible = articles.filter((a) => (a.title || '').toLowerCase().includes(filter.toLowerCase()));

  return (
    <div className="gp-animate-in">
      <h1 style={{ fontFamily: 'var(--gp-font-display)', fontSize: 26, marginBottom: 20 }}>News</h1>

      <Input placeholder="Filter articles…" value={filter} onChange={(e) => setFilter(e.target.value)} style={{ marginBottom: 16 }} />

      {visible.length === 0 && <EmptyState title="No articles loaded" subtitle="Visit the News page first, or configure a news API key." />}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {visible.map((a, i) => {
          const isFeatured = featured.some((f) => (f.url || f.title) === (a.url || a.title));
          return (
            <div key={i} className="gp-surface" style={{ padding: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 14 }}>{a.title}</span>
              <Button size="sm" variant={isFeatured ? 'primary' : 'outline'} onClick={() => toggle(a)}>
                {isFeatured ? 'Featured ✓' : 'Feature'}
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default AdminNews;
