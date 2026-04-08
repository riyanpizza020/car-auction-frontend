import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { placeBid, getBidHistory, getAuctionById, deleteAuction } from '../services/api';
import { formatPrice } from '../services/formatPrice';

function PopupAuctionDetail({ auction, onClose, onBidPlaced }) {
  const { user, isUser, isAdmin, isLoggedIn } = useContext(AuthContext);
  const [bids, setBids] = useState([]);
  const [bidAmount, setBidAmount] = useState('');
  const [timeLeft, setTimeLeft] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [currentAuction, setCurrentAuction] = useState(auction);

  useEffect(() => {
    getBidHistory(auction.id).then(res => setBids(res.data)).catch(() => {});
  }, [auction.id]);

  // Timer: countdown using backend's endTime
  useEffect(() => {
    if (auction.status !== 'LIVE') return;

    const updateTimer = () => {
        const end = new Date(auction.endTime);  // timezone comes FROM backend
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

  // Poll backend every 5 seconds for fresh auction data (bids, status changes)
  useEffect(() => {
    if (currentAuction.status !== 'LIVE') return;

    const interval = setInterval(() => {
      getAuctionById(auction.id)
        .then(res => setCurrentAuction(res.data))
        .catch(() => {});
      getBidHistory(auction.id).then(res => setBids(res.data)).catch(() => {});
    }, 5000);

    return () => clearInterval(interval);
  }, [auction.id, currentAuction.status]);

  const handleBid = async () => {
    setError('');
    setMessage('');
    const amount = parseFloat(bidAmount);
    if (!amount || amount <= 0) { setError('Enter a valid amount'); return; }

    try {
      await placeBid(auction.id, amount);
      setMessage(`Bid of ${formatPrice(amount)} placed!`);
      setBidAmount('');
      // Re-fetch from backend immediately
      const res = await getAuctionById(auction.id);
      setCurrentAuction(res.data);
      getBidHistory(auction.id).then(r => setBids(r.data));
      if (onBidPlaced) onBidPlaced();
    } catch (err) {
      setError(err.response?.data || 'Bid failed');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this auction?')) return;
    try {
      await deleteAuction(auction.id);
      onClose();
      if (onBidPlaced) onBidPlaced();
    } catch (err) {
      setError(err.response?.data || 'Delete failed');
    }
  };

  const quickBids = [1000, 2000, 5000];

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup" onClick={e => e.stopPropagation()}>
        <button className="popup-close" onClick={onClose}>✕</button>

        <div className="popup-header">
          <h2>
            {currentAuction.carDeleted
              ? 'Car Removed'
              : `${currentAuction.carMake} ${currentAuction.carModel} ${currentAuction.carYear}`}
          </h2>
          <span className={`badge badge-${currentAuction.status.toLowerCase()}`}>
            {currentAuction.status}
          </span>
        </div>

        {!currentAuction.carDeleted && (
          <p className="popup-car-details">
            {currentAuction.carColor} | {currentAuction.carFuelType} | {currentAuction.carMileage?.toLocaleString()} km
          </p>
        )}

        {/* Timer — counts down from backend's endTime */}
        {currentAuction.status === 'LIVE' && (
          <div className="timer-display">{timeLeft}</div>
        )}

        <div className="bid-info">
          <div className="bid-info-item">
            <span className="bid-label">Starting Price</span>
            <span className="bid-value">{formatPrice(currentAuction.startingPrice)}</span>
          </div>
          <div className="bid-info-item">
            <span className="bid-label">Current Highest</span>
            <span className="bid-value highlight">{formatPrice(currentAuction.highestBid)}</span>
          </div>
          <div className="bid-info-item">
            <span className="bid-label">Duration</span>
            <span className="bid-value">{currentAuction.durationMinutes} min</span>
          </div>
          <div className="bid-info-item">
            <span className="bid-label">Total Bids</span>
            <span className="bid-value">{bids.length}</span>
          </div>
        </div>

        {/* Second highest bid info */}
        {currentAuction.secondHighestBid > 0 && (
          <div style={{
            background: '#fff3e0', padding: '10px 14px', borderRadius: '8px',
            fontSize: '0.9rem', color: '#e65100', fontWeight: 500, marginBottom: '1rem',
            textAlign: 'center'
          }}>
            2nd Highest Bid: {formatPrice(currentAuction.secondHighestBid)}
            {currentAuction.secondHighestBidderName && ` by ${currentAuction.secondHighestBidderName}`}
          </div>
        )}

        {/* Winner display — CLOSED auctions */}
        {currentAuction.status === 'CLOSED' && currentAuction.highestBidderName && (
          <div className="success-msg" style={{ textAlign: 'center', fontSize: '1rem', fontWeight: 600 }}>
            Winner: {currentAuction.highestBidderName}  |  Won at: {formatPrice(currentAuction.highestBid)}
          </div>
        )}

        {/* Bid Form — USER only + LIVE only */}
        {isLoggedIn() && isUser() && currentAuction.status === 'LIVE' && (
          <div className="bid-form">
            <p className="bid-hint">Must be higher than {formatPrice(currentAuction.highestBid)}</p>
            <div className="quick-bids">
              {quickBids.map(q => (
                <button key={q} className="btn btn-outline btn-small"
                  onClick={() => setBidAmount(String(currentAuction.highestBid + q))}>
                  +{formatPrice(q)}
                </button>
              ))}
            </div>
            <div className="bid-input-row">
              <input
                type="number"
                placeholder="Enter bid amount"
                value={bidAmount}
                onChange={e => setBidAmount(e.target.value)}
              />
              <button className="btn btn-primary" onClick={handleBid}>Place Bid</button>
            </div>
          </div>
        )}

        {/* Not logged in message */}
        {!isLoggedIn() && currentAuction.status === 'LIVE' && (
          <p className="login-prompt">Login to place a bid</p>
        )}

        {/* Admin delete button */}
        {isLoggedIn() && isAdmin() && (
          <button className="btn btn-danger btn-full" onClick={handleDelete}>
            Delete Auction
          </button>
        )}

        {message && <div className="success-msg">{message}</div>}
        {error && <div className="error-msg">{error}</div>}

        {/* Bid History */}
        {bids.length > 0 && (
          <div className="bid-history">
            <h3>Bid History</h3>
            {bids.map((bid, i) => (
              <div key={bid.id} className={`bid-row ${i === 0 ? 'bid-highest' : ''}`}>
                <span>{bid.userName}</span>
                <span>{formatPrice(bid.amount)}</span>
                <span>{new Date(bid.timestamp).toLocaleTimeString()}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default PopupAuctionDetail;
