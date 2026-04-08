import React, { useState, useEffect } from 'react';
import { formatPrice } from '../services/formatPrice';

function AuctionCard({ auction, onClick }) {
  const [timeLeft, setTimeLeft] = useState('');

  // Timer: countdown using backend's endTime
  useEffect(() => {
    if (auction.status !== 'LIVE') return;

    const updateTimer = () => {
      const end = new Date(auction.endTime);
      const now = new Date();
      const diff = end - now;

      if (diff <= 0) {
        setTimeLeft('ENDED');
        return;
      }

      const mins = Math.floor(diff / 60000);
      const secs = Math.floor((diff % 60000) / 1000);
      setTimeLeft(`${mins}:${secs.toString().padStart(2, '0')}`);
    };

    updateTimer();
    const timer = setInterval(updateTimer, 1000);

    return () => clearInterval(timer);
  }, [auction.endTime, auction.status]);

  const getStatusBadge = () => {
    switch (auction.status) {
      case 'UPCOMING': return <span className="badge badge-upcoming">Upcoming</span>;
      case 'LIVE': return <span className="badge badge-live">Live</span>;
      case 'CLOSED': return <span className="badge badge-closed">Closed</span>;
      default: return null;
    }
  };

  const getTimeDisplay = () => {
    if (auction.status === 'UPCOMING') {
      const start = new Date(auction.startTime);
      return `Starts: ${start.toLocaleString()}`;
    }
    if (auction.status === 'LIVE') {
      return timeLeft;
    }
    return '';
  };

  return (
    <div className="auction-card" onClick={() => onClick(auction)}>
      <div className="card-image">
        {auction.carImageUrl && !auction.carDeleted ? (
          <img src={auction.carImageUrl} alt={auction.carMake} />
        ) : (
          <div className="card-image-placeholder">
            {auction.carDeleted ? 'Car Removed' : 'No Image'}
          </div>
        )}
      </div>
      <div className="card-body">
        <div className="card-header">
          <h3>
            {auction.carDeleted
              ? 'Car Removed'
              : `${auction.carMake} ${auction.carModel} ${auction.carYear}`}
          </h3>
          {getStatusBadge()}
        </div>
        {!auction.carDeleted && (
          <p className="card-details">
            {auction.carColor} | {auction.carFuelType} | {auction.carMileage?.toLocaleString()} km | {auction.durationMinutes} min
          </p>
        )}
        <div className="card-price">
          {auction.status === 'CLOSED' ? (
            <span>Won at: {formatPrice(auction.highestBid)}</span>
          ) : (
            <span>{formatPrice(auction.highestBid)}</span>
          )}
        </div>

        {/* Second highest bid */}
        {auction.secondHighestBid > 0 && (
          <p className="card-details" style={{ color: '#f57c00', fontWeight: 500 }}>
            2nd Bid: {formatPrice(auction.secondHighestBid)}
            {auction.secondHighestBidderName && ` by ${auction.secondHighestBidderName}`}
          </p>
        )}

        <div className="card-footer">
          <span className="card-time">{getTimeDisplay()}</span>
          {auction.status === 'CLOSED' && auction.highestBidderName && (
            <span className="card-winner">Winner: {auction.highestBidderName}</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default AuctionCard;
