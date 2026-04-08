import React, { useState, useEffect } from 'react';
import { getAdminCars, deleteCar } from '../services/api';

function PopupManageCars({ onClose }) {
  const [cars, setCars] = useState([]);

  const fetchCars = () => {
    getAdminCars().then(res => setCars(res.data)).catch(() => {});
  };

  useEffect(() => { fetchCars(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this car?')) return;
    try {
      await deleteCar(id);
      fetchCars();
    } catch (err) {
      alert(err.response?.data || 'Delete failed');
    }
  };

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup popup-wide" onClick={e => e.stopPropagation()}>
        <button className="popup-close" onClick={onClose}>✕</button>
        <h2>Manage Cars ({cars.length})</h2>

        {cars.length === 0 ? (
          <p className="empty-msg">No cars added yet</p>
        ) : (
          <div className="manage-list">
            {cars.map(car => (
              <div key={car.id} className="manage-item">
                <div>
                  <strong>{car.make} {car.model} {car.year}</strong>
                  <p>{car.color} | {car.fuelType} | {car.registrationNumber}</p>
                </div>
                <button className="btn btn-danger btn-small" onClick={() => handleDelete(car.id)}>Delete</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default PopupManageCars;