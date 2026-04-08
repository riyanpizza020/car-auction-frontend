import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { getUserWins } from '../services/api';
import { formatPrice } from '../services/formatPrice';

function PopupWinHistory({ onClose }) {
  const { user } = useContext(AuthContext);
  const [wins, setWins] = useState([]);

  useEffect(() => {
    getUserWins(user.id).then(res => setWins(res.data || [])).catch(() => {});
  }, [user.id]);

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup" onClick={e => e.stopPropagation()}>
        <button className="popup-close" onClick={onClose}>✕</button>
        <h2>My Wins ({wins.length})</h2>

        {wins.length === 0 ? (
          <p className="empty-msg">No wins yet. Keep bidding!</p>
        ) : (
          <div className="manage-list">
            {wins.map(a => (
              <div key={a.id} className="manage-item">
                <div>
                  <strong>
                    {a.carDeleted
                      ? 'Car Removed'
                      : `${a.carMake} ${a.carModel} ${a.carYear}`}
                  </strong>
                  <p>Won at {formatPrice(a.highestBid)}</p>
                </div>
                <span className="badge badge-winner">Won</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default PopupWinHistory;
