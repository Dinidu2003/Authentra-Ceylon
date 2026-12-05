const fs = require('fs');
const path = require('path');
const expPath = './src/data/experiencesData.js';
let content = fs.readFileSync(expPath, 'utf8');

const htmlRegex = /<[^>]+>/g;
const matches = content.match(htmlRegex);
console.log('HTML matches found:', matches ? matches.length : 0);
if(matches) console.log(matches.slice(0, 5));
