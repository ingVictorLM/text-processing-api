require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
    console.log(`🚀 Servidor de Integración iniciado en el puerto ${PORT}`);
    console.log(`📡 Entorno local: http://localhost:${PORT}`);
});

/**
 * Proceso de apagado controlado usando una buena practica con Graceful Shutdown
 * cierro las conexiones activas antes de finalizar el proceso en mi node.js
 */
const handleShutdown = (signal) => {
    console.log(`\n[${signal}]: Iniciando proceso de apagado seguro...`);
    
    server.close(() => {
        console.log('[System]: Conexiones finalizadas. Servidor apagado exitosamente.');
        process.exit(0);
    });

   
    setTimeout(() => {
        console.error('[System]: Apagado forzado por tiempo de espera excedido.');
        process.exit(1);
    }, 5000);
};

// Escuchamos señales de terminación del sistema operativo usare(Railway)
process.on('SIGTERM', () => handleShutdown('SIGTERM'));
process.on('SIGINT', () => handleShutdown('SIGINT'));


process.on('unhandledRejection', (reason) => {
    console.error('[Critical Error - Unhandled Rejection]:', reason);
    handleShutdown('REJECTION');
});

process.on('uncaughtException', (error) => {
    console.error('[Critical Error - Uncaught Exception]:', error);
    handleShutdown('EXCEPTION');
});