import fs from 'fs';

const destDataPath = 'src/data/destinationsData.js';
const expDataPath = 'src/data/experiencesData.js';

let destIds = [];
let expIds = [];

// Read and parse destinationsData
if (fs.existsSync(destDataPath)) {
    const destFile = fs.readFileSync(destDataPath, 'utf8');
    // Extract region names
    const regex = /"region":\s*"([^"]+)"/g;
    let match;
    while ((match = regex.exec(destFile)) !== null) {
        destIds.push(match[1].toLowerCase().replace(/\s+/g, '-'));
    }
}

// Read and parse experiencesData
if (fs.existsSync(expDataPath)) {
    const expFile = fs.readFileSync(expDataPath, 'utf8');
    // To only get category IDs, let's extract the experienceCategories array
    const catBlockMatch = expFile.match(/export const experienceCategories\s*=\s*\[([\s\S]*?)\];/);
    if (catBlockMatch) {
        const catBlock = catBlockMatch[1];
        // We only want the top-level IDs, but matching all IDs in this block is still too many (it includes tour IDs).
        // Let's look for {"id": "something" right after the array start or after a comma.
        // But since this is standard JSON-like structure, we can just look for "id": "..." that has 4 spaces of indentation.
        // A safer way: evaluate it.
        const codeToEval = expFile.replace(/export const/g, 'const') + '\nreturn experienceCategories;';
        try {
            const getCategories = new Function(codeToEval);
            const categories = getCategories();
            expIds = categories.map(c => c.id);
        } catch(e) {
            console.error("Eval failed, falling back to regex");
            // regex fallback: find `"id": "..."` followed by `"title"`
            const regex = /"id":\s*"([^"]+)",\s*"title":/g;
            let match;
            while ((match = regex.exec(catBlock)) !== null) {
                // Tour titles might also exist, but categories have specific numbering maybe?
                // Let's just push them. Wait, tours also have "title".
                // In experiencesData, Categories have an "image" and "tours".
                expIds.push(match[1]);
            }
        }
    }
}

destIds = [...new Set(destIds)];
expIds = [...new Set(expIds)];

console.log("Dest IDs:", destIds.length, destIds.slice(0, 3));
console.log("Exp IDs:", expIds.length, expIds.slice(0, 3));

const pages = [
  '',
  '/about',
  '/destinations',
  '/journey',
  '/plan-tour',
  '/contact'
];
destIds.forEach(id => pages.push('/destination/' + id));
expIds.forEach(id => pages.push('/experience/' + id));

const langs = ['', '/fr', '/de', '/it'];
const today = new Date().toISOString().split('T')[0];

let sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';

for (const page of pages) {
  for (const lang of langs) {
    const loc = 'https://authentraceylon.com' + lang + page;
    sitemap += '  <url>\n    <loc>' + loc + '</loc>\n    <lastmod>' + today + '</lastmod>\n';
    for (const altLang of langs) {
        const altLoc = 'https://authentraceylon.com' + altLang + page;
        const hreflang = altLang ? altLang.substring(1) : 'en';
        sitemap += '    <xhtml:link rel="alternate" hreflang="' + hreflang + '" href="' + altLoc + '"/>\n';
    }
    sitemap += '    <xhtml:link rel="alternate" hreflang="x-default" href="https://authentraceylon.com' + page + '"/>\n';
    sitemap += '  </url>\n';
  }
}
sitemap += '</urlset>';

fs.writeFileSync('public/sitemap.xml', sitemap);
console.log("Total entries:", pages.length * langs.length);
