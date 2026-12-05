const fs = require('fs');

let content = fs.readFileSync('src/data/experiencesData.js', 'utf8');

// 1. Correct Southern Shores of Ceylon Day 8
const southernIdx = content.indexOf('"southern-shores-of-ceylon": {');
if (southernIdx > -1) {
    const day8Idx = content.indexOf('"day": 8,', southernIdx);
    if (day8Idx > -1) {
        const titleRegex = /"title":\s*"[^"]+",/;
        const descRegex = /"description":\s*"[^"]+",/;
        
        let section = content.substring(day8Idx, day8Idx + 400);
        
        // Ensure we only replace within the specific day section
        section = section.replace(titleRegex, '"title": "Kandy | Three Temples",');
        section = section.replace(descRegex, '"description": "Step away from the city and into the surrounding countryside on a guided Three Temples Trek.\\nVisit:\\n•	Embekke Temple, renowned for its intricate wood carvings\\n•	Lankathilake Temple, celebrated for its frescoes and architecture\\n•	Gadaladeniya Temple, an important historic Buddhist site",');
        
        content = content.substring(0, day8Idx) + section + content.substring(day8Idx + 400);
        console.log('Fixed Southern Shores Day 8 description');
    }
}

// 2. Remove Polhena Diving from adventure-across-ceylon included activities
const adventureIdx = content.indexOf('"adventure-across-ceylon": {');
if (adventureIdx > -1) {
    const incIdx = content.indexOf('"included": [', adventureIdx);
    if (incIdx > -1) {
        let section = content.substring(incIdx, incIdx + 500);
        // Find and remove Polhena Diving
        // It might be like `"Polhena Diving",` or `"Polhena Diving"`
        section = section.replace(/\n\s*"Polhena Diving",?/, '');
        content = content.substring(0, incIdx) + section + content.substring(incIdx + 500);
        console.log('Removed Polhena Diving from Adventure Across Ceylon');
    } else {
        console.log('Included array not found in Adventure Across Ceylon');
    }
} else {
    console.log('Adventure Across Ceylon not found');
}

fs.writeFileSync('src/data/experiencesData.js', content, 'utf8');
console.log('Update complete.');
