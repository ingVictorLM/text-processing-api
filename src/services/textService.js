const processParentheses = (text) => {
    const transformationSteps = [text];
    let currentText = text;

    // Capturamos el paréntesis más interno para resolver desde adentro hacia afuera
    const innermostGroupRegex = /\(([^()]*)\)/;

    while (innermostGroupRegex.test(currentText)) {
        currentText = currentText.replace(innermostGroupRegex, (_, content) => {
            return content.split('').reverse().join('');
        });
        transformationSteps.push(currentText);
    }

    return transformationSteps;
};

const alternateCaps = (text) => {
    return text.split(' ').map((word) => {
        let letterIndex = 0;
        return word.split('').map((char) => {
            // Soportamos acentos para no interrumpir la alternancia de mayúsculas en español
            if (/[a-zA-ZÀ-ÿ]/.test(char)) {
                const transformedChar = letterIndex % 2 === 0 ? char.toUpperCase() : char.toLowerCase();
                letterIndex++;
                return transformedChar;
            }
            return char; 
        }).join('');
    }).join(' ');
};

const replaceVowels = (text) => {
    const vowelShiftMap = {
        a: 'e', e: 'i', i: 'o', o: 'u', u: 'a',
        A: 'E', E: 'I', I: 'O', O: 'U', U: 'A',
    };

    return text.split('').map((char) => vowelShiftMap[char] ?? char).join('');
};

const getUniqueWords = (text) => {
    // Extraemos palabras ignorando signos de puntuación y números
    const tokens = text.match(/[a-zA-ZÀ-ÿ]+/g) ?? [];

    const frequencyMap = {};
    const originalCasingMap = {};

    for (const token of tokens) {
        const normalizedKey = token.toLowerCase();
        frequencyMap[normalizedKey] = (frequencyMap[normalizedKey] ?? 0) + 1;

        // Conservamos la primera aparición para devolverla con su capitalización original
        if (!originalCasingMap[normalizedKey]) {
            originalCasingMap[normalizedKey] = token;
        }
    }

    return Object.keys(frequencyMap)
        .filter((key) => frequencyMap[key] === 1)
        .map((key) => originalCasingMap[key]);
};

module.exports = {
    processParentheses,
    alternateCaps,
    replaceVowels,
    getUniqueWords,
};