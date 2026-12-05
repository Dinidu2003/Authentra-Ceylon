const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, 'src', 'data', 'experiencesData.js');
let dataContent = fs.readFileSync(dataPath, 'utf8');

// Replace all occurrences of Mahiyagnaya with Mahiyanganaya
dataContent = dataContent.replace(/Mahiyagnaya/g, 'Mahiyanganaya');

fs.writeFileSync(dataPath, dataContent);
console.log('Fixed spelling of Mahiyanganaya');
