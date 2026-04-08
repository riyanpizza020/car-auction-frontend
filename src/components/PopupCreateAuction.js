import React, { useState, useEffect } from 'react';
import { getAllCars, createAuction } from '../services/api';

function PopupCreateAuction({ onClose }) {
  const [cars, setCars] = useState([]);
  const [carId, setCarId] = useState('');
  const [startingPrice, setStartingPrice] = useState('');
  const [scheduleType, setScheduleType] = useState('now');
  const [startTime, setStartTime] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    getAllCars().then(res => setCars(res.data)).catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    const data = {
      carId,
      startingPrice: parseFloat(startingPrice)
    };
    if (scheduleType === 'later' && startTime) {
      data.startTime = startTime;
    }

    try {
      const res = await createAuction(data);
      setMessage(`Auction created! Duration: ${res.data.durationMinutes} min | Ends: ${new Date(res.data.endTime).toLocaleTimeString()}`);
    } catch (err) {
      setError(err.response?.data || 'Failed to create auction');
    }
  };

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup" onClick={e => e.stopPropagation()}>
        <button className="popup-close" onClick={onClose}>✕</button>
        <h2>Create Auction</h2>

        {message && <div className="success-msg">{message}</div>}
        {error && <div className="error-msg">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Select Car</label>
            <select value={carId} onChange={e => setCarId(e.target.value)} required>
              <option value="">-- Select a car --</option>
              {cars.map(car => (
                <option key={car.id} value={car.id}>
                  {car.make} {car.model} {car.year} ({car.registrationNumber})
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Starting Price (₹)</label>
            <input type="number" value={startingPrice} onChange={e => setStartingPrice(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>When to start?</label>
            <div className="radio-group">
              <label>
                <input type="radio" value="now" checked={scheduleType === 'now'}
                  onChange={() => setScheduleType('now')} /> Start now (LIVE)
              </label>
              <label>
                <input type="radio" value="later" checked={scheduleType === 'later'}
                  onChange={() => setScheduleType('later')} /> Schedule (UPCOMING)
              </label>
            </div>
          </div>
          {scheduleType === 'later' && (
            <div className="form-group">
              <label>Start Date & Time</label>
              <input type="datetime-local" value={startTime} onChange={e => setStartTime(e.target.value)} required />
            </div>
            
          )}
          <button type="submit" className="btn btn-primary btn-full">Create Auction</button>
        </form>
      </div>
    </div>
  );
}

export default PopupCreateAuction;