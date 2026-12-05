import fs from 'fs';

const dataPath = './src/data/experiencesData.js';
let content = fs.readFileSync(dataPath, 'utf8');

// 1. Fix A Ceylon Romance
const crIdx = content.indexOf('"a-ceylon-romance": {');
if (crIdx !== -1) {
    const endTour = content.indexOf('"two-hearts-one-island": {', crIdx);
    const arraysStart = content.indexOf('"signatureExperiences":', crIdx);
    
    if (arraysStart !== -1 && arraysStart < endTour) {
        const newArrays = `"signatureExperiences": [
      "Explore the UNESCO-listed Sigiriya Rock Fortress",
      "Discover the Dambulla Cave Temple",
      "Experience traditional village life among the paddy fields",
      "Authentic Sri Lankan lunch and traditional drumming",
      "Explore Kandy and the Temple of the Tooth",
      "Walk through Kandy’s surrounding villages",
      "Visit three historic temples with a local guide",
      "Discover Nuwara Eliya and Sri Lanka’s tea country",
      "Scenic train journey through the central highlands",
      "Tuk-tuk adventure through the tea plantations",
      "Visit Lipton’s Seat",
      "Hike to Little Adam’s Peak",
      "Discover Ravana Falls",
      "Explore the ancient Buduruwagala statues",
      "Jeep safari in Yala National Park",
      "Visit Dondra Head Lighthouse",
      "Whale watching from Mirissa"
    ],
    "packageIncludes": [
      "Private air-conditioned transportation throughout the journey",
      "English-speaking chauffeur-guide",
      "Private car transportation",
      "Fuel, tolls and parking fees",
      "Chauffeur accommodation and meals",
      "Double-room accommodation throughout the tour",
      "Half-board meal plan at all accommodations",
      "Surprise welcome gift from a fair-trade business",
      "Applicable government taxes",
      "24/7 assistance from our English-speaking team based in Colombo"
    ],
    "includedActivities": [
      "Rhythms of the Paddy Field with Sri Lankan Lunch",
      "3 Temples Trek with Ravi – picnic lunch included",
      "Nanu Oya to Haputale train journey",
      "Tuk-Tuk Safari in the Hill Country with Deen – 2 persons per tuk-tuk",
      "Half-day Yala National Park safari – jeep only",
      "Mirissa whale-watching excursion"
    ],
    "notIncluded": [
      "International flights",
      "Travel insurance",
      "Drinks during meals",
      "Lunches and dinners unless specifically stated",
      "National park and attraction entrance fees",
      "Visits and activities not mentioned under “Package Includes” or “Included Activities”",
      "Visa fees",
      "Tips and gratuities",
      "Personal expenses"
    ],
    "image": "/journey page/Romantic Getaways/A Ceylon Romance/8.jpg"
  },`;
        content = content.substring(0, arraysStart) + newArrays + content.substring(endTour - 4);
    }
}

// 2. Fix Ceylon Family Journey notIncluded
// The key in experiencesData.js is "ceylon-family-adventure"
const cfjIdx = content.indexOf('"ceylon-family-adventure": {');
if (cfjIdx !== -1) {
    const endTour = content.indexOf('"little-explorers-of-sri-lanka": {', cfjIdx);
    
    // Check if notIncluded already exists in this tour
    const niStart = content.indexOf('"notIncluded":', cfjIdx);
    
    const newNi = `"notIncluded": [
      "International flights",
      "Travel insurance",
      "Drinks during meals",
      "Lunches and dinners unless specifically stated",
      "Entrance fees or activities not specifically listed under inclusions",
      "National Park entrance fees",
      "Visa fees",
      "Personal expenses",
      "Tips and gratuities"
    ]`;
    
    if (niStart !== -1 && niStart < endTour) {
        // Replace existing
        const niEnd = content.indexOf(']', niStart);
        content = content.substring(0, niStart) + newNi + content.substring(niEnd + 1);
    } else {
        // Find where to insert it. Usually before "image"
        const imgStart = content.lastIndexOf('"image":', endTour);
        if (imgStart !== -1 && imgStart > cfjIdx) {
            content = content.substring(0, imgStart) + newNi + ',\n    ' + content.substring(imgStart);
        }
    }
}

fs.writeFileSync(dataPath, content);
console.log('Fixed A Ceylon Romance and Ceylon Family Journey');
