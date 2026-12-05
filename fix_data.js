import fs from 'fs';

const expPath = './src/data/experiencesData.js';
let content = fs.readFileSync(expPath, 'utf8');

const htmlRegex = /<a[^>]*>.*?<\/a>/g;
const matches = content.match(htmlRegex);
console.log('Anchor matches:', matches ? matches.length : 0);
if (matches) console.log(matches.slice(0, 5));

const anyHtml = /<[^>]+>/g;
const allMatches = content.match(anyHtml);
console.log('Any HTML matches:', allMatches ? allMatches.length : 0);
if (allMatches) console.log(allMatches.slice(0, 5));

