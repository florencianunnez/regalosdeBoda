import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const router = express.Router();
const __dirname = dirname(fileURLToPath(import.meta.url));

const giftsPath = '../data/gifts.json';
const assignedPath = '../data/assigned_gifts.json';
const sessionsPath = '../data/sessions.json';

// Leer archivos JSON
const readJSON = (path) => {
  try {
    const data = fs.readFileSync(`${__dirname}/${path}`, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error leyendo ${path}:`, error);
    return [];
  }
};

// Guardar archivos JSON
const saveJSON = (path, data) => {
  try {
    fs.writeFileSync(`${__dirname}/${path}`, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.error(`Error guardando ${path}:`, error);
    return false;
  }
};

// Obtener lista de regalos disponibles
router.get('/gifts', (req, res) => {
  const sessionToken = req.headers.authorization?.split(' ')[1];
  
  if (!sessionToken) {
    return res.status(401).json({ error: 'No autenticado' });
  }

  const sessions = readJSON(sessionsPath);
  const session = sessions.find(s => s.token === sessionToken);

  if (!session || Date.now() > session.expiresAt) {
    return res.status(401).json({ error: 'Sesión expirada o inválida' });
  }

  const allGifts = readJSON(giftsPath);
  const assigned = readJSON(assignedPath);
  
  // Filtrar regalos no asignados
  const availableGifts = allGifts.filter(
    gift => !assigned.some(a => a.giftId === gift.id)
  );

  res.json({ gifts: availableGifts });
});

// Login: Validar código de invitado (animal + "DyL")
router.post('/login', (req, res) => {
  const { code } = req.body;

  // Validar formato: algo + "DyL"
  if (!code || !code.endsWith('DyL') || code.length < 5) {
    return res.status(400).json({
      error: 'Código inválido. Formato: NombreAnimalDyL (ej: PandaDyL)'
    });
  }

  // Generar sesión
  const token = uuidv4();
  const sessions = readJSON(sessionsPath);
  
  const newSession = {
    token,
    code,
    createdAt: Date.now(),
    expiresAt: Date.now() + 24 * 60 * 60 * 1000 // 24 horas
  };

  sessions.push(newSession);
  saveJSON(sessionsPath, sessions);

  res.json({
    success: true,
    message: `¡Bienvenido ${code}!`,
    token,
    code
  });
});

// Elegir un regalo
router.post('/choose-gift', (req, res) => {
  const { giftId } = req.body;
  const sessionToken = req.headers.authorization?.split(' ')[1];

  if (!sessionToken) {
    return res.status(401).json({ error: 'No autenticado' });
  }

  const sessions = readJSON(sessionsPath);
  const session = sessions.find(s => s.token === sessionToken);

  if (!session || Date.now() > session.expiresAt) {
    return res.status(401).json({ error: 'Sesión expirada o inválida' });
  }

  // Verificar que el regalo existe y no está asignado
  const allGifts = readJSON(giftsPath);
  const gift = allGifts.find(g => g.id === giftId);

  if (!gift) {
    return res.status(404).json({ error: 'Regalo no encontrado' });
  }

  const assigned = readJSON(assignedPath);
  if (assigned.some(a => a.giftId === giftId)) {
    return res.status(400).json({ error: 'Este regalo ya fue elegido' });
  }

  // Asignar regalo
  const newAssignment = {
    id: uuidv4(),
    giftId,
    giftTitle: gift.title,
    guestCode: session.code,
    choosedAt: new Date().toISOString()
  };

  assigned.push(newAssignment);
  saveJSON(assignedPath, assigned);

  res.json({
    success: true,
    message: `¡Excelente! Has elegido: ${gift.title}`,
    assignment: newAssignment
  });
});

export default router;
