const fs = require('fs');
let data = fs.readFileSync('src/data/destinationsData.js', 'utf8');

const updates = {
  'Trincomalee': '/Destinations/Trincomalee/Pigeon Island.jpg',
  'Kalpitiya': '/Destinations/Kalpitiya/Kalpitiya Lagoon.jpg',
  'Arugam Bay': '/Destinations/Arugambay/Pottuvil Lagoon.jpg',
  'Unawatuna': '/Destinations/Unawatuna/Jungle Beach.jpg',
  'Jaffna': '/Destinations/Jaffna/Jaffna Fort.jpg',
  'Wilpattu': '/Destinations/Wilpattu/Wilpattu National Park.jpg',
  'Yala': '/Destinations/Yala/Yala National Park.jpg',
  'Udawalawa': '/Destinations/Udawalawa/walawe River.avif',
  'Habarana': '/Destinations/Habarana/habarana2.jpg',
  'Knuckles': '/Destinations/Knuckles/Meemure.jpeg',
  'Ambalangoda': '/Destinations/Amabalangoda/am.jfif',
  'Nallathanniya': '/Destinations/Nallathanniya/Adam_s Peak.jpg'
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
