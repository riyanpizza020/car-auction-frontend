import React from 'react';

function SkeletonCard() {
  return (
    <div className="auction-card skeleton">
      <div className="skeleton-image"></div>
      <div className="card-body">
        <div className="skeleton-line skeleton-title"></div>
        <div className="skeleton-line skeleton-text"></div>
        <div className="skeleton-line skeleton-text-short"></div>
        <div className="skeleton-line skeleton-price"></div>
      </div>
    </div>
  );
}

export default SkeletonCard;
