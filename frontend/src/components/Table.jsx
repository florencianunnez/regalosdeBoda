import React from 'react';

export default function Table({ assignments }) {
  if (assignments.length === 0) {
    return (
      <div className="table-container">
        <p className="empty-message">No hay regalos asignados aún</p>
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="assignments-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Código del Invitado</th>
            <th>Regalo Elegido</th>
            <th>Fecha de Selección</th>
          </tr>
        </thead>
        <tbody>
          {assignments.map((assignment, index) => (
            <tr key={assignment.id}>
              <td>{index + 1}</td>
              <td className="code-cell">{assignment.guestCode}</td>
              <td>{assignment.giftTitle}</td>
              <td className="date-cell">
                {new Date(assignment.choosedAt).toLocaleDateString('es-ES')}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
