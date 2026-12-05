const fs = require('fs');
let content = fs.readFileSync('src/data/experiencesData.js', 'utf8');

function forceReplaceDescImage(id, newImg) {
    const regex = new RegExp('(\"id\":\\s*\"' + id + '\"[\\s\\S]*?\"image\":\\s*\")[^\"]+(\")');
    content = content.replace(regex, '$1' + newImg + '$2');
}

forceReplaceDescImage('misty-mountains-of-ceylon', '/journey page/Mountain Trails/Misty Mountains of Ceylon/24.jpg');
forceReplaceDescImage('southern-shores-of-ceylon', '/journey page/Coastal Bliss/Southern Shores of Ceylon/26.jpg');
forceReplaceDescImage('coasts-of-ceylon', '/journey page/Coastal Bliss/Coasts of Ceylon/27.jpg');
forceReplaceDescImage('adventure-across-ceylon', '/journey page/Island Adventures/Adventure Across Ceylon/29.jpg');

const slowCeylonIdx = content.indexOf('"slow-ceylon": {');
if (slowCeylonIdx > -1) {
    const destIdx = content.indexOf('"destinations": [', slowCeylonIdx);
    if (destIdx > -1) {
        let block = content.substring(destIdx, destIdx + 1500);
        
        // Find the title Galle and replace with Tangalle
        block = block.replace(/"title": "Galle"/g, '"title": "Tangalle"');
        // Find "Discover Galle" and replace with "Discover Tangalle"
        block = block.replace(/Discover Galle/g, 'Discover Tangalle');
        
        // Replace image specifically for Tangalle
        const galleRegex = /("title": "Tangalle",\s*"description": "[^"]*",\s*"image": ")[^"]+(")/;
        block = block.replace(galleRegex, '$1/journey page/Wellness Retreats/Slow Ceylon/53.jpg$2');
        
        content = content.substring(0, destIdx) + block + content.substring(destIdx + 1500);
    }
}

fs.writeFileSync('src/data/experiencesData.js', content, 'utf8');
console.log('Fixed remaining items successfully!');
