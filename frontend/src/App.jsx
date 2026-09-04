import React, { useState, useEffect } from 'react';
import Banner from './components/Banner';
import LoginForm from './components/LoginForm';
import GiftGallery from './components/GiftGallery';
import Modal from './components/Modal';
import AdminLogin from './components/AdminLogin';
import AdminPanel from './components/AdminPanel';
import { guestApi, admin } from './utils/api';
import './css/styles.css';

function App() {
  // Estados generales
  const [page, setPage] = useState('home'); // home, guest, admin, admin-dashboard
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Estados de invitado
  const [guestCode, setGuestCode] = useState(localStorage.getItem('guestCode') || '');
  const [gifts, setGifts] = useState([]);
  const [selectedGift, setSelectedGift] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [loadingGifts, setLoadingGifts] = useState(false);
  const [loadingChoice, setLoadingChoice] = useState(false);

  // Estados de admin
  const [assignments, setAssignments] = useState([]);
  const [adminLoading, setAdminLoading] = useState(false);

  // Mostrar mensajes temporales
  const showError = (msg) => {
    setError(msg);
    setTimeout(() => setError(''), 5000);
  };

  const showSuccess = (msg) => {
    setSuccess(msg);
    setTimeout(() => setSuccess(''), 5000);
  };

  // ===== FLUJO DE INVITADO =====
  const handleGuestLogin = (data) => {
    setGuestCode(data.code);
    setPage('guest');
    showSuccess(data.message);
    fetchGifts();
  };

  const fetchGifts = async () => {
    setLoadingGifts(true);
    try {
      const response = await guestApi.getGifts();
      setGifts(response.data.gifts);
      setSelectedGift(null);
    } catch (error) {
      showError(error.response?.data?.error || 'Error cargando regalos');
      if (error.response?.status === 401) {
        handleGuestLogout();
      }
    } finally {
      setLoadingGifts(false);
    }
  };

  const handleSelectGift = (gift) => {
    setSelectedGift(gift);
    setShowModal(true);
  };

  const handleConfirmGift = async () => {
    if (!selectedGift) return;
    setLoadingChoice(true);

    try {
      await guestApi.chooseGift(selectedGift.id);
      showSuccess(`¡Excelente! Has elegido: ${selectedGift.title}`);
      setShowModal(false);
      setSelectedGift(null);
      fetchGifts(); // Recargar lista de regalos
    } catch (error) {
      showError(error.response?.data?.error || 'Error al elegir el regalo');
    } finally {
      setLoadingChoice(false);
    }
  };

  const handleGuestLogout = () => {
    localStorage.removeItem('guestToken');
    localStorage.removeItem('guestCode');
    setGuestCode('');
    setGifts([]);
    setSelectedGift(null);
    setPage('home');
    showSuccess('Sesión cerrada');
  };

  // ===== FLUJO DE ADMIN =====
  const handleAdminLogin = () => {
    setPage('admin-dashboard');
    fetchAssignments();
  };

  const fetchAssignments = async () => {
    setAdminLoading(true);
    try {
      const response = await admin.getAssignedGifts();
      setAssignments(response.data.assignments);
    } catch (error) {
      showError(error.response?.data?.error || 'Error cargando datos admin');
      if (error.response?.status === 401) {
        handleAdminLogout();
      }
    } finally {
      setAdminLoading(false);
    }
  };

  const handleAdminLogout = () => {
    localStorage.removeItem('adminToken');
    setAssignments([]);
    setPage('home');
    showSuccess('Sesión admin cerrada');
  };

  // Acceso directo a admin (Easter egg)
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === '/' && page === 'home') {
        setPage('admin-login');
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [page]);

  return (
    <div className="app-container">
      {/* Mensajes de error y éxito */}
      {error && <div className="message error">{error}</div>}
      {success && <div className="message success">{success}</div>}

      {/* Página principal (Banner + opciones) */}
      {page === 'home' && (
        <>
          <Banner />
          <div className="home-actions">
            <button
              className="btn btn-primary btn-large"
              onClick={() => setPage('guest-login')}
            >
              Soy Invitado
            </button>
          </div>
        </>
      )}

      {/* Login de invitado */}
      {page === 'guest-login' && (
        <>
          <Banner />
          <LoginForm
            onLoginSuccess={handleGuestLogin}
            onError={showError}
          />
          <div className="back-button">
            <button className="btn btn-secondary" onClick={() => setPage('home')}>
              ← Volver
            </button>
          </div>
        </>
      )}

      {/* Galería de regalos */}
      {page === 'guest' && (
        <>
          <div className="guest-header">
            <div>
              <h1>👋 Hola {guestCode}</h1>
              <p>Elige tu regalo favorito</p>
            </div>
            <button className="btn btn-secondary" onClick={handleGuestLogout}>
              Cerrar Sesión
            </button>
          </div>
          {loadingGifts ? (
            <div className="loading">Cargando regalos...</div>
          ) : (
            <>
              <GiftGallery
                gifts={gifts}
                onSelectGift={handleSelectGift}
                selectedGiftId={selectedGift?.id}
              />
              <Modal
                gift={selectedGift}
                onConfirm={handleConfirmGift}
                onCancel={() => {
                  setShowModal(false);
                  setSelectedGift(null);
                }}
                isLoading={loadingChoice}
              />
            </>
          )}
        </>
      )}

      {/* Login de admin */}
      {page === 'admin-login' && (
        <>
          <AdminLogin
            onLoginSuccess={handleAdminLogin}
            onError={showError}
          />
          <div className="back-button">
            <button className="btn btn-secondary" onClick={() => setPage('home')}>
              ← Volver
            </button>
          </div>
        </>
      )}

      {/* Panel de admin */}
      {page === 'admin-dashboard' && (
        <>
          {adminLoading ? (
            <div className="loading">Cargando datos...</div>
          ) : (
            <AdminPanel
              assignments={assignments}
              onLogout={handleAdminLogout}
            />
          )}
        </>
      )}
    </div>
  );
}

export default App;
