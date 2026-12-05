const fs = require('fs');

const rawList = `
1. Colombo
Gangaramaya Temple
Colombo National Museum
Independence Square
Galle Face Green
Pettah Market
Lotus Tower
2. Negombo
Negombo Lagoon
Dutch Canal
Angurukaramulla Temple
3. Kalpitiya
Dolphin Watching
Bar Reef
Kalpitiya Lagoon
Kite Surfing
4. Kandy
Temple of the Sacred Tooth Relic
Kandy Lake
Kandy Cultural Dance Show
Peradeniya Royal Botanical Gardens
Udawattakele Forest Reserve
5. Matale
Aluvihara Rock Temple
Matale Spice Garden
Sembuwatta Lake
Riverston
6. Dambulla
Dambulla Cave Temple
Golden Temple
Ibbankatuwa Ancient Burial Site
Dambulla Market
7. Sigiriya
Sigiriya Rock Fortress
Pidurangala Rock
Sigiriya Museum
8. Habarana
Minneriya National Park Safari
Kaudulla National Park Safari
Eco Park Safari
Habarana Village Experience
Habarana Cycling Experience
9. Anuradhapura
Anuradhapura Ancient City
Mihintale
Kalawewa Kayaking
10. Polonnaruwa
Polonnaruwa Ancient City
Gal Vihara
Parakrama Samudra
11. Ella
Little Adam’s Peak
Ella Rock
Nine Arches Bridge
Scenic Train Journey
Ravana Falls
Amba Estate Tea Experience
Ella Zipline
12. Nuwara Eliya
Bluefield Tea Factory
Horton Plains
Victoria Park
Hakgala Botanical Garden
Bomburu Ella
13. Hatton
Adam’s Peak
Castlereagh Reservoir
14. Haputale
Lipton’s Seat
Dambatenne Tea Factory
Adisham Bungalow
Diyaluma Falls
15. Bandarawela
Dowa Rock Temple
Porawagala Viewpoint
16. Badulla
Dunhinda Falls
Muthiyangana Temple
Bogoda Wooden Bridge
17. Kitulgala
White Water Rafting
18. Galle
Galle Fort
Galle Fort Ramparts
Galle Lighthouse
Galle Maritime Museum
19. Unawatuna
Unawatuna Beach
Japanese Peace Pagoda
Jungle Beach
Cycling through paddy fields
20. Hikkaduwa
Hikkaduwa Beach
Coral Reef Snorkelling
Turtle Experience
21. Weligama
Weligama Beach
Surfing Lesson
Stilt Fishing
21. Mirissa
Mirissa Beach
Whale Watching
Coconut Tree Hill
Mirissa Surfing
23. Matara
Matara Fort
Dondra Lighthouse
24. Tangalle
Tangalle Beach
Goyambokka Beach
Mulkirigala Rock Temple
25. Hambantota
Bundala National Park
Salt Pans
Hambantota Bird Park
26. Tissamaharama
Yala National Park Safari
Lunugamwehera National Park
Weeravila Bird Sanctuary
Tissa Lake
Tissa Raja Maha Viharaya
Kataragama
27. Udawalawe
Udawalawe National Park Safari
Elephant Transit Home
28. Rathnapura
Gem Museum
Gem Mine 
29. Sinharaja
Sinharaja Rainforest
30. Trincomalee
Koneswaram Temple
Fort Frederick
Nilaveli Beach
Pigeon Island
31. Batticaloa
Batticaloa Lagoon
Batticaloa Fort
Kallady Beach
Fishing Village Experience
32. Passikuda
Passikuda Beach
Water Sports
33. Arugam Bay
Arugam Bay Surfing
Urani Lagoon
Panama Crocodile
Kumana Safari
Elephant Rock
34. Jaffna
Jaffna Fort
Nallur Kandaswamy Temple
Jaffna Market
Delft Island
Nainativu Island
Point Pedro
35. Wilpattu
Wilpattu National Park Safari
36. Gal Oya
Gal Oya National Park
Indigenous Community Experience
37. Knuckles
Knuckles Mountain Range
38. Mahiyagnaya
Wasgamuwa National Park Safari
Maduru Oya National Park
Mahiyanganaya Village Experince
Sorabora Wewa
Indeginous community
39. Kosgoda
Kosgoda Turtle Conservation
Kosgoda Spice Garden
40. Ambalangoda
Mask and Puppet Museum
Traditional Mask-Making Experience
Madu River Boat Ride
41. Bentota
Bentota Water Sports
Bentota River Boat Ride
Lunuganga Estate
42. Polhena
Polhena Beach
Polhena Snorkeling and Diving
`;

// Existing descriptions to keep
const existing = [
  {
    id: "gangaramaya-temple",
    description: "Discover one of Colombo's most distinctive Buddhist temples, where traditional Sri Lankan architecture blends with influences from across Asia. Explore its fascinating collection of religious artefacts, antiques, art and cultural treasures."
  },
  {
    id: "colombo-national-museum",
    description: "Step into Sri Lanka's history at the Colombo National Museum, housed in an impressive colonial-era building. Its galleries showcase ancient sculptures, royal artefacts, manuscripts and artwork that reveal the island's rich cultural heritage."
  },
  {
    id: "independence-square",
    description: "Visit this important national monument, built to commemorate Sri Lanka's independence in 1948. Its elegant Kandyan-inspired architecture and peaceful surroundings make it a memorable place to appreciate the country's modern history."
  },
  {
    id: "galle-face-green",
    description: "Enjoy a relaxing stroll along Colombo's famous oceanfront promenade, where the city meets the Indian Ocean. Around sunset, the area comes alive with local street food, kite flying and families enjoying the sea breeze."
  },
  {
    id: "pettah-market",
    description: "Experience the vibrant energy of Colombo at Pettah Market, one of the city's busiest commercial districts. Wander through colourful streets filled with shops, spices, fresh produce, textiles and everyday local life."
  },
  {
    id: "lotus-tower",
    description: "Admire Colombo from above at the iconic Lotus Tower, one of Sri Lanka's most recognisable modern landmarks. Enjoy panoramic views across the city and coastline from this striking architectural attraction."
  },
  {
    id: "negombo-lagoon",
    description: "Explore the calm waters of Negombo Lagoon, surrounded by mangroves, fishing boats and coastal communities. A lagoon excursion provides a wonderful opportunity to experience the area's natural beauty and traditional way of life."
  },
  {
    id: "dutch-canal",
    description: "Cruise or walk along the historic Dutch Canal, a waterway that once played an important role in transporting goods along Sri Lanka's western coast. The route offers a fascinating glimpse into Negombo's colonial history and local life."
  },
  {
    id: "angurukaramulla-temple",
    description: "Visit this colourful Buddhist temple known for its impressive Buddha image, vibrant murals and distinctive religious artwork. The temple provides an opportunity to experience Sri Lanka's Buddhist traditions in a lively local setting."
  },
  {
    id: "dolphin-watching",
    description: "Set out onto the waters of Kalpitiya for an exciting encounter with dolphins in their natural environment. The boat journey also offers beautiful views of the open sea and surrounding coastline."
  },
  {
    id: "bar-reef",
    description: "Explore the remarkable marine environment of Bar Reef, known for its coral formations and diverse underwater life. Snorkelling or diving provides an opportunity to discover colourful marine species beneath the Indian Ocean."
  },
  {
    id: "kalpitiya-lagoon",
    description: "Discover the tranquil waters of Kalpitiya Lagoon, surrounded by mangroves, fishing communities and coastal landscapes. The lagoon is ideal for kayaking, boat excursions and observing the area's rich birdlife."
  },
  {
    id: "kite-surfing",
    description: "Experience the thrill of kite surfing along Kalpitiya's breezy coastline, one of Sri Lanka's popular locations for the sport. The combination of tropical scenery, wind and open water creates an exhilarating coastal adventure."
  },
  {
    id: "temple-of-the-sacred-tooth-relic",
    description: "Visit Sri Lanka's most revered Buddhist shrine, home to the sacred relic of the Buddha's tooth. Explore the richly decorated temple complex and experience an important centre of Sri Lankan religious and cultural heritage."
  }
];

const lines = rawList.split('\n').map(l => l.trim()).filter(l => l.length > 0);
const experiences = [];
let currentCity = '';

for (const line of lines) {
  const cityMatch = line.match(/^\d+\.\s+(.*)$/);
  if (cityMatch) {
    currentCity = cityMatch[1].trim();
  } else {
    const id = line.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const ex = existing.find(e => e.id === id);
    experiences.push({
      id,
      title: line,
      city: currentCity,
      description: ex ? ex.description : '',
      image: ''
    });
  }
}

const outputPath = 'src/data/experiencesData.js';
fs.writeFileSync(outputPath, 'export const experiencesData = ' + JSON.stringify(experiences, null, 2) + ';\n');
console.log('Successfully wrote ' + experiences.length + ' experiences.');
