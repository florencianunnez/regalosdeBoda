# 🚀 Guía de Configuración Inicial

## Paso 1: Instalar Node.js

Node.js y npm aún no están instalados en tu sistema. Sigue estos pasos:

### Windows (Sistema Operativo Detectado)

1. **Descarga Node.js**
   - Ve a https://nodejs.org/
   - Descarga la versión **LTS (Long Term Support)** recomendada
   - Ejecuta el instalador (.msi)

2. **Sigue el instalador**
   - Acepta los términos
   - Mantén las opciones por defecto
   - Asegúrate de que "npm package manager" esté marcado
   - Completa la instalación

3. **Verifica la instalación**
   - Abre una nueva terminal (PowerShell o CMD)
   - Ejecuta:
     ```powershell
     node --version
     npm --version
     ```
   - Deberías ver números de versión (ej: v18.16.0 y 9.6.7)

---

## Paso 2: Instalar Dependencias

Una vez Node.js esté instalado, instala las dependencias del proyecto.

### Backend

Abre PowerShell/CMD en el directorio `server/`:

```powershell
cd "c:\Users\Hp3\OneDrive\Documentos\Flornu\regalosdeBoda\server"
npm install
```

Espera a que termine (puede tardar 1-2 minutos).

### Frontend

Abre PowerShell/CMD en el directorio `frontend/`:

```powershell
cd "c:\Users\Hp3\OneDrive\Documentos\Flornu\regalosdeBoda\frontend"
npm install
```

Espera a que termine.

---

## Paso 3: Ejecutar los Servidores

### Terminal 1 - Backend

```powershell
cd "c:\Users\Hp3\OneDrive\Documentos\Flornu\regalosdeBoda\server"
npm start
```

Verás:
```
🎁 Servidor corriendo en http://localhost:5000
```

### Terminal 2 - Frontend

En una NUEVA terminal (no cierres la anterior):

```powershell
cd "c:\Users\Hp3\OneDrive\Documentos\Flornu\regalosdeBoda\frontend"
npm run dev
```

Verás:
```
  VITE v4.3.9  ready in 123 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

---

## ✅ Verificación

1. Abre tu navegador en **http://localhost:5173**
2. Deberías ver la página de inicio con el banner "Regalos de Boda - D & L"
3. ¡La aplicación está lista! 🎉

---

## 📋 Credenciales de Prueba

### Invitado
- Código: `PandaDyL` (o cualquier animal + DyL)

### Admin
- Usuario: `admin`
- Contraseña: `admin123`
- Acceso: Presiona `/` en la página principal

---

## 🆘 Problemas Comunes

### "npm no se reconoce"
- Reinicia PowerShell/CMD después de instalar Node.js
- Asegúrate de que Node.js esté en el PATH

### "Puerto 5000 ya está en uso"
- Cambia el puerto en `server/server.js`
- O cierra la aplicación que está usando el puerto

### "EACCES: permission denied"
- En Windows, ejecuta como Administrador si es necesario
- O intenta: `npm install --no-save`

### "VITE: Local not working"
- Asegúrate de que el backend esté corriendo en otra terminal
- Verifica que `http://localhost:5000` sea accesible

---

## 📝 Próximos Pasos

Una vez que los servidores estén corriendo:

1. **Prueba el flujo de invitado:**
   - Ingresa código: `PandaDyL`
   - Explora regalos
   - Elige uno y confirma

2. **Prueba el panel admin:**
   - Presiona `/` en la página principal
   - Usuario: `admin`, Contraseña: `admin123`
   - Verifica que aparezca tu regalo elegido

3. **Personaliza:**
   - Cambia colores en `frontend/src/css/styles.css`
   - Modifica regalos en `server/data/gifts.json`
   - Cambia credenciales admin en `server/data/admin_credentials.json`

---

## 🎨 Desarrollo

### Cambios en frontend
- Los cambios se aplican automáticamente (hot reload)
- No necesitas reiniciar

### Cambios en backend
- Necesitas reiniciar el servidor (Ctrl+C y `npm start` nuevamente)
- O usa `npm run dev` para auto-reload

---

¡Cualquier pregunta, aquí estoy! 💕🎁
