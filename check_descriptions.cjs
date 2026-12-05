const fs = require('fs');

let content = fs.readFileSync('src/data/experiencesData.js', 'utf8');

// Find Southern Shores Day 8
const southernIdx = content.indexOf('"southern-shores-of-ceylon": {');
if (southernIdx > -1) {
    const day8Idx = content.indexOf('"day": 8,', southernIdx);
    if (day8Idx > -1) {
        console.log('Southern Shores Day 8 found');
        console.log(content.substring(day8Idx - 50, day8Idx + 300));
    }
}

// Find Adventures across Ceylon included activities
const adventureIdx = content.indexOf('"adventure-across-ceylon": {');
if (adventureIdx > -1) {
    const incIdx = content.indexOf('"included": [', adventureIdx);
    if (incIdx > -1) {
        console.log('Adventures Across Ceylon Included found');
        console.log(content.substring(incIdx, incIdx + 300));
    }
}
