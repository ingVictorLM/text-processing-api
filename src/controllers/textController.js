const textService = require('../services/textService');

const processText = (req, res, next) => {
    try {
        const { text } = req.body;
        const result = textService.processParentheses(text);
        
        return res.status(200).json({ result });
    } catch (error) {
        // Si la algoritmia falla, delegamos el error al manejador global
        next(error);
    }
};

const transformText = (req, res, next) => {
    try {
        const { text } = req.body;
        
        const response = {
            alternating_caps: textService.alternateCaps(text),
            vowel_replacement: textService.replaceVowels(text),
            unique_words: textService.getUniqueWords(text),
        };

        return res.status(200).json(response);
    } catch (error) {
        next(error);
    }
};

module.exports = {
    processText,
    transformText,
};