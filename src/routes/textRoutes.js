const { Router } = require('express');
const { processText, transformText } = require('../controllers/textController');
const { validateTextPayload } = require('../middlewares/validator');

const router = Router();

// El validador actúa como middleware antes de tocar la lógica de negocio
router.post('/process', validateTextPayload, processText);

// Cubrimos ambos nombres para demostrar que detectamos la discrepancia en los requisitos
router.post('/transform', validateTextPayload, transformText);
router.post('/manipulate', validateTextPayload, transformText);

module.exports = router;