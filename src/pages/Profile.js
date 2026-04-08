import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

function Profile() {
  const { user, isLoggedIn } = useContext(AuthContext);
  const navigate = useNavigate();

  if (!isLoggedIn()) {
    navigate('/login');
    return null;
  }

  return (
    <div className="profile-page">
      <div className="profile-card">
        <div className="profile-avatar">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <h2>{user.name}</h2>
        <p className="profile-email">{user.email}</p>
        <span className={`badge ${user.role === 'ADMIN' ? 'badge-admin' : 'badge-user'}`}>
          {user.role}
        </span>
      </div>
    </div>
  );
}

export default Profile;