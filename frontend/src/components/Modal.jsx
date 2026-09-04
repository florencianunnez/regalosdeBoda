import React from 'react';

export default function Modal({ gift, onConfirm, onCancel, isLoading }) {
  if (!gift) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Confirmar selección</h2>
        <div className="modal-gift-info">
          <div className="modal-gift-emoji">🎁</div>
          <h3>{gift.title}</h3>
          <p>{gift.description}</p>
        </div>
        <p className="modal-message">¿Estás seguro de que deseas elegir este regalo?</p>
        <div className="modal-actions">
          <button
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={isLoading}
          >
            Cancelar
          </button>
          <button
            className="btn btn-primary"
            onClick={onConfirm}
            disabled={isLoading}
          >
            {isLoading ? 'Procesando...' : 'Confirmar'}
          </button>
        </div>
      </div>
    </div>
  );
}
