import React, { useState } from 'react';
import { addCar } from '../services/api';

function PopupAddCar({ onClose }) {
  const [form, setForm] = useState({
    make: '', model: '', year: '', description: '', imageUrl: '',
    registrationNumber: '', color: '', fuelType: 'Petrol', mileage: ''
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      await addCar({ ...form, year: parseInt(form.year), mileage: parseFloat(form.mileage) });
      setMessage('Car added!');
      setForm({ make: '', model: '', year: '', description: '', imageUrl: '',
        registrationNumber: '', color: '', fuelType: 'Petrol', mileage: '' });
    } catch (err) {
      setError(err.response?.data || 'Failed to add car');
    }
  };

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup" onClick={e => e.stopPropagation()}>
        <button className="popup-close" onClick={onClose}>✕</button>
        <h2>Add New Car</h2>

        {message && <div className="success-msg">{message}</div>}
        {error && <div className="error-msg">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Make</label>
              <input value={form.make} onChange={e => setForm({...form, make: e.target.value})} required />
            </div>
            <div className="form-group">
              <label>Model</label>
              <input value={form.model} onChange={e => setForm({...form, model: e.target.value})} required />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Year</label>
              <input type="number" value={form.year} onChange={e => setForm({...form, year: e.target.value})} required />
            </div>
            <div className="form-group">
              <label>Registration</label>
              <input value={form.registrationNumber} onChange={e => setForm({...form, registrationNumber: e.target.value})} required />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Color</label>
              <input value={form.color} onChange={e => setForm({...form, color: e.target.value})} required />
            </div>
            <div className="form-group">
              <label>Fuel Type</label>
              <select value={form.fuelType} onChange={e => setForm({...form, fuelType: e.target.value})}>
                <option>Petrol</option>
                <option>Diesel</option>
                <option>Electric</option>
                <option>Hybrid</option>
                <option>CNG</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Mileage (km)</label>
            <input type="number" value={form.mileage} onChange={e => setForm({...form, mileage: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Image URL</label>
            <input value={form.imageUrl} onChange={e => setForm({...form, imageUrl: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} rows="2" />
          </div>
          <button type="submit" className="btn btn-primary btn-full">Add Car</button>
        </form>
      </div>
    </div>
  );
}

export default PopupAddCar;