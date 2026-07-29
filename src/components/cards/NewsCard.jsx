import React from 'react';

function NewsCard({ article }) {
  const title = article.title || article.headline;
  const image = article.image || article.urlToImage;
  const source = article.source?.name || article.source;
  const url = article.url || article.link;

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="gp-surface gp-animate-in"
      style={{ display: 'block', overflow: 'hidden' }}
    >
      {image && (
        <img
          src={image}
          alt=""
          loading="lazy"
          style={{ width: '100%', height: 150, objectFit: 'cover' }}
        />
      )}
      <div style={{ padding: 14 }}>
        <div style={{ fontSize: 12, color: 'var(--gp-primary)', fontWeight: 700, marginBottom: 6 }}>
          {source}
        </div>
        <div style={{ fontWeight: 600, fontSize: 14, lineHeight: 1.4 }}>{title}</div>
      </div>
    </a>
  );
}

export default React.memo(NewsCard);
