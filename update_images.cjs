const fs = require('fs');
const path = require('path');

const dataContent = fs.readFileSync('src/data/experiencesData.js', 'utf8');
const jsonStr = dataContent.replace('export const experiencesData = ', '').replace(/;\s*$/, '');
const experiences = JSON.parse(jsonStr);

const baseDir = path.join(__dirname, 'public', 'Experiences Images');
const cities = fs.readdirSync(baseDir).filter(f => fs.statSync(path.join(baseDir, f)).isDirectory());

const normalize = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

let updatedCount = 0;

for (const exp of experiences) {
  const cityDir = cities.find(c => normalize(c) === normalize(exp.city));
  if (cityDir) {
    const cityPath = path.join(baseDir, cityDir);
    const files = fs.readdirSync(cityPath);
    
    const expNorm = normalize(exp.title);
    const file = files.find(f => {
      const nameWithoutExt = path.parse(f).name;
      const fileNorm = normalize(nameWithoutExt);
      return fileNorm === expNorm || 
             fileNorm.includes(expNorm) || 
             expNorm.includes(fileNorm);
    });
    
    if (file) {
      exp.image = `/Experiences Images/${cityDir}/${file}`;
      updatedCount++;
    }
  }
}

fs.writeFileSync('src/data/experiencesData.js', 'export const experiencesData = ' + JSON.stringify(experiences, null, 2) + ';\n');
console.log(`Successfully updated ${updatedCount} image paths.`);
