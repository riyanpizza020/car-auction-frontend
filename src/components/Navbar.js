import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import PopupAddCar from './PopupAddCar';
import PopupCreateAuction from './PopupCreateAuction';
import PopupManageCars from './PopupManageCars';
import PopupManageAuctions from './PopupManageAuctions';
import PopupViewUsers from './PopupViewUsers';
import PopupWinHistory from './PopupWinHistory';
import PopupBidHistory from './PopupBidHistory';

function Navbar() {
  const { user, isLoggedIn, isAdmin, logoutUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const [dropdown, setDropdown] = useState(false);
  const [popup, setPopup] = useState(null);

  const handleLogout = () => {
    logoutUser();
    setDropdown(false);
    navigate('/login');
  };

  const openPopup = (name) => {
    setPopup(name);
    setDropdown(false);
  };

  return (
    <>
      <nav className="navbar">
        <a href="/" className="nav-logo">CarAuction</a>
        <div className="nav-links">
          <Link to="/">Auctions</Link>
          {!isLoggedIn() ? (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          ) : (
            <div className="nav-profile">
              <button className="profile-btn" onClick={() => setDropdown(!dropdown)}>
                {user.name.split(' ')[0]} ▼
              </button>
              {dropdown && (
                <div className="dropdown-menu">
                  <Link to="/profile" onClick={() => setDropdown(false)}>My Profile</Link>
                  {isAdmin() ? (
                    <>
                      <div className="dropdown-divider"></div>
                      <button onClick={() => openPopup('addCar')}>Add Car</button>
                      <button onClick={() => openPopup('createAuction')}>Create Auction</button>
                      <button onClick={() => openPopup('manageCars')}>Manage Cars</button>
                      <button onClick={() => openPopup('manageAuctions')}>Manage Auctions</button>
                      <button onClick={() => openPopup('viewUsers')}>View Users</button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => openPopup('winHistory')}>My Wins</button>
                      <button onClick={() => openPopup('bidHistory')}>My Bids</button>
                    </>
                  )}
                  <div className="dropdown-divider"></div>
                  <button onClick={handleLogout} className="logout-btn">Logout</button>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>

      {/* Popups */}
      {popup === 'addCar' && <PopupAddCar onClose={() => setPopup(null)} />}
      {popup === 'createAuction' && <PopupCreateAuction onClose={() => setPopup(null)} />}
      {popup === 'manageCars' && <PopupManageCars onClose={() => setPopup(null)} />}
      {popup === 'manageAuctions' && <PopupManageAuctions onClose={() => setPopup(null)} />}
      {popup === 'viewUsers' && <PopupViewUsers onClose={() => setPopup(null)} />}
      {popup === 'winHistory' && <PopupWinHistory onClose={() => setPopup(null)} />}
      {popup === 'bidHistory' && <PopupBidHistory onClose={() => setPopup(null)} />}
    </>
  );
}

export default Navbar;