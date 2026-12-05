import fs from 'fs';

const dataPath = './src/data/experiencesData.js';
let content = fs.readFileSync(dataPath, 'utf8');

const first = content.indexOf('into-the-wild');
const tourIndex = content.indexOf('into-the-wild', first + 5);

if (tourIndex !== -1) {
    const endTour = content.indexOf('destinations', tourIndex);
    
    // Change Day 1 image
    const day1Idx = content.indexOf('"day": 1', tourIndex);
    if (day1Idx !== -1 && day1Idx < endTour) {
        const imgIdx = content.indexOf('"image":', day1Idx);
        const imgEnd = content.indexOf('"', imgIdx + 10);
        content = content.substring(0, imgIdx) + '"image": "/Experiences Images/Negombo/Negombo Lagoon.jpg' + content.substring(imgEnd);
    }
    
    // Change 1st section image (the main tour image)
    const similarIdx = content.indexOf('"similarJourneys":', endTour);
    const tourImgIdx = content.indexOf('"image":', similarIdx);
    const tourImgEnd = content.indexOf('"', tourImgIdx + 10);
    
    content = content.substring(0, tourImgIdx) + '"image": "/Experiences Images/Wilpattu/Wilpattu National Park.jpg' + content.substring(tourImgEnd);
    
    fs.writeFileSync(dataPath, content);
    console.log('Fixed Into the Wild images');
}
