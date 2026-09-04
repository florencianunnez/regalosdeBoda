import React from 'react';
import GiftCard from './GiftCard';

export default function GiftGallery({ gifts, onSelectGift, selectedGiftId }) {
  if (gifts.length === 0) {
    return (
      <div className="gallery-container">
        <div className="empty-state">
          <p>😕 No hay regalos disponibles en este momento</p>
        </div>
      </div>
    );
  }

  return (
    <div className="gallery-container">
      <h2>Elige tu Regalo</h2>
      <div className="gifts-grid">
        {gifts.map((gift) => (
          <GiftCard
            key={gift.id}
            gift={gift}
            onSelect={onSelectGift}
            isSelected={selectedGiftId === gift.id}
          />
        ))}
      </div>
    </div>
  );
}
