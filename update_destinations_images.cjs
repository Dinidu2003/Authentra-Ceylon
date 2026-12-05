const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, 'src', 'data', 'experiencesData.js');
let dataContent = fs.readFileSync(dataPath, 'utf8');

const matchDet = dataContent.match(/export const experienceDetails = (\{[\s\S]*?\n\});/);

if (matchDet) {
  const details = eval('(' + matchDet[1] + ')');

  for (const tourId in details) {
    const tour = details[tourId];
    
    if (tour.destinations && Array.isArray(tour.destinations)) {
      tour.destinations.forEach(dest => {
        const destFolderPath = path.join(__dirname, 'public', 'Destinations', dest.location);
        let selectedImage = '/des1.jfif'; // default fallback
        
        if (fs.existsSync(destFolderPath)) {
          const files = fs.readdirSync(destFolderPath).filter(f => f.toLowerCase().endsWith('.jpg') || f.toLowerCase().endsWith('.jfif') || f.toLowerCase().endsWith('.png') || f.toLowerCase().endsWith('.jpeg'));
          if (files.length > 0) {
            // Sort to ensure deterministic picking if possible, or just pick first
            selectedImage = `/Destinations/${dest.location}/${files[0]}`;
          }
        }
        
        dest.image = selectedImage;
      });
    }
  }

  const newDetStr = JSON.stringify(details, null, 2);
  dataContent = dataContent.replace(matchDet[0], 'export const experienceDetails = ' + newDetStr + ';');
  fs.writeFileSync(dataPath, dataContent);
  console.log('Successfully updated destination images in experiencesData.js');
} else {
  console.log('Failed to match details.');
}
