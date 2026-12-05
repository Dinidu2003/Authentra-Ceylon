const fs = require('fs');

const trans = JSON.parse(fs.readFileSync('src/locales/en/translation.json', 'utf8'));
const categoriesObj = trans.experienceCategories;
const detailsObj = trans.experienceDetails;

const experienceCategories = Object.keys(categoriesObj).map((key, index) => {
  const cat = categoriesObj[key];
  return {
    id: key,
    title: cat.title,
    image: `/ex${(index % 10) + 1}.jfif`, // fallback image
    tours: cat.tours.map(t => {
      const tourId = t.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      return {
        id: tourId,
        title: t.title,
        duration: t.duration,
        description: t.description,
        image: `/ex${(index % 10) + 1}.jfif`
      };
    })
  };
});

// Since the details might not have an id field, we just export them directly
const experienceDetails = {};
for (const key of Object.keys(detailsObj)) {
  const detail = detailsObj[key];
  detail.image = `/ex1.jfif`; 
  experienceDetails[key] = detail;
}

let content = fs.readFileSync('src/data/experiencesData.js', 'utf8');

content += `\n\nexport const experienceCategories = ${JSON.stringify(experienceCategories, null, 2)};\n`;
content += `\nexport const experienceDetails = ${JSON.stringify(experienceDetails, null, 2)};\n`;

fs.writeFileSync('src/data/experiencesData.js', content);
console.log('Restored experienceCategories and experienceDetails');
