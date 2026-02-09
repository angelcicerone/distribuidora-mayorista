# 🚀 DISTRIBUIDORA MAYORISTA - GUÍA COMPLETA

Sistema completo con backend Node.js que guarda todo en carpetas locales.

---

## 📦 ESTRUCTURA DEL PROYECTO

```
distribuidora-mayorista/
├── server.js                 # Servidor Node.js (backend)
├── package.json              # Dependencias
├── public/                   
│   └── index.html           # Tu página web (frontend)
├── uploads/                  # Imágenes (se crea automáticamente)
└── data/
    └── productos.json       # Base de datos (se crea automáticamente)
```

---

## 🛠️ INSTALACIÓN LOCAL (Probar en tu PC)

### 1️⃣ Instalar Node.js

Si no lo tenés, descargalo desde: https://nodejs.org/
(Descarga la versión LTS - recomendada)

### 2️⃣ Preparar el proyecto

```bash
# Crear la carpeta del proyecto
mkdir distribuidora-mayorista
cd distribuidora-mayorista

# Copiar estos archivos:
# - server.js
# - package.json
# Crear carpeta public/ y meter ahí el index.html (el HTML modificado)
```

### 3️⃣ Instalar dependencias

```bash
npm install
```

### 4️⃣ Iniciar el servidor

```bash
npm start
```

### 5️⃣ Abrir en el navegador

```
http://localhost:3000
```

¡Listo! Ya podés probar todo localmente.

---

## ☁️ SUBIR A LA NUBE (Hosting)

### OPCIÓN 1: Railway.app (GRATIS, Recomendado) ⭐

**Pasos:**

1. **Crear cuenta en Railway.app**
   - Ir a: https://railway.app
   - Sign up with GitHub

2. **Subir tu código a GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin TU_REPO_GITHUB
   git push -u origin main
   ```

3. **Conectar Railway con GitHub**
   - En Railway: New Project → Deploy from GitHub
   - Seleccionar tu repositorio
   - Railway detecta automáticamente Node.js
   - ¡Deploy automático!

4. **Obtener tu URL**
   - Railway te da una URL pública como:
   - `https://distribuidora-mayorista-production.up.railway.app`

**GRATIS hasta:**
- $5 USD/mes de crédito gratis
- Suficiente para 500+ horas de servidor
- Para tu negocio: GRATIS para siempre

---

### OPCIÓN 2: Render.com (GRATIS)

**Pasos:**

1. Crear cuenta en: https://render.com

2. New → Web Service

3. Conectar GitHub

4. Configuración:
   - Build Command: `npm install`
   - Start Command: `npm start`

5. ¡Deploy!

**GRATIS hasta:**
- 750 horas/mes
- Suficiente para tu negocio

---

### OPCIÓN 3: Vercel (Requiere configuración extra)

Vercel es para sitios estáticos, pero podés usar Vercel Functions.

---

### OPCIÓN 4: Hosting Argentino con Node.js

Algunos hostings argentinos que soportan Node.js:
- **DigitalOcean** (desde $5 USD/mes)
- **Contabo** (desde €4/mes)
- **VPS de DonWeb** (desde ARS 3000/mes)

---

## 🔧 CONFIGURACIÓN EN HOSTING

Cuando subas a Railway/Render, asegurate que:

### 1. Variables de entorno

```
PORT=3000  (Railway/Render lo configura automático)
```

### 2. Archivos persistentes

Railway y Render tienen sistemas de archivos **efímeros** (se borran al reiniciar).

**Solución:**
- Railway: Usar Railway Volumes
- Render: Usar Render Disks

**O usar base de datos real:**
- MongoDB Atlas (gratis)
- PostgreSQL (gratis en Railway/Render)

---

## 🗄️ UPGRADE: Usar Base de Datos Real (Opcional)

Si querés algo más robusto, podés migrar de `productos.json` a:

### MongoDB Atlas (Gratis)

1. Crear cuenta en: https://www.mongodb.com/cloud/atlas
2. Crear cluster gratis
3. Instalar dependencia: `npm install mongoose`
4. Modificar `server.js` para usar MongoDB

Te puedo ayudar con esto si lo necesitás.

---

## 📱 PROBAR EN PRODUCCIÓN

Una vez deployado:

1. **Abrir tu URL pública**
2. **Entrar como admin** (contraseña: `c0ntraseña#`)
3. **Subir productos con imágenes**
4. **Abrir en modo incógnito** → ¡Deberías ver los productos!

---

## 🆘 SOLUCIÓN DE PROBLEMAS

### ❌ Error: "Cannot GET /"

**Causa:** El servidor no encuentra el HTML

**Solución:** 
- Verificar que `index.html` esté en la carpeta `public/`

### ❌ Error al subir imágenes

**Causa:** Permisos de la carpeta `uploads/`

**Solución:**
```bash
chmod 777 uploads/
```

### ❌ Los productos no se guardan

**Causa:** La carpeta `data/` no tiene permisos

**Solución:**
```bash
mkdir data
chmod 777 data/
```

---

## 🎯 RESUMEN RÁPIDO

### Para probar local:
```bash
npm install
npm start
# Abrir: http://localhost:3000
```

### Para subir a Railway:
```bash
git init
git add .
git commit -m "Deploy"
# Subir a GitHub
# Conectar Railway con GitHub
# ¡Listo!
```

---

## 💰 COSTOS REALES

**Railway.app:** GRATIS (con tu tráfico)
**Render.com:** GRATIS (750 horas/mes)
**MongoDB Atlas:** GRATIS (512MB)

**Total: $0/mes** ✅

---

## 📞 SOPORTE

Si tenés algún problema, avisame y te ayudo!

Creado por **ANGELGOATMKT** 🚀
