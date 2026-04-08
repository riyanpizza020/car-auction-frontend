import React, { useState, useEffect } from 'react';
import { getAllAuctions } from '../services/api';
import AuctionCard from '../components/AuctionCard';
import SkeletonCard from '../components/SkeletonCard';
import PopupAuctionDetail from '../components/PopupAuctionDetail';

function Home() {
  const [auctions, setAuctions] = useState([]);
  const [selectedAuction, setSelectedAuction] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchAuctions = () => {
    getAllAuctions()
      .then(res => {
        setAuctions(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchAuctions();
    // Refresh every 10 seconds to catch status changes
    const interval = setInterval(fetchAuctions, 10000);
    return () => clearInterval(interval);
  }, []);

  const upcoming = auctions.filter(a => a.status === 'UPCOMING');
  const live = auctions.filter(a => a.status === 'LIVE');
  const closed = auctions.filter(a => a.status === 'CLOSED');

  if (loading) {
    return (
      <div className="home">
        <section className="auction-section">
          <h2 className="section-title">
            <span className="dot dot-live"></span> Live Now
          </h2>
          <div className="auction-grid">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        </section>
        <section className="auction-section">
          <h2 className="section-title">
            <span className="dot dot-upcoming"></span> Upcoming
          </h2>
          <div className="auction-grid">
            <SkeletonCard />
            <SkeletonCard />
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="home">
      {/* LIVE */}
      {live.length > 0 && (
        <section className="auction-section">
          <h2 className="section-title">
            <span className="dot dot-live"></span> Live Now
          </h2>
          <div className="auction-grid">
            {live.map(a => (
              <AuctionCard key={a.id} auction={a} onClick={setSelectedAuction} />
            ))}
          </div>
        </section>
      )}

      {/* UPCOMING */}
      {upcoming.length > 0 && (
        <section className="auction-section">
          <h2 className="section-title">
            <span className="dot dot-upcoming"></span> Upcoming
          </h2>
          <div className="auction-grid">
            {upcoming.map(a => (
              <AuctionCard key={a.id} auction={a} onClick={setSelectedAuction} />
            ))}
          </div>
        </section>
      )}

      {/* CLOSED */}
      {closed.length > 0 && (
        <section className="auction-section">
          <h2 className="section-title">
            <span className="dot dot-closed"></span> Recently Closed
          </h2>
          <div className="auction-grid">
            {closed.map(a => (
              <AuctionCard key={a.id} auction={a} onClick={setSelectedAuction} />
            ))}
          </div>
        </section>
      )}

      {auctions.length === 0 && (
        <div className="empty-state">
          <h2>No auctions yet</h2>
          <p>Check back soon!</p>
        </div>
      )}

      {/* Auction Detail Popup */}
      {selectedAuction && (
        <PopupAuctionDetail
          auction={selectedAuction}
          onClose={() => setSelectedAuction(null)}
          onBidPlaced={fetchAuctions}
        />
      )}
    </div>
  );
}

export default Home;