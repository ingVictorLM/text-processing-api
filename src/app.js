const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const textRoutes = require('./routes/textRoutes');

const app = express();

// Capa de seguridad y registro de tráfico
app.use(helmet()); 
app.use(cors());
app.use(morgan('dev')); // Logger HTTP para tener trazabilidad en la consola

// Límite de 50kb para prevenir ataques de agotamiento de memoria (OOM)
app.use(express.json({ limit: '50kb' }));

// Healthcheck: Pantalla de bienvenida profesional para la raíz de la API
app.get('/', (req, res) => {
    res.status(200).json({
        name: 'Nerds AI - Text Processing API',
        version: '1.0.0',
        status: 'online',
        endpoints: [
            { method: 'POST', path: '/text/process', description: 'Inverts nested parentheses step by step' },
            { method: 'POST', path: '/text/transform', description: 'Applies alternating caps, vowel replacement, and unique word detection' }
        ]
    });
});

app.use('/text', textRoutes);

// Interceptor de rutas inexistentes (404)
app.use((req, res) => {
    res.status(404).json({ error: `Route ${req.method} ${req.path} not found.` });
});

// Manejador global de errores: atrapa cualquier excepción delegada por los controladores
app.use((err, req, res, next) => {
    console.error('[System Error]:', err.message || err);
    res.status(500).json({ error: 'Internal server error processing the request.' });
});

module.exports = app;