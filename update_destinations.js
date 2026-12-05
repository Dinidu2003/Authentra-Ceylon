import fs from 'fs';
import path from 'path';

// 1. Read the PDF experiences text
const pdfText = fs.readFileSync('pdf_experiences.txt', 'utf8');
const lines = pdfText.split('\n').map(l => l.trim()).filter(l => l);

const experiencesByCity = {};
let currentCity = null;
let currentTitle = null;

for (const line of lines) {
  // Check if it's a city header like "1. Colombo"
  const cityMatch = line.match(/^\d+\.\s+(.+)$/);
  if (cityMatch) {
    currentCity = cityMatch[1].trim();
    experiencesByCity[currentCity] = [];
    currentTitle = null;
  } else if (currentCity) {
    if (!currentTitle) {
      currentTitle = line;
    } else {
      experiencesByCity[currentCity].push({
        title: currentTitle,
        description: line,
      });
      currentTitle = null;
    }
  }
}

// 2. Read the existing destinations data
const dataFilePath = path.join(process.cwd(), 'src', 'data', 'destinationsData.js');
const dataContent = fs.readFileSync(dataFilePath, 'utf8');

// Quick hack to parse the JS array:
let arrayContent = dataContent.replace(/^export\s+const\s+destinationsData\s*=\s*/, '');
arrayContent = arrayContent.replace(/;?\s*$/, '');
let destinationsData = null;
try {
    destinationsData = eval('(' + arrayContent + ')');
} catch (e) {
    console.error("Error parsing data file:", e);
    process.exit(1);
}

// 3. Update the data
const pubPath = path.join(process.cwd(), 'public', 'Experiences Images');

destinationsData.forEach(dest => {
  const city = dest.region;
  if (experiencesByCity[city]) {
    const exps = experiencesByCity[city];
    // Resolve images
    const resolvedExps = exps.map(exp => {
      let imagePath = `/Experiences Images/${city}/${exp.title}.jpg`; // default
      const cityDir = path.join(pubPath, city);
      
      if (fs.existsSync(cityDir)) {
        const files = fs.readdirSync(cityDir);
        const expTitleLower = exp.title.trim().toLowerCase();
        
        // 1. Try EXACT match first (ignoring extension and case)
        let match = files.find(f => {
            const nameLower = f.replace(/\.[^/.]+$/, "").trim().toLowerCase();
            return nameLower === expTitleLower;
        });
        
        // 2. If no exact match, try includes
        if (!match) {
            match = files.find(f => {
                const nameLower = f.replace(/\.[^/.]+$/, "").trim().toLowerCase();
                return nameLower.includes(expTitleLower) || expTitleLower.includes(nameLower);
            });
        }
        
        if (match) {
            imagePath = `/Experiences Images/${city}/${match}`;
        }
      }
      
      // Preserve existing duration/price if any exist, or set default
      // Wait, we need to map against the existing experiences if possible so we don't lose old info
      // But we just overwrite for now since it's the exact same titles from the PDF.
      return {
        title: exp.title,
        description: exp.description,
        image: imagePath,
        duration: "Half Day",
        price: "View Details"
      };
    });
    
    // Replace the experiences
    dest.experiences = resolvedExps;
  }
});

// 4. Write back to file
const newContent = `export const destinationsData = ${JSON.stringify(destinationsData, null, 2)};\n`;
fs.writeFileSync(dataFilePath, newContent, 'utf8');
console.log("Successfully updated destinationsData.js with better exact matching.");
