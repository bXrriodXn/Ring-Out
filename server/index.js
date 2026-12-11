
const express = require('express');
const path = require('node:path');

const app = express();
const PORT = 3000;
const ROOT = path.resolve(__dirname, '..');


// ==========================================
// MIDDLEWARE
// ==========================================

// Interpretar cuerpos JSON de las peticiones.
app.use(express.json());

// Registrar peticiones HTTP.
app.use((req, res, next) => {
    console.log(
        `[${new Date().toISOString()}] ${req.method} ${req.path}`
    );

    next();
});


// ==========================================
// API REST
// ==========================================

// Comprobar si el servidor está operativo.
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        game: 'Ring Out'
    });
});

// Responder a rutas de API inexistentes.
app.use('/api', (req, res) => {
    res.status(404).json({
        error: 'Endpoint no encontrado'
    });
});


// ==========================================
// ARCHIVOS DEL VIDEOJUEGO
// ==========================================

// Servir únicamente los archivos públicos.
app.use('/src', express.static(path.join(ROOT, 'src')));
app.use('/assets', express.static(path.join(ROOT, 'assets')));
app.use('/img', express.static(path.join(ROOT, 'img')));

// Página principal.
app.get(['/', '/index.html'], (req, res) => {
    res.sendFile(path.join(ROOT, 'index.html'));
});


// ==========================================
// MANEJO DE ERRORES
// ==========================================

app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);

    const status = err.status || 500;

    console.error(err.message);

    res.status(status).json({
        error: status === 400
            ? 'Petición incorrecta'
            : 'Error del servidor'
    });
});


// ==========================================
// INICIO DEL SERVIDOR
// ==========================================

app.listen(PORT, () => {
    console.log(`Ring Out: http://localhost:${PORT}`);
});
