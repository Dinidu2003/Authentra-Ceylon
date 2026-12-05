import fs from 'fs';

const dataPath = './src/data/experiencesData.js';
let content = fs.readFileSync(dataPath, 'utf8');

const regexKeys = /"([a-z0-9-]+)":\s*{\s*"title":/g;
let match;
while ((match = regexKeys.exec(content)) !== null) {
    if (match[1].includes('family')) {
        console.log('Found family tour ID:', match[1]);
    }
    if (match[1].includes('wild')) {
        console.log('Found wild tour ID:', match[1]);
    }
    if (match[1].includes('southern')) {
        console.log('Found southern tour ID:', match[1]);
    }
}
