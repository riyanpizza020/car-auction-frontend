import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { getUserBids } from '../services/api';
import { formatPrice } from '../services/formatPrice';

function PopupBidHistory({ onClose }) {
  const { user } = useContext(AuthContext);
  const [auctionBids, setAuctionBids] = useState([]);
  const [expandedAuction, setExpandedAuction] = useState(null);

  useEffect(() => {
    getUserBids(user.id).then(res => setAuctionBids(res.data || [])).catch(() => {});
  }, [user.id]);

  const totalBids = auctionBids.reduce((sum, a) => sum + a.totalBids, 0);

  const toggleAuction = (auctionId) => {
    setExpandedAuction(expandedAuction === auctionId ? null : auctionId);
  };

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup popup-wide" onClick={e => e.stopPropagation()}>
        <button className="popup-close" onClick={onClose}>✕</button>
        <h2>My Bids ({totalBids})</h2>

        {auctionBids.length === 0 ? (
          <p className="empty-msg">No bids yet. Browse live auctions!</p>
        ) : (
          <div className="manage-list">
            {auctionBids.map(auction => (
              <div key={auction.auctionId} className="bid-auction-group">
                <div
                  className="bid-auction-header"
                  onClick={() => toggleAuction(auction.auctionId)}
                >
                  <div className="bid-auction-info">
                    <strong>
                      {auction.carDeleted || !auction.carMake
                        ? 'Auction Removed'
                        : `${auction.carMake} ${auction.carModel} ${auction.carYear}`}
                    </strong>
                    <p>
                      {auction.auctionStatus && (
                        <span className={`badge badge-${auction.auctionStatus.toLowerCase()}`}>
                          {auction.auctionStatus}
                        </span>
                      )}
                      {' '}{auction.totalBids} bid{auction.totalBids > 1 ? 's' : ''}
                      {auction.wonByUser && <span className="badge badge-winner"> Won</span>}
                    </p>
                  </div>
                  <span className="expand-arrow">
                    {expandedAuction === auction.auctionId ? '▲' : '▼'}
                  </span>
                </div>

                {expandedAuction === auction.auctionId && (
                  <div className="bid-auction-details">
                    <div className="bid-auction-summary">
                      <span>Winning bid: {formatPrice(auction.highestBid)}</span>
                      {auction.winnerName && <span>Winner: {auction.winnerName}</span>}
                    </div>
                    {auction.bids.map(bid => (
                      <div key={bid.id} className="bid-row">
                        <span>{formatPrice(bid.amount)}</span>
                        <span>{new Date(bid.timestamp).toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default PopupBidHistory;
