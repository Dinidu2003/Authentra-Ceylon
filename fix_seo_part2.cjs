const fs = require('fs');

const destDataPath = 'src/data/destinationsData.js';
const expDataPath = 'src/data/experiencesData.js';
let destIds = [];
let expIds = [];

if (fs.existsSync(destDataPath)) {
    const destFile = fs.readFileSync(destDataPath, 'utf8');
    const matches = destFile.match(/region:\s*['"]([^'"]+)['"]/g);
    if (matches) {
        destIds = matches.map(m => m.replace(/region:\s*['"]/, '').replace(/['"]$/, '').toLowerCase().replace(/\\s+/g, '-'));
    }
}
if (fs.existsSync(expDataPath)) {
    const expFile = fs.readFileSync(expDataPath, 'utf8');
    const matches = expFile.match(/id:\s*['"]([^'"]+)['"]/g);
    if (matches) {
        expIds = matches.map(m => m.replace(/id:\s*['"]/, '').replace(/['"]$/, ''));
    }
}

destIds = [...new Set(destIds)];
expIds = [...new Set(expIds)].filter(id => id.length > 2);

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
console.log("Sitemap generation fixed.");
