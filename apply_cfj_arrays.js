import fs from 'fs';

const dataPath = './src/data/experiencesData.js';
let content = fs.readFileSync(dataPath, 'utf8');

// The tour key is "ceylon-family-adventure"
const cfjIdx = content.indexOf('"ceylon-family-adventure": {');
if (cfjIdx !== -1) {
    const endTour = content.indexOf('"little-explorers-of-sri-lanka": {', cfjIdx);
    const arraysStart = content.indexOf('"signatureExperiences":', cfjIdx);
    
    if (arraysStart !== -1 && arraysStart < endTour) {
        const newArrays = `"signatureExperiences": [
      "Paddy Trails cycling experience",
      "Yala National Park safari",
      "Buduruwagala and Ravana Falls",
      "Little Adam's Peak",
      "Hill-country tuk-tuk tea experience",
      "Lipton's Seat",
      "Amba Estate Teaology experience",
      "Ella–Nanu Oya scenic train",
      "Nuwara Eliya and Ramboda Falls",
      "Royal Botanical Gardens of Peradeniya",
      "Kandy and Temple of the Tooth",
      "Heeloya community experience",
      "Dambulla Cave Temple",
      "Sigiriya Rock Fortress",
      "Ancient Polonnaruwa",
      "Koneswaram Kovil",
      "Pigeon Island snorkelling",
      "Trincomalee whale watching",
      "Negombo Fish Market"
    ],
    "packageIncludes": [
      "Private air-conditioned transportation throughout the journey",
      "English-speaking chauffeur-guide",
      "Private van transportation",
      "Fuel, tolls and parking fees",
      "Chauffeur accommodation and meals",
      "Family-room accommodation throughout the tour",
      "Half-board meal plan at all accommodations",
      "Surprise welcome gift from a fair-trade business",
      "Applicable government taxes",
      "24/7 assistance from our English-speaking team based in Colombo"
    ],
    "includedActivities": [
      "Paddy Trails Cycling Experience — approximately 12 km / 1½ hours",
      "Yala National Park Safari — jeep only",
      "Hill-country Tuk-Tuk Safari with Deen",
      "Amba Estate Teaology Experience",
      "Ella–Nanu Oya Scenic Train Journey",
      "Heeloya Community Visit",
      "Pigeon Island Boat Excursion",
      "Trincomalee Whale Watching"
    ],
    "notIncluded": [
      "International flights",
      "Travel insurance",
      "Drinks during meals",
      "Lunches and dinners unless specifically stated",
      "Entrance fees or activities not specifically listed under inclusions",
      "National Park entrance fees",
      "Visa fees",
      "Personal expenses",
      "Tips and gratuities"
    ],
    "image": "/journey page/Family Journeys/Little Explorers of Sri Lanka/1.jpg"
  },`;
        
        content = content.substring(0, arraysStart) + newArrays + content.substring(endTour - 4);
        fs.writeFileSync(dataPath, content);
        console.log('Fixed Ceylon Family Journey');
    } else {
        console.log('Could not find arraysStart');
    }
} else {
    console.log('Could not find ceylon-family-adventure');
}
