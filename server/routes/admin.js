import express from 'express';
import bcryptjs from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const router = express.Router();
const __dirname = dirname(fileURLToPath(import.meta.url));

const credentialsPath = '../data/admin_credentials.json';
const assignedPath = '../data/assigned_gifts.json';
const adminSessionsPath = '../data/admin_sessions.json';

const readJSON = (path) => {
  try {
    const data = fs.readFileSync(`${__dirname}/${path}`, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error leyendo ${path}:`, error);
    return path.includes('sessions') ? [] : null;
  }
};

const saveJSON = (path, data) => {
  try {
    fs.writeFileSync(`${__dirname}/${path}`, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.error(`Error guardando ${path}:`, error);
    return false;
  }
};

// Admin Login
router.post('/admin/login', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Username y password requeridos' });
  }

  const credentials = readJSON(credentialsPath);

  if (!credentials || credentials.username !== username) {
    return res.status(401).json({ error: 'Credenciales inválidas' });
  }

  try {
    const isValid = await bcryptjs.compare(password, credentials.password);

    if (!isValid) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    // Generar sesión admin
    const adminToken = uuidv4();
    const adminSessions = readJSON(adminSessionsPath);

    const newSession = {
      token: adminToken,
      createdAt: Date.now(),
      expiresAt: Date.now() + 8 * 60 * 60 * 1000 // 8 horas
    };

    adminSessions.push(newSession);
    saveJSON(adminSessionsPath, adminSessions);

    res.json({
      success: true,
      message: '¡Bienvenido Admin!',
      adminToken
    });
  } catch (error) {
    res.status(500).json({ error: 'Error en autenticación' });
  }
});

// Obtener regalos asignados (solo admin)
router.get('/admin/assigned-gifts', (req, res) => {
  const adminToken = req.headers.authorization?.split(' ')[1];

  if (!adminToken) {
    return res.status(401).json({ error: 'No autenticado como admin' });
  }

  const adminSessions = readJSON(adminSessionsPath);
  const session = adminSessions.find(s => s.token === adminToken);

  if (!session || Date.now() > session.expiresAt) {
    return res.status(401).json({ error: 'Sesión admin expirada o inválida' });
  }

  const assigned = readJSON(assignedPath);

  res.json({
    success: true,
    total: assigned.length,
    assignments: assigned
  });
});

export default router;
