import fs from 'fs';
const dataPath = './src/data/experiencesData.js';
let content = fs.readFileSync(dataPath, 'utf8');

const tourIndex = content.indexOf('"ceylon-family-journey"');
if (tourIndex !== -1) {
    const endBrace = content.indexOf('    "similarJourneys":', tourIndex);
    if (endBrace !== -1) {
        // We will insert signatureExperiences, packageIncludes, includedActivities, notIncluded right before similarJourneys
        const insertText = `
    "signatureExperiences": [
      "Wilpattu National Park safari",
      "Mihintale pilgrimage site",
      "Anuradhapura Ancient City",
      "Jaffna Culinary Heritage Experience",
      "Jaffna and the Northern Peninsula",
      "Delft & Nainativu Islands",
      "Jaffna Fort and Nallur Temple",
      "Sigiriya Rock Fortress",
      "Ritigala forest monastery",
      "Ancient Polonnaruwa",
      "Dambulla Cave Temple",
      "Kandy and Temple of the Tooth",
      "Heeloya community experience",
      "Royal Botanical Gardens of Peradeniya",
      "Grand Hotel High Tea",
      "Horton Plains and World's End",
      "Nanu Oya–Ella scenic train journey",
      "Hill-country tuk-tuk tea experience",
      "Lipton's Seat",
      "Amba Estate Teaology experience",
      "Buduruwagala",
      "Udawalawe National Park safari",
      "Paddy Trails cycling experience",
      "Galle Fort",
      "Kosgoda Turtle Hatchery",
      "Colombo city experience"
    ],
    "packageIncludes": [
      "Private air-conditioned transportation throughout the journey",
      "English-speaking chauffeur-guide",
      "Private van transportation",
      "Fuel, tolls and parking fees",
      "Chauffeur accommodation and meals",
      "Family -room accommodation throughout the tour",
      "Half-board meal plan at all accommodations",
      "Surprise welcome gift from a fair-trade business",
      "Applicable government taxes",
      "24/7 assistance from our English-speaking team based in Colombo"
    ],
    "includedActivities": [
      "Half-day Wilpattu National Park safari — jeep only",
      "Culinary Heritage Jaffna — Lantern Trails",
      "Delft & Nainativu Islands",
      "Heeloya Community Visit",
      "Grand Hotel High Tea",
      "Horton Plains excursion — vehicle only",
      "Nanu Oya–Ella scenic train journey",
      "Hill-country tuk-tuk safari with Deen",
      "Private Amba Estate Tour & \\"Teaology\\" Tea and Food Pairing Experience",
      "Half-day Udawalawe National Park safari — jeep only",
      "Paddy Trails cycling experience — approximately 12 km / 1½ hours"
    ],
    "notIncluded": [
      "International flights",
      "Travel insurance",
      "Drinks during meals",
      "Lunches and dinners unless specifically stated",
      "Entrance fees or activities not specifically listed under inclusions",
      "Visa fees",
      "Personal expenses",
      "Tips and gratuities"
    ],
`;
        // insert
        content = content.substring(0, endBrace) + insertText + content.substring(endBrace);
        fs.writeFileSync(dataPath, content);
        console.log('Added to Ceylon Family Journey');
    }
}
