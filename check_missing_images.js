import fs from 'fs';
import path from 'path';

const dataPath = './src/data/experiencesData.js';
let content = fs.readFileSync(dataPath, 'utf8');

const regex = /"image":\s*"([^"]+)"/g;
let match;
const missing = new Set();
while ((match = regex.exec(content)) !== null) {
    const imgUrl = match[1];
    if (imgUrl.startsWith('/')) {
        const p = path.join('./public', decodeURIComponent(imgUrl));
        if (!fs.existsSync(p)) {
            missing.add(imgUrl);
        }
    }
}
console.log('Missing images:');
for (const m of missing) {
    console.log(m);
}
