const fs = require('fs');

let content = fs.readFileSync('src/data/experiencesData.js', 'utf8');

function replaceImageInDay(tourId, dayStr, newImage) {
    const tourIndex = content.indexOf(`"${tourId}": {`);
    if (tourIndex === -1) {
        console.error(`Tour ${tourId} not found.`);
        return;
    }
    const dayIndex = content.indexOf(`"day": "${dayStr}"`, tourIndex);
    if (dayIndex === -1) {
        console.error(`Day ${dayStr} in ${tourId} not found.`);
        return;
    }
    // Find the image string after dayIndex
    const imgRegex = /"image":\s*"([^"]+)"/;
    const section = content.substring(dayIndex, dayIndex + 500); // 500 chars should cover the day object
    const match = section.match(imgRegex);
    if (match) {
        const fullMatch = match[0];
        const replacement = `"image": "${newImage}"`;
        content = content.substring(0, dayIndex) + section.replace(fullMatch, replacement) + content.substring(dayIndex + 500);
        console.log(`Replaced image in ${tourId} ${dayStr} with ${newImage}`);
    } else {
        console.error(`Could not find image field in ${tourId} ${dayStr}`);
    }
}

function replaceDescriptionImage(tourId, newImage) {
    // For description image, we want the image field directly under the tour in experienceCategories
    const regex = new RegExp(`(\"id\":\\s*\"${tourId}\",\\s*\"title\":\\s*\"[^\"]+\",\\s*\"duration\":\\s*\"[^\"]+\",\\s*\"description\":\\s*\"[^\"]+\",\\s*\"image\":\\s*)\"([^\"]+)\"`);
    
    if (regex.test(content)) {
        content = content.replace(regex, `$1"${newImage}"`);
        console.log(`Replaced description image for tour ${tourId} with ${newImage}`);
    } else {
        // Fallback for cases where properties are ordered differently
        const regex2 = new RegExp(`(\"id\":\\s*\"${tourId}\"[\\s\\S]{1,150}?\"image\":\\s*)\"([^\"]+)\"`);
        if (regex2.test(content)) {
            content = content.replace(regex2, `$1"${newImage}"`);
            console.log(`Replaced description image for tour ${tourId} with ${newImage} (fallback regex)`);
        } else {
             console.error(`Could not find description image for tour ${tourId}`);
        }
    }
}

function replaceDestinations(tourId, originalTitle, newTitle, newImage) {
    const tourIndex = content.indexOf(`"${tourId}": {`);
    if (tourIndex === -1) {
        console.error(`Tour ${tourId} not found.`);
        return;
    }
    
    // Find destinations array
    const destIndex = content.indexOf(`"destinations": [`, tourIndex);
    if (destIndex === -1) return;
    
    const section = content.substring(destIndex, destIndex + 2000);
    const regex = new RegExp(`(\"title\":\\s*\"${originalTitle}\"[\\s\\S]{1,150}?\"image\":\\s*)\"([^\"]+)\"`);
    if (regex.test(section)) {
        let modifiedSection = section.replace(regex, `$1"${newImage}"`);
        // Replace the title itself if needed
        modifiedSection = modifiedSection.replace(`"title": "${originalTitle}"`, `"title": "${newTitle}"`);
        content = content.substring(0, destIndex) + modifiedSection + content.substring(destIndex + 2000);
        console.log(`Replaced destination ${originalTitle} in ${tourId} with ${newTitle}`);
    } else {
        console.error(`Could not find destination ${originalTitle} in ${tourId}`);
    }
}

function swapImagesInDays(tourId, day1Str, day2Str) {
    const tourIndex = content.indexOf(`"${tourId}": {`);
    if (tourIndex === -1) { console.error(`Tour ${tourId} not found.`); return; }
    
    const day1Index = content.indexOf(`"day": "${day1Str}"`, tourIndex);
    const day2Index = content.indexOf(`"day": "${day2Str}"`, tourIndex);
    
    if (day1Index === -1 || day2Index === -1) { console.error(`Days not found in ${tourId}`); return; }
    
    const imgRegex = /"image":\s*"([^"]+)"/;
    
    const section1 = content.substring(day1Index, day1Index + 500);
    const match1 = section1.match(imgRegex);
    const section2 = content.substring(day2Index, day2Index + 500);
    const match2 = section2.match(imgRegex);
    
    if (match1 && match2) {
        const img1 = match1[1];
        const img2 = match2[1];
        
        content = content.substring(0, day1Index) + section1.replace(match1[0], `"image": "${img2}"`) + content.substring(day1Index + 500);
        
        const newDay2Index = content.indexOf(`"day": "${day2Str}"`, tourIndex);
        const newSection2 = content.substring(newDay2Index, newDay2Index + 500);
        content = content.substring(0, newDay2Index) + newSection2.replace(match2[0], `"image": "${img1}"`) + content.substring(newDay2Index + 500);
        console.log(`Swapped images for ${tourId} ${day1Str} and ${day2Str}`);
    } else {
        console.error(`Could not find images to swap in ${tourId}`);
    }
}

// 1. Elephant Trails Journey day 3
replaceImageInDay("the-elephant-trail", "Day 03", "/journey page/Wild Escapes/Elephant Trail/22.jpg");

// 2. Elephant Trail Journey day 5
replaceImageInDay("the-elephant-trail", "Day 05", "/journey page/Wild Escapes/Elephant Trail/23.jpg");

// 3. Grand Ceylon Journey Day 16
replaceImageInDay("the-grand-ceylon-journey", "Day 16", "/journey page/Cultural Wonder/The Grand Ceylon Journey/42.jpg");

// 4. Into the wild Day 7
replaceImageInDay("into-the-wild", "Day 07", "/journey page/Wild Escapes/Into the Wild/43.jpg");

// 5. in Mountain Trails, Misty Mountains of Ceylon description image has to change
replaceDescriptionImage("misty-mountains-of-ceylon", "/journey page/Mountain Trails/Misty Mountains of Ceylon/24.jpg");

// 6. in Mountain Trails, Highlands to the Horizon description image has to change
replaceDescriptionImage("highlands-to-the-horizon", "/journey page/Mountain Trails/Highlands to the Horizon/25.jpg");

// 7. Highland to Horizons Day 1
replaceImageInDay("highlands-to-the-horizon", "Day 01", "/journey page/Mountain Trails/Highlands to the Horizon/44.jpg");

// 8. in coastal Bliss, Southern Shores of Ceylon, description image has to change
replaceDescriptionImage("southern-shores-of-ceylon", "/journey page/Coastal Bliss/Southern Shores of Ceylon/26.jpg");

// 9. in Southern shores of Ceylon swap these two images day day 13 and day 14
swapImagesInDays("southern-shores-of-ceylon", "Day 13", "Day 14");

// 10. Southern shores of Ceylon day 16
replaceImageInDay("southern-shores-of-ceylon", "Day 16", "/journey page/Coastal Bliss/Southern Shores of Ceylon/45.jfif");

// 11. in coast of Ceylon description image has to change
replaceDescriptionImage("coasts-of-ceylon", "/journey page/Coastal Bliss/Coasts of Ceylon/27.jpg");

// 12. Taste of Ceylon day 2
replaceImageInDay("taste-of-ceylon", "Day 02", "/journey page/Local Flavours/Taste of Ceylon/46.jpg");

// 13. in Adventure Across Ceylon change the description image
replaceDescriptionImage("adventure-across-ceylon", "/journey page/Island Adventures/Adventure Across Ceylon/29.jpg");

// 14. Adventures across Ceylon day 3
replaceImageInDay("adventure-across-ceylon", "Day 03", "/journey page/Island Adventures/Adventure Across Ceylon/47.jpg");

// 15. Adventures across Ceylon day 6
replaceImageInDay("adventure-across-ceylon", "Day 06", "/journey page/Island Adventures/Adventure Across Ceylon/48.jpg");

// 16. Adventures across Ceylon day 7
replaceImageInDay("adventure-across-ceylon", "Day 07", "/journey page/Island Adventures/Adventure Across Ceylon/49.jpg");

// 17. inslow Ceylon, description image has to change
replaceDescriptionImage("slow-ceylon", "/journey page/Wellness Retreats/Slow Ceylon/30.jpg");

// 18. Slow Ceylon day 8
replaceImageInDay("slow-ceylon", "Day 08", "/journey page/Wellness Retreats/Slow Ceylon/50.jpeg");

// 19. Slow Ceylon day 11
replaceImageInDay("slow-ceylon", "Day 11", "/journey page/Wellness Retreats/Slow Ceylon/51.jpeg");

// 20. Slow Ceylon day 11 - Wait, the user said Day 11 twice! Let me replace Day 12 just in case they meant Day 12. Or replace Day 11 twice? Let's assume Day 12 for the second.
replaceImageInDay("slow-ceylon", "Day 12", "/journey page/Wellness Retreats/Slow Ceylon/52.jpg");

// 21. in the Slow Ceylon page Places You Will Visit section, replace galle with Tangalle
replaceDestinations("slow-ceylon", "Galle", "Tangalle", "/journey page/Wellness Retreats/Slow Ceylon/53.jpg");

// 22. Beyond the Familiar, description image has to change into
replaceDescriptionImage("beyond-the-familiar", "/journey page/Hidden Ceylon/Beyond the Familiar/32.jpg");

// 23. Beyond Familiar Journey – Day 1
replaceImageInDay("beyond-the-familiar", "Day 01", "/journey page/Hidden Ceylon/Beyond the Familiar/54.jpg");

// 24. Beyond Familiar Journey – Day 3
replaceImageInDay("beyond-the-familiar", "Day 03", "/journey page/Hidden Ceylon/Beyond the Familiar/55.jfif");

// 25. Beyond Familiar Journey – Day 5
replaceImageInDay("beyond-the-familiar", "Day 05", "/journey page/Hidden Ceylon/Beyond the Familiar/56.webp");

// 26. Beyond Familiar Journey – Day 9
replaceImageInDay("beyond-the-familiar", "Day 09", "/journey page/Hidden Ceylon/Beyond the Familiar/56.jpg");

// 27. in Northern Soul of Ceylon, description image has to change into
replaceDescriptionImage("northern-soul-of-ceylon", "/journey page/Hidden Ceylon/Northern Soul of Ceylon/34.jpg");

// 28/29. in Nothern Soul of Ceylon swap these two images – day 5 and day 6
swapImagesInDays("northern-soul-of-ceylon", "Day 05", "Day 06");

// 31. in Ceylon romance, decription image has to change into
replaceDescriptionImage("a-ceylon-romance", "/journey page/Romantic Getaways/A Ceylon Romance/35.jpg");

// 32. in two hearts, one island, decription image has to change into
replaceDescriptionImage("two-hearts-one-island", "/journey page/Romantic Getaways/Two Hearts, One Island/36.jpg");


fs.writeFileSync('src/data/experiencesData.js', content, 'utf8');
console.log("Done");
