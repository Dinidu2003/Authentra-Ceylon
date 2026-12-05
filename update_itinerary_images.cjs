const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, 'src', 'data', 'experiencesData.js');
let dataContent = fs.readFileSync(dataPath, 'utf8');

const matchCat = dataContent.match(/export const experienceCategories = (\[[\s\S]*?\n\]);/);
const matchDet = dataContent.match(/export const experienceDetails = (\{[\s\S]*?\n\});/);

if (matchCat && matchDet) {
  const categories = eval(matchCat[1]);
  const details = eval('(' + matchDet[1] + ')');

  const tourCategoryMap = {};
  categories.forEach(cat => {
    let cleanCatTitle = cat.title.replace(/^\d+\.\s*/, '').trim();
    // Fix category images if they still point to "Experiences page"
    if (cat.image && cat.image.includes('/Experiences page/')) {
      cat.image = cat.image.replace('/Experiences page/', '/journey page/');
    }
    cat.tours.forEach(tour => {
      tourCategoryMap[tour.id] = cleanCatTitle;
    });
  });

  for (const tourId in details) {
    const tour = details[tourId];
    const catTitle = tourCategoryMap[tourId];
    
    if (catTitle && tour.itinerary && Array.isArray(tour.itinerary)) {
      // Fix potential folder name mismatches
      const folderName = catTitle === "Cultural Wonders" ? "Cultural Wonder" : catTitle;
      
      tour.itinerary.forEach(day => {
        const imagePath = `/journey page/${folderName}/${tour.title}/${day.day}.jpg`;
        day.image = imagePath;
      });
      // also set the main tour image to day 1's image
      const mainImagePath = `/journey page/${folderName}/${tour.title}/1.jpg`;
      tour.image = mainImagePath;
    }
  }

  // Also update experienceCategories to have the same main tour images!
  categories.forEach(cat => {
    let cleanCatTitle = cat.title.replace(/^\d+\.\s*/, '').trim();
    const folderName = cleanCatTitle === "Cultural Wonders" ? "Cultural Wonder" : cleanCatTitle;
    cat.tours.forEach(tour => {
      const mainImagePath = `/journey page/${folderName}/${tour.title}/1.jpg`;
      tour.image = mainImagePath;
    });
  });

  const newCatStr = JSON.stringify(categories, null, 2);
  const newDetStr = JSON.stringify(details, null, 2);
  
  dataContent = dataContent.replace(matchCat[0], 'export const experienceCategories = ' + newCatStr + ';');
  dataContent = dataContent.replace(matchDet[0], 'export const experienceDetails = ' + newDetStr + ';');
  
  fs.writeFileSync(dataPath, dataContent);
  console.log('Successfully updated itinerary images, main tour images, and fixed Category images in experiencesData.js');
} else {
  console.log('Failed to match categories or details.');
}
