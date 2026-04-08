import React, { useState, useEffect } from 'react';
import { getAdminAuctions, deleteAuction } from '../services/api';
import { formatPrice } from '../services/formatPrice';

function PopupManageAuctions({ onClose }) {
  const [auctions, setAuctions] = useState([]);

  const fetchAuctions = async () => {
    try {
      const res = await getAdminAuctions();
      setAuctions(res.data);
    } catch {}
  };

  useEffect(() => { fetchAuctions(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this auction?')) return;
    try {
      await deleteAuction(id);
      fetchAuctions();
    } catch (err) {
      alert(err.response?.data || 'Delete failed');
    }
  };

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup popup-wide" onClick={e => e.stopPropagation()}>
        <button className="popup-close" onClick={onClose}>✕</button>
        <h2>Manage Auctions ({auctions.length})</h2>

        {auctions.length === 0 ? (
          <p className="empty-msg">No auctions created yet</p>
        ) : (
          <div className="manage-list">
            {auctions.map(a => (
              <div key={a.id} className="manage-item">
                <div>
                  <strong>
                    {a.carDeleted
                      ? 'Car Removed'
                      : `${a.carMake} ${a.carModel} ${a.carYear}`}
                  </strong>
                  <p>
                    <span className={`badge badge-${a.status.toLowerCase()}`}>{a.status}</span>
                    {' '}{formatPrice(a.highestBid)}
                  </p>
                </div>
                <button className="btn btn-danger btn-small" onClick={() => handleDelete(a.id)}>Delete</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default PopupManageAuctions;