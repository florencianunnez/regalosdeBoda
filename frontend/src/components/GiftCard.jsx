import React from 'react';

export default function GiftCard({ gift, onSelect, isSelected }) {
  return (
    <div className={`gift-card ${isSelected ? 'selected' : ''}`}>
      <div className="gift-image-placeholder">
        <span className="gift-emoji">🎁</span>
      </div>
      <div className="gift-content">
        <h3>{gift.title}</h3>
        <p>{gift.description}</p>
        <button
          className="btn btn-select"
          onClick={() => onSelect(gift)}
          disabled={isSelected}
        >
          {isSelected ? '✓ Seleccionado' : 'Elegir'}
        </button>
      </div>
    </div>
  );
}
