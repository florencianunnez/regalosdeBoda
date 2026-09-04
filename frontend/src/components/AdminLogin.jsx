import React, { useState } from 'react';
import { admin } from '../utils/api';

export default function AdminLogin({ onLoginSuccess, onError }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await admin.login(username, password);
      localStorage.setItem('adminToken', response.data.adminToken);
      onLoginSuccess(response.data);
    } catch (error) {
      onError(error.response?.data?.error || 'Error en el login de admin');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box admin-login">
        <h2>Panel de Administrador</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Usuario"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="input-field"
            disabled={loading}
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input-field"
            disabled={loading}
          />
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Validando...' : 'Acceder'}
          </button>
        </form>
      </div>
    </div>
  );
}
