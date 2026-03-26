const validateTextPayload = (req, res, next) => {
    const { text } = req.body;

    // Interceptamos la petición para rechazar payloads inválidos antes de tocar el controlador
    if (text === undefined || text === null) {
        return res.status(400).json({ error: 'Field "text" is required in the request body.' });
    }

    if (typeof text !== 'string') {
        return res.status(400).json({ error: 'Field "text" must be a valid string.' });
    }

    // Si todo está correcto, pasamos el control a la siguiente capa (el controlador)
    next();
};

module.exports = {
    validateTextPayload
};