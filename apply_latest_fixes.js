import fs from 'fs';
import path from 'path';

const dataPath = './src/data/experiencesData.js';
let content = fs.readFileSync(dataPath, 'utf8');

function getFirstImage(folderName) {
    const dir = path.join('./public/Experiences Images', folderName);
    if (fs.existsSync(dir)) {
        const files = fs.readdirSync(dir).filter(f => f.endsWith('.jpg') || f.endsWith('.jpeg') || f.endsWith('.png') || f.endsWith('.jfif'));
        if (files.length > 0) {
            return `/Experiences Images/${folderName}/${files[0]}`;
        }
    }
    return `/Experiences Images/${folderName}/placeholder.jpg`;
}

function replaceImageInTour(tourId, dayStr, exactImageOrFolder, isExact) {
    const idx = content.indexOf('"' + tourId + '"');
    if (idx === -1) return;
    
    let searchStart = idx;
    let endTour = content.indexOf('"similarJourneys":', idx);
    if (endTour === -1) endTour = content.length;
    
    let imgToSet = isExact ? exactImageOrFolder : getFirstImage(exactImageOrFolder);
    
    if (dayStr === '') {
        const imgIdx = content.indexOf('"image":', searchStart);
        if (imgIdx !== -1 && imgIdx < endTour) {
            const imgEnd = content.indexOf('"', imgIdx + 10);
            content = content.substring(0, imgIdx) + '"image": "' + imgToSet + content.substring(imgEnd);
        }
    } else {
        const dayIdx = content.indexOf('"title": "' + dayStr, searchStart);
        if (dayIdx !== -1 && dayIdx < endTour) {
            const imgIdx = content.indexOf('"image":', dayIdx);
            if (imgIdx !== -1 && imgIdx < endTour) {
                const imgEnd = content.indexOf('"', imgIdx + 10);
                content = content.substring(0, imgIdx) + '"image": "' + imgToSet + content.substring(imgEnd);
            }
        }
    }
}

// 1. The Elephant Trail - Day 8
replaceImageInTour('the-elephant-trail', 'Day 8', 'Tissamaharama', false);

// 5 (duplicate). Adventure Across Ceylon - Day 11
replaceImageInTour('adventure-across-ceylon', 'Day 11', 'Tissamaharama', false);

// 5. Taste of Ceylon
replaceImageInTour('taste-of-ceylon', '', '/journey page/Local Flavours/Taste of Ceylon/5.jpg', true);
replaceImageInTour('taste-of-ceylon', 'Day 1', '/journey page/Local Flavours/Taste of Ceylon/18.jpg', true);

// 6. Ceylon Family Journey
replaceImageInTour('ceylon-family-journey', '', '/journey page/Family Journeys/Ceylon Family Adventure/1.jpg', true);

// 7. Little Explorers of Sri Lanka
replaceImageInTour('little-explorers-of-sri-lanka', '', '/journey page/Family Journeys/Little Explorers of Sri Lanka/5.jpg', true);

// 8. A Family Journey Through Ceylon
replaceImageInTour('a-family-journey-through-ceylon', '', '/journey page/Family Journeys/A Family Journey Through Ceylon/8.jpg', true);

// 9. Beyond the Familiar
replaceImageInTour('beyond-the-familiar', 'Day 1', '/journey page/Family Journeys/A Family Journey Through Ceylon/21.jpg', true);
replaceImageInTour('beyond-the-familiar', 'Day 3', '/journey page/Hidden Ceylon/Beyond the Familiar/2.jfif', true);
replaceImageInTour('beyond-the-familiar', 'Day 10', '/journey page/Hidden Ceylon/Beyond the Familiar/11.jpg', true);

// 10. Northern Soul of Ceylon
replaceImageInTour('northern-soul-of-ceylon', '', '/journey page/Hidden Ceylon/Northern Soul of Ceylon/4.jpg', true);

// 11. A Ceylon Romance
replaceImageInTour('a-ceylon-romance', '', '/journey page/Romantic Getaways/A Ceylon Romance/8.jpg', true);

// 4. Remove "A journey designed around authentic..." from everywhere
const badSentence = "A journey designed around authentic and memorable Sri Lankan experiences:";
content = content.replace(new RegExp('^\\\\s*\\"' + badSentence + '\\",?\\\\r?\\\\n?', 'gm'), '');
content = content.replace(new RegExp('^\\\\s*\\"' + badSentence + '\\"\\\\s*', 'gm'), '');

// 3. Southern Shores of Ceylon
const ssIdx = content.indexOf('"southern-shores-of-ceylon"');
if (ssIdx !== -1) {
    const endTour = content.indexOf('"similarJourneys":', ssIdx);
    if (endTour !== -1) {
        // Find where arrays are and replace everything up to similarJourneys
        const piStart = content.indexOf('"signatureExperiences":', ssIdx);
        
        const newText = `"signatureExperiences": [
      "Dolphin watching in Kalpitiya",
      "Kalpitiya Lagoon boat experience",
      "Wilpattu National Park safari",
      "Sigiriya Rock Fortress",
      "Ancient Polonnaruwa",
      "Dambulla Cave Temple",
      "Three Temples Trek with picnic lunch",
      "Jay's Organic Farm experience",
      "Nanu Oya–Ella scenic train journey",
      "Hill-country tuk-tuk tea experience",
      "Lipton's Seat",
      "Amba Estate Teaology tea and food pairing",
      "Udawalawe National Park safari",
      "Mirissa whale watching",
      "Galle Fort",
      "Paddy Trails cycling experience",
      "Madu River boat ride"
    ],
    "packageIncludes": [
      "Private air-conditioned vehicle with an English-speaking chauffeur-guide throughout the journey",
      "Fuel, tolls and parking fees",
      "Chauffeur accommodation and meals",
      "Double-room accommodation throughout the tour",
      "Half-board meal plan at all accommodations",
      "Surprise welcome gift from a fair-trade business",
      "Government taxes applicable at the time of booking",
      "24/7 assistance from our English-speaking team in Colombo"
    ],
    "includedActivities": [
      "Dolphin watching in Kalpitiya",
      "Kalpitiya Lagoon boat trip",
      "Half-day Wilpattu National Park safari - — jeep only",
      "Three Temples Trek with picnic lunch",
      "Nanu Oya–Ella train journey",
      "Hill-country tuk-tuk safari",
      "Private Amba Estate Teaology tea and food pairing experience",
      "Half-day Udawalawe National Park safari — jeep only",
      "Whale watching in Mirissa",
      "Paddy Trails cycling experience",
      "Madu River boat ride"
    ],
    "notIncluded": [
      "International flights",
      "Travel insurance",
      "Drinks during meals",
      "Lunches and dinners unless specifically mentioned",
      "Activities and visits not listed under inclusions",
      "Visa fees",
      "National Park entrance fees where specifically stated as payable directly",
      "Tips and gratuities",
      "Personal expenses"
    ],
    `;
        content = content.substring(0, piStart) + newText + content.substring(endTour);
    }
}

// 12. Ceylon Family Journey notIncluded
const cfjIdx = content.indexOf('"ceylon-family-journey"');
if (cfjIdx !== -1) {
    const niStart = content.indexOf('"notIncluded":', cfjIdx);
    if (niStart !== -1 && niStart < content.indexOf('"similarJourneys":', cfjIdx)) {
        const niEnd = content.indexOf(']', niStart);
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
        content = content.substring(0, niStart) + newNi + content.substring(niEnd + 1);
    }
}

fs.writeFileSync(dataPath, content);
console.log('Applied latest fixes');
