import fs from 'fs';

const dataPath = './src/data/experiencesData.js';
let content = fs.readFileSync(dataPath, 'utf8');

const first = content.indexOf('southern-shores-of-ceylon');
const tourIndex = content.indexOf('southern-shores-of-ceylon', first + 10);

if (tourIndex !== -1) {
    const piStart = content.indexOf('"packageIncludes":', tourIndex);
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
                continue; // skip the INCLUDED EXPERIENCES line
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
        
        content = content.substring(0, piStart) + newContent + content.substring(piEnd + 1);
        fs.writeFileSync(dataPath, content);
        console.log('Fixed Southern Shores of Ceylon');
    } else {
        console.log('Not found INCLUDED EXPERIENCES inside packageIncludes');
    }
}
