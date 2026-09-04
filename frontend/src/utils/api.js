import axios from 'axios';

const API_URL = '/api';

// Cliente para llamadas de invitado
export const api = axios.create({
  baseURL: API_URL,
});

// Agregar token en headers automáticamente
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('guestToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Rutas de autenticación invitado
export const guestApi = {
  login: (code) => api.post('/login', { code }),
  getGifts: () => api.get('/gifts'),
  chooseGift: (giftId) => api.post('/choose-gift', { giftId }),
};

// Cliente para admin
const adminApi = axios.create({
  baseURL: API_URL,
});

adminApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Rutas de admin
export const admin = {
  login: (username, password) =>
    adminApi.post('/admin/login', { username, password }),
  getAssignedGifts: () => adminApi.get('/admin/assigned-gifts'),
};

export default api;
