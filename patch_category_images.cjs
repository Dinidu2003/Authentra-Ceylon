const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, 'src', 'data', 'experiencesData.js');
let dataContent = fs.readFileSync(dataPath, 'utf8');

const replacements = {
  "cultural-wonders": "Cultural Wonders.jpg",
  "wild-escapes": "Wild Escapes.jpg",
  "mountain-trails": "Mountain Trails.jpg",
  "coastal-bliss": "Coastal Bliss.jpg",
  "local-flavours": "Local Flavours.jpg",
  "island-adventures": "Island Adventures.jpg",
  "wellness-retreats": "Wellness Retreats.jpg",
  "hidden-ceylon": "Hidden Ceylon.jpg",
  "family-journeys": "Family Journeys.jpg",
  "romantic-getaways": "Romantic Getaways.jpg"
};

// Use regex to match and replace the image paths in experienceCategories
const matchCategories = dataContent.match(/export const experienceCategories = (\[[\s\S]*?\]);/);
if (matchCategories) {
  const categories = eval(matchCategories[1]);
  for (const cat of categories) {
    if (replacements[cat.id]) {
      cat.image = `/Experiences page/Main Images for tour themes/${replacements[cat.id]}`;
    }
  }
  
  const newArrayStr = JSON.stringify(categories, null, 2);
  dataContent = dataContent.replace(matchCategories[1], newArrayStr);
  fs.writeFileSync(dataPath, dataContent);
  console.log('Successfully updated category images');
} else {
  console.log('Could not find experienceCategories array.');
}
