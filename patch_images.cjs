const fs = require('fs');
const path = require('path');

const updates = {
  "galle-fort": "Galle Fort.jpg",
  "bundala-national-park": "ban.jpg",
  "salt-pans": "Bundala National Park.jfif",
  "fishing-village-experience": "fish.jpg",
  "water-sports": "Water Based Activities.jfif",
  "maduru-oya-national-park": "Maduru Oya National Park.jfif",
  "wasgamuwa-national-park-safari": "Wasgamuwa National Park Safari.jfif",
  "mahiyanganaya-village-experince": "Mahiyanganaya Village Experience.jfif",
  "sorabora-wewa": "Sorabora Wewa.jfif",
  "indeginous-community": "Indigenous Community.jpg",
  "madu-river-boat-ride": "Madu Ganga.jfif",
  "polhena-snorkeling-and-diving": "Polhena Snorkelling and Diving.jpg"
};

const dataPath = path.join(__dirname, 'src', 'data', 'experiencesData.js');
let dataContent = fs.readFileSync(dataPath, 'utf8');

const match = dataContent.match(/export const experiencesData = (\[[\s\S]*?\n\]);/);
if (match) {
  const experiences = eval(match[1]);
  for (const ex of experiences) {
    const id = ex.id;
    if (updates[id]) {
      // Build the path based on the city
      ex.image = `/Experiences Images/${ex.city}/${updates[id]}`;
    }
  }
  
  const newArrayStr = JSON.stringify(experiences, null, 2);
  dataContent = dataContent.replace(match[0], 'export const experiencesData = ' + newArrayStr + ';');
  fs.writeFileSync(dataPath, dataContent);
  console.log('Successfully updated images in experiencesData.js');
} else {
  console.log('Could not find experiencesData array.');
}
