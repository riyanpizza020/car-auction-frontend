import React, { useState, useEffect } from 'react';
import { getAllUsers } from '../services/api';

function PopupViewUsers({ onClose }) {
  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState('ALL');

  useEffect(() => {
    getAllUsers().then(res => setUsers(res.data)).catch(() => {});
  }, []);

  const filtered = filter === 'ALL' ? users : users.filter(u => u.role === filter);

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup popup-wide" onClick={e => e.stopPropagation()}>
        <button className="popup-close" onClick={onClose}>✕</button>
        <h2>Users ({users.length})</h2>

        <div className="filter-tabs">
          {['ALL', 'USER', 'ADMIN'].map(f => (
            <button key={f} className={`tab ${filter === f ? 'tab-active' : ''}`}
              onClick={() => setFilter(f)}>{f} ({f === 'ALL' ? users.length : users.filter(u => u.role === f).length})</button>
          ))}
        </div>

        <div className="manage-list">
          {filtered.map(u => (
            <div key={u.id} className="manage-item">
              <div>
                <strong>{u.name}</strong>
                <p>{u.email} | {u.phone}</p>
              </div>
              <span className={`badge ${u.role === 'ADMIN' ? 'badge-admin' : 'badge-user'}`}>{u.role}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PopupViewUsers;