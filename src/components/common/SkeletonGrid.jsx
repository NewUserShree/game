import React from 'react';
import SkeletonCard from './SkeletonCard';

function SkeletonGrid({ count = 6 }) {
  return (
    <div className="gp-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

export default SkeletonGrid;
