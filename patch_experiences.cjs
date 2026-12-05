const fs = require('fs');
const path = require('path');

const descriptionsText = fs.readFileSync(path.join(__dirname, 'descriptions.txt'), 'utf8');
const lines = descriptionsText.split('\n').map(l => l.trim()).filter(l => l.length > 0);

const titleToDesc = {};
let currentTitle = '';

for (const line of lines) {
  if (/^\d+\.\s+/.test(line)) {
    // city line, skip
    continue;
  }
  
  if (currentTitle === '') {
    currentTitle = line;
  } else {
    // The line following a title should be the description
    titleToDesc[currentTitle] = line;
    currentTitle = '';
  }
}

// Ensure the edge case: Polhena Snorkelling and Diving has different casing in the data file vs prompt.
// We'll match by ID.
const createId = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const idToDesc = {};
for (const [title, desc] of Object.entries(titleToDesc)) {
  let id = createId(title);
  if (id === 'polhena-snorkelling-and-diving') {
    id = 'polhena-snorkeling-and-diving';
  }
  idToDesc[id] = desc;
}

const dataPath = path.join(__dirname, 'src', 'data', 'experiencesData.js');
let dataContent = fs.readFileSync(dataPath, 'utf8');

// Match the JSON array inside export const experiencesData = [...]
const match = dataContent.match(/export const experiencesData = (\[[\s\S]*?\n\]);/);
if (match) {
  const experiences = eval(match[1]);
  for (const ex of experiences) {
    const id = ex.id;
    if (idToDesc[id]) {
      ex.description = idToDesc[id];
    }
  }
  
  const newArrayStr = JSON.stringify(experiences, null, 2);
  dataContent = dataContent.replace(match[0], 'export const experiencesData = ' + newArrayStr + ';');
  fs.writeFileSync(dataPath, dataContent);
  console.log('Successfully patched experiencesData.js');
} else {
  console.log('Could not find experiencesData array.');
}
