import React, { useState } from 'react';
import { guestApi } from '../utils/api';

export default function LoginForm({ onLoginSuccess, onError }) {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await guestApi.login(code);
      localStorage.setItem('guestToken', response.data.token);
      localStorage.setItem('guestCode', response.data.code);
      onLoginSuccess(response.data);
    } catch (error) {
      onError(error.response?.data?.error || 'Error en el login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Ingresa tu código de invitación</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Ej: PandaDyL"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="input-field"
            disabled={loading}
            autoFocus
          />
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Cargando...' : 'Continuar'}
          </button>
        </form>
        <p className="login-hint">
          Encuentra tu código en tu invitación (es un animal tierno + "DyL")
        </p>
      </div>
    </div>
  );
}
