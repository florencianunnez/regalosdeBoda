import React from 'react';
import Table from './Table';

export default function AdminPanel({ assignments, onLogout }) {
  return (
    <div className="admin-panel">
      <div className="admin-header">
        <h2>Panel de Administrador</h2>
        <button className="btn btn-secondary" onClick={onLogout}>
          Cerrar Sesión
        </button>
      </div>

      <div className="admin-stats">
        <div className="stat-card">
          <span className="stat-label">Regalos Asignados:</span>
          <span className="stat-value">{assignments.length}</span>
        </div>
      </div>

      <Table assignments={assignments} />
    </div>
  );
}
