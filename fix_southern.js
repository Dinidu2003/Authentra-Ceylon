import fs from 'fs';
const dataPath = './src/data/experiencesData.js';
let content = fs.readFileSync(dataPath, 'utf8');

const tourIndex = content.indexOf('"southern-shores-of-ceylon"');
if (tourIndex !== -1) {
    const piStart = content.indexOf('"packageIncludes": [', tourIndex);
    const piEnd = content.indexOf(']', piStart);
    
    let piContent = content.substring(piStart, piEnd + 1);
    
    if (piContent.includes('"INCLUDED EXPERIENCES"')) {
        let lines = piContent.split('\n');
        let includes = [];
        let activities = [];
        let inActivities = false;
        
        for (let line of lines) {
            if (line.includes('"INCLUDED EXPERIENCES"')) {
                inActivities = true;
                continue;
            }
            if (inActivities) {
                let cleanLine = line.trim();
                if (cleanLine === ']') continue;
                activities.push(line);
            } else {
                includes.push(line);
            }
        }
        
        if (includes.length > 1) {
            let lastInc = includes[includes.length - 1];
            if (lastInc.endsWith(',')) {
                includes[includes.length - 1] = lastInc.substring(0, lastInc.length - 1);
            }
        }
        
        let newContent = includes.join('\n') + '\n    ],\n    "includedActivities": [\n' + activities.join('\n') + '\n    ]';
        
        // Let's also make sure we don't accidentally leave a trailing comma on the last activity if it's the last one
        
        content = content.substring(0, piStart) + newContent + content.substring(piEnd + 1);
        fs.writeFileSync(dataPath, content);
        console.log('Fixed Southern Shores of Ceylon');
    }
}
