# 🎁 Aplicación de Regalos de Boda - D & L

Aplicación web moderna para gestionar regalos de boda. Los invitados pueden ingresar con su código de invitación, explorar regalos disponibles y elegir uno. Los administradores pueden ver un panel con todos los regalos asignados.

## ✨ Características

- **Página principal** con explicación clara de cómo funciona
- **Sistema de login de invitados** con códigos únicos (animal + "DyL")
- **Galería de regalos** responsive con 20 regalos predefinidos
- **Modal de confirmación** antes de elegir un regalo
- **Regalos únicos** - Cada regalo solo puede ser elegido una vez
- **Panel de administrador** con tabla de regalos asignados
- **Diseño moderno y responsive** (mobile, tablet, desktop)
- **CSS vanilla** para mantener el peso bajo
- **React Hooks** para manejo de estado

## 🛠️ Stack Tecnológico

### Backend
- **Node.js** + **Express.js**
- **bcryptjs** para hash de contraseñas
- **CORS** para permitir llamadas del frontend
- **JSON** para persistencia de datos

### Frontend
- **React 18** con Hooks
- **Vite** para build y desarrollo rápido
- **Axios** para HTTP client
- **CSS3** vanilla (sin librerías)

## 📁 Estructura del Proyecto

```
regalosdeBoda/
├── server/
│   ├── server.js           # Express app principal
│   ├── package.json        # Dependencias backend
│   ├── routes/
│   │   ├── auth.js         # Rutas de invitados
│   │   └── admin.js        # Rutas de admin
│   └── data/
│       ├── gifts.json            # 20 regalos
│       ├── assigned_gifts.json   # Regalos elegidos
│       ├── admin_credentials.json # User/pass admin
│       ├── sessions.json         # Sesiones de invitados
│       └── admin_sessions.json   # Sesiones de admin
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx              # Componente raíz
│   │   ├── main.jsx             # Entry point
│   │   ├── components/
│   │   │   ├── Banner.jsx
│   │   │   ├── LoginForm.jsx
│   │   │   ├── GiftCard.jsx
│   │   │   ├── GiftGallery.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── AdminLogin.jsx
│   │   │   ├── AdminPanel.jsx
│   │   │   └── Table.jsx
│   │   ├── utils/
│   │   │   └── api.js           # Cliente HTTP
│   │   └── css/
│   │       └── styles.css       # Estilos globales
│   ├── public/
│   │   └── images/
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

## 🚀 Instalación y Setup

### Requisitos Previos
- **Node.js** v16+ 
- **npm** v7+

### 1. Instalar dependencias del Backend

```bash
cd server
npm install
```

### 2. Instalar dependencias del Frontend

```bash
cd ../frontend
npm install
```

### 3. Ejecutar el Servidor Backend

```bash
cd ../server
npm start        # Producción
# o
npm run dev      # Desarrollo con live reload
```

El servidor estará en `http://localhost:5000`

### 4. Ejecutar el Frontend

En otra terminal:

```bash
cd frontend
npm run dev
```

El frontend estará en `http://localhost:5173`

## 📋 Credenciales Admin

**Usuario:** `admin`  
**Contraseña:** `admin123`

> ⚠️ **Importante**: En producción, cambiar estas credenciales y usar variables de entorno.

## 🔐 Códigos de Invitación Ejemplo

Los códigos deben tener el formato: `NombreAnimalDyL`

Ejemplos válidos:
- `PandaDyL`
- `GatoDyL`
- `OsoDyL`
- `FlamencoDyL`
- `ConejoDyL`

## 📱 Uso

### Para Invitados

1. Abre `http://localhost:5173`
2. Haz clic en "Soy Invitado"
3. Ingresa tu código de invitación (ej: `PandaDyL`)
4. Explora la galería de regalos
5. Haz clic en "Elegir" en el regalo que desees
6. Confirma tu selección en el modal

### Para Administrador

1. En la página principal, presiona `/` (slash)
2. Ingresa las credenciales admin
3. Verás la tabla con todos los regalos asignados
4. Información disponible:
   - Número de regalo
   - Código del invitado
   - Nombre del regalo elegido
   - Fecha de selección

## 🔄 Flujo de Datos

### Login de Invitado
```
1. Invitado ingresa código (ej: "PandaDyL")
2. Backend valida formato y genera token
3. Token se guarda en localStorage
4. Invitado puede ver regalos disponibles
```

### Elegir Regalo
```
1. Invitado selecciona un regalo
2. Modal de confirmación aparece
3. Al confirmar, backend registra la asignación
4. Regalo se elimina de la lista disponible
5. Otros invitados no lo verán
```

### Admin
```
1. Admin presiona "/" en home
2. Ingresa credenciales (validadas con bcrypt)
3. Admin token se guarda en localStorage
4. Acceso a tabla de regalos asignados
5. Información sincronizada en tiempo real
```

## 🔒 Seguridad

- ✅ Validación de códigos en servidor (no solo cliente)
- ✅ Tokens de sesión con expiración (24h invitados, 8h admin)
- ✅ Contraseñas hasheadas con bcrypt
- ✅ CORS habilitado solo para el frontend
- ✅ Prevención de duplicados de regalos
- ⚠️ **TODO**: Implementar HTTPS en producción
- ⚠️ **TODO**: Rate limiting en rutas de login

## 📊 Datos Persistidos

### `gifts.json`
Lista de 20 regalos con:
- id (número único)
- title (nombre del regalo)
- description (descripción corta)
- image (ruta a imagen)

### `assigned_gifts.json`
Registro de regalos elegidos:
- id (UUID)
- giftId (referencia al regalo)
- giftTitle (nombre del regalo)
- guestCode (código del invitado)
- choosedAt (fecha ISO)

### `admin_credentials.json`
Credenciales del administrador (hasheadas):
- username: "admin"
- password: hash bcryptjs

## 🎨 Personalización

### Cambiar Colores
Edita las variables CSS en `frontend/src/css/styles.css`:
```css
:root {
  --primary-color: #e91e63;      /* Rosa principal */
  --secondary-color: #4caf50;     /* Verde */
  --accent-color: #ff9800;        /* Naranja */
}
```

### Agregar Regalos
Edita `server/data/gifts.json` y añade nuevos elementos con id único.

### Cambiar Credenciales Admin
1. Genera un hash de la nueva contraseña
2. Actualiza `admin_credentials.json`

```bash
node -e "const bcrypt = require('bcryptjs'); bcrypt.hash('tu_password', 10, (err, hash) => console.log(hash))"
```

## 🚨 Troubleshooting

### Backend no conecta
- Verifica que Node.js esté instalado: `node --version`
- Verifica que npm esté instalado: `npm --version`
- Intenta eliminar `node_modules` y hacer `npm install` nuevamente

### Frontend no ve regalos
- Verifica que el backend esté corriendo en `http://localhost:5000`
- Abre la consola del navegador (F12) para ver errores
- Verifica CORS esté habilitado en el backend

### Token expirado
- Los tokens expiran automáticamente
- El usuario necesita hacer login nuevamente

## 📝 Notas de Desarrollo

- Los datos se guardan en archivos JSON (no es ideal para producción)
- Para producción, considerar migrar a una base de datos (SQLite, PostgreSQL)
- Las imágenes actualmente usan emoji (🎁) - agregar imágenes reales en `public/images/`
- El diseño es mobile-first y responsive

## 📦 Despliegue en Producción

### Backend (Node.js)
- Usar servicio como Heroku, Railway, o servidor propio
- Configurar variables de entorno
- Usar HTTPS obligatorio
- Implementar rate limiting

### Frontend (Vite)
- Build: `npm run build`
- Desplegar en Vercel, Netlify, o servidor estático
- Configurar proxy a backend

## 📄 Licencia

MIT

---

¡Que disfrutes tu boda! 🎉💕
