const fs = require('fs');
const path = require('path');

// 1. Fix SEO.jsx (domain and dynamic schema)
let seoPath = 'src/components/SEO/SEO.jsx';
let seoContent = fs.readFileSync(seoPath, 'utf8');

// Change www to non-www
seoContent = seoContent.replace("const baseUrl = 'https://www.authentraceylon.com';", "const baseUrl = 'https://authentraceylon.com';");

// Allow dynamic schema and support new props
seoContent = seoContent.replace('const SEO = ({ title, description }) => {', 'const SEO = ({ title, description, schemaType }) => {');

// Remove hardcoded TravelAgency schema from SEO.jsx completely so we can inject conditionally
seoContent = seoContent.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `{schemaType === 'TravelAgency' && (
      <script type="application/ld+json">
        {\`
          {
            "@context": "https://schema.org",
            "@type": "TravelAgency",
            "name": "Authentra Ceylon",
            "url": "https://authentraceylon.com",
            "logo": "https://authentraceylon.com/logo1.jpeg",
            "description": "Sri Lanka Tailor-Made Tours & Luxury Travel",
            "email": "info@authentraceylon.com"
          }
        \`}
      </script>
      )}`);

fs.writeFileSync(seoPath, seoContent);

// 2. Add TravelAgency schema only to Home.jsx
let homePath = 'src/pages/Home/Home.jsx';
let homeContent = fs.readFileSync(homePath, 'utf8');
homeContent = homeContent.replace('<SEO title="Sri Lanka Tailor-Made Tours & Luxury Travel" description="Discover the soul of Sri Lanka with Authentra Ceylon. We offer tailor-made journeys, luxury travel, and unforgettable cultural experiences." />', '<SEO title="Sri Lanka Tailor-Made Tours & Luxury Travel" description="Discover the soul of Sri Lanka with Authentra Ceylon. We offer tailor-made journeys, luxury travel, and unforgettable cultural experiences." schemaType="TravelAgency" />');
fs.writeFileSync(homePath, homeContent);

// 3. Fix H1 Duplication in Hero.jsx
let heroPath = 'src/components/Hero/Hero.jsx';
let heroContent = fs.readFileSync(heroPath, 'utf8');
heroContent = heroContent.replace('<motion.h1\n            className={styles.mobileTitle}', '<motion.div\n            role="heading"\n            aria-level="1"\n            className={styles.mobileTitle}');
heroContent = heroContent.replace('</motion.h1>\n        )}', '</motion.div>\n        )}');
fs.writeFileSync(heroPath, heroContent);

// 4. Create NotFound.jsx
const notFoundPath = 'src/pages/NotFound/NotFound.jsx';
if (!fs.existsSync('src/pages/NotFound')) {
    fs.mkdirSync('src/pages/NotFound', { recursive: true });
}
const notFoundCode = `import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/SEO/SEO';
import Button from '../../components/Button/Button';
import PageTransition from '../../components/PageTransition/PageTransition';

const NotFound = () => {
  return (
    <PageTransition>
      <div style={{ padding: '150px 20px', textAlign: 'center', minHeight: '70vh' }}>
        <SEO title="Page Not Found | Authentra Ceylon" description="The page you are looking for does not exist." />
        <h1 style={{ fontSize: '3rem', marginBottom: '20px' }}>404 - Page Not Found</h1>
        <p style={{ fontSize: '1.2rem', marginBottom: '30px', color: 'var(--color-text)' }}>Sorry, the page you are looking for doesn't exist or has been moved.</p>
        <Link to="/" style={{ textDecoration: 'none' }}><Button variant="primary">Return to Homepage</Button></Link>
      </div>
    </PageTransition>
  );
};

export default NotFound;`;
fs.writeFileSync(notFoundPath, notFoundCode);

// 5. Update App.jsx with React.lazy and Suspense + NotFound Route
let appPath = 'src/App.jsx';
let appContent = fs.readFileSync(appPath, 'utf8');

const importsToReplace = [
  "import Home from './pages/Home/Home';",
  "import About from './pages/About/About';",
  "import Destinations from './pages/Destinations/Destinations';",
  "import Journey from './pages/Journey/Journey';",
  "import Contact from './pages/Contact/Contact';",
  "import PlanTour from './pages/PlanTour/PlanTour';",
  "import DestinationDetails from './pages/DestinationDetails/DestinationDetails';",
  "import ExperienceDetails from './pages/ExperienceDetails/ExperienceDetails';"
];

const lazyImports = `import React, { useEffect, Suspense, lazy } from 'react';
const Home = lazy(() => import('./pages/Home/Home'));
const About = lazy(() => import('./pages/About/About'));
const Destinations = lazy(() => import('./pages/Destinations/Destinations'));
const Journey = lazy(() => import('./pages/Journey/Journey'));
const Contact = lazy(() => import('./pages/Contact/Contact'));
const PlanTour = lazy(() => import('./pages/PlanTour/PlanTour'));
const DestinationDetails = lazy(() => import('./pages/DestinationDetails/DestinationDetails'));
const ExperienceDetails = lazy(() => import('./pages/ExperienceDetails/ExperienceDetails'));
const NotFound = lazy(() => import('./pages/NotFound/NotFound'));`;

appContent = appContent.replace("import React, { useEffect } from 'react';", lazyImports);
importsToReplace.forEach(imp => {
  appContent = appContent.replace(imp + '\n', '');
});
appContent = appContent.replace(
  '<Route path="experience/:id" element={<ExperienceDetails />} />',
  '<Route path="experience/:id" element={<ExperienceDetails />} />\n      <Route path="*" element={<NotFound />} />'
);

appContent = appContent.replace(
  '{appRoutes}',
  '<Suspense fallback={<div style={{height: "100vh", display: "flex", justifyContent: "center", alignItems: "center"}}>Loading...</div>}>{appRoutes}</Suspense>'
);
fs.writeFileSync(appPath, appContent);

// 6. Dynamic SEO for DestinationDetails
let destDetPath = 'src/pages/DestinationDetails/DestinationDetails.jsx';
let destDetContent = fs.readFileSync(destDetPath, 'utf8');
if (!destDetContent.includes('import SEO from')) {
    destDetContent = "import SEO from '../../components/SEO/SEO';\n" + destDetContent;
    destDetContent = destDetContent.replace('<PageTransition>', `<PageTransition>\n      <SEO title={\`\${data.title} | Sri Lanka Travel | Authentra Ceylon\`} description={\`Explore \${data.title} with Authentra Ceylon. \${(data.description || '').substring(0, 120)}...\`} />`);
    fs.writeFileSync(destDetPath, destDetContent);
}

// 7. Dynamic SEO for ExperienceDetails
let expDetPath = 'src/pages/ExperienceDetails/ExperienceDetails.jsx';
let expDetContent = fs.readFileSync(expDetPath, 'utf8');
if (!expDetContent.includes('import SEO from')) {
    expDetContent = "import SEO from '../../components/SEO/SEO';\n" + expDetContent;
    // activeTourDetails is defined before return
    expDetContent = expDetContent.replace('<PageTransition>', `<PageTransition>\n      <SEO title={\`\${activeTourDetails.title} | Sri Lanka Journey | Authentra Ceylon\`} description={\`\${(activeTourDetails.description || '').substring(0, 150)}...\`} />`);
    fs.writeFileSync(expDetPath, expDetContent);
}

// 8. Rebuild sitemap with dynamic routes
// Note: We're doing a simplified static list here for safety, assuming common IDs since the data is in JS files.
// However, to be fully dynamic we'd read the JS files. For this script, we'll extract using regex.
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

// Ensure unique IDs
destIds = [...new Set(destIds)];
expIds = [...new Set(expIds)].filter(id => id.length > 2); // basic filter

const pages = [
  '',
  '/about',
  '/destinations',
  '/journey',
  '/plan-tour',
  '/contact',
  ...destIds.map(id => \`/destination/\${id}\`),
  ...expIds.map(id => \`/experience/\${id}\`)
];
const langs = ['', '/fr', '/de', '/it'];
const today = new Date().toISOString().split('T')[0];

let sitemap = \`<?xml version="1.0" encoding="UTF-8"?>\\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\\n\`;

for (const page of pages) {
  for (const lang of langs) {
    const loc = \`https://authentraceylon.com\${lang}\${page}\`;
    sitemap += \`  <url>\\n    <loc>\${loc}</loc>\\n    <lastmod>\${today}</lastmod>\\n\`;
    for (const altLang of langs) {
        const altLoc = \`https://authentraceylon.com\${altLang}\${page}\`;
        const hreflang = altLang ? altLang.substring(1) : 'en';
        sitemap += \`    <xhtml:link rel="alternate" hreflang="\${hreflang}" href="\${altLoc}"/>\\n\`;
    }
    sitemap += \`    <xhtml:link rel="alternate" hreflang="x-default" href="https://authentraceylon.com\${page}"/>\\n\`;
    sitemap += \`  </url>\\n\`;
  }
}
sitemap += \`</urlset>\`;
fs.writeFileSync('public/sitemap.xml', sitemap);

console.log("SEO fixes applied successfully.");
