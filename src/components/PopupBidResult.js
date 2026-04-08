import React from 'react';

function PopupBidResult({ success, message, onClose }) {
  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup popup-small" onClick={e => e.stopPropagation()}>
        <button className="popup-close" onClick={onClose}>✕</button>
        <div className="bid-result">
          <span className={success ? 'result-icon-success' : 'result-icon-error'}>
            {success ? '✓' : '✕'}
          </span>
          <h2>{success ? 'Bid Placed!' : 'Bid Failed'}</h2>
          <p>{message}</p>
          <button className="btn btn-primary" onClick={onClose}>OK</button>
        </div>
      </div>
    </div>
  );
}

export default PopupBidResult;