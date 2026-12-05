const fs = require('fs');
let data = fs.readFileSync('src/data/destinationsData.js', 'utf8');

const updates = {
  'Udawalawe': '/Destinations/Udawalawa/walawe River.avif'
};

for (const [region, imgPath] of Object.entries(updates)) {
  const regionRegex = new RegExp('"region":\\s*"' + region + '"[\\s\\S]*?"places":\\s*\\[\\s*\\{[\\s\\S]*?"image":\\s*"([^"]+)"');
  const match = data.match(regionRegex);
  if (match) {
    const fullMatch = match[0];
    const newStr = fullMatch.replace(/"image":\s*"[^"]+"$/, '"image": "' + imgPath + '"');
    data = data.replace(fullMatch, newStr);
    console.log('Updated ' + region + ' to ' + imgPath);
  } else {
    console.log('Failed to find match for ' + region);
  }
}

fs.writeFileSync('src/data/destinationsData.js', data);
