const fs = require('fs');

// 1. Fix SEO.jsx (domain and dynamic schema)
let seoPath = 'src/components/SEO/SEO.jsx';
let seoContent = fs.readFileSync(seoPath, 'utf8');
seoContent = seoContent.replace("const baseUrl = 'https://www.authentraceylon.com';", "const baseUrl = 'https://authentraceylon.com';");
seoContent = seoContent.replace('const SEO = ({ title, description }) => {', 'const SEO = ({ title, description, schemaType }) => {');
seoContent = seoContent.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, "{schemaType === 'TravelAgency' && (\n      <script type=\"application/ld+json\">\n        {`\n          {\n            \"@context\": \"https://schema.org\",\n            \"@type\": \"TravelAgency\",\n            \"name\": \"Authentra Ceylon\",\n            \"url\": \"https://authentraceylon.com\",\n            \"logo\": \"https://authentraceylon.com/logo1.jpeg\",\n            \"description\": \"Sri Lanka Tailor-Made Tours & Luxury Travel\",\n            \"email\": \"info@authentraceylon.com\"\n          }\n        `}\n      </script>\n      )}");
fs.writeFileSync(seoPath, seoContent);

// 2. Add TravelAgency schema only to Home.jsx
let homePath = 'src/pages/Home/Home.jsx';
let homeContent = fs.readFileSync(homePath, 'utf8');
homeContent = homeContent.replace('<SEO title="Sri Lanka Tailor-Made Tours & Luxury Travel" description="Discover the soul of Sri Lanka with Authentra Ceylon. We offer tailor-made journeys, luxury travel, and unforgettable cultural experiences." />', '<SEO title="Sri Lanka Tailor-Made Tours & Luxury Travel" description="Discover the soul of Sri Lanka with Authentra Ceylon. We offer tailor-made journeys, luxury travel, and unforgettable cultural experiences." schemaType="TravelAgency" />');
fs.writeFileSync(homePath, homeContent);

// 3. Fix H1 Duplication in Hero.jsx
let heroPath = 'src/components/Hero/Hero.jsx';
let heroContent = fs.readFileSync(heroPath, 'utf8');
heroContent = heroContent.replace('<motion.h1\\n            className={styles.mobileTitle}', '<motion.div\\n            role="heading"\\n            aria-level="1"\\n            className={styles.mobileTitle}');
heroContent = heroContent.replace('</motion.h1>\\n        )}', '</motion.div>\\n        )}');
fs.writeFileSync(heroPath, heroContent);

// 4. Create NotFound.jsx
const notFoundPath = 'src/pages/NotFound/NotFound.jsx';
if (!fs.existsSync('src/pages/NotFound')) {
    fs.mkdirSync('src/pages/NotFound', { recursive: true });
}
const notFoundCode = "import React from 'react';\nimport { Link } from 'react-router-dom';\nimport SEO from '../../components/SEO/SEO';\nimport Button from '../../components/Button/Button';\nimport PageTransition from '../../components/PageTransition/PageTransition';\n\nconst NotFound = () => {\n  return (\n    <PageTransition>\n      <div style={{ padding: '150px 20px', textAlign: 'center', minHeight: '70vh' }}>\n        <SEO title=\"Page Not Found | Authentra Ceylon\" description=\"The page you are looking for does not exist.\" />\n        <h1 style={{ fontSize: '3rem', marginBottom: '20px' }}>404 - Page Not Found</h1>\n        <p style={{ fontSize: '1.2rem', marginBottom: '30px', color: 'var(--color-text)' }}>Sorry, the page you are looking for doesn't exist or has been moved.</p>\n        <Link to=\"/\" style={{ textDecoration: 'none' }}><Button variant=\"primary\">Return to Homepage</Button></Link>\n      </div>\n    </PageTransition>\n  );\n};\n\nexport default NotFound;";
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

const lazyImports = "import React, { useEffect, Suspense, lazy } from 'react';\nconst Home = lazy(() => import('./pages/Home/Home'));\nconst About = lazy(() => import('./pages/About/About'));\nconst Destinations = lazy(() => import('./pages/Destinations/Destinations'));\nconst Journey = lazy(() => import('./pages/Journey/Journey'));\nconst Contact = lazy(() => import('./pages/Contact/Contact'));\nconst PlanTour = lazy(() => import('./pages/PlanTour/PlanTour'));\nconst DestinationDetails = lazy(() => import('./pages/DestinationDetails/DestinationDetails'));\nconst ExperienceDetails = lazy(() => import('./pages/ExperienceDetails/ExperienceDetails'));\nconst NotFound = lazy(() => import('./pages/NotFound/NotFound'));";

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
    destDetContent = destDetContent.replace('<PageTransition>', "<PageTransition>\n      <SEO title={`${data.title} | Sri Lanka Travel | Authentra Ceylon`} description={`Explore ${data.title} with Authentra Ceylon. ${(data.description || '').substring(0, 120)}...`} />");
    fs.writeFileSync(destDetPath, destDetContent);
}

// 7. Dynamic SEO for ExperienceDetails
let expDetPath = 'src/pages/ExperienceDetails/ExperienceDetails.jsx';
let expDetContent = fs.readFileSync(expDetPath, 'utf8');
if (!expDetContent.includes('import SEO from')) {
    expDetContent = "import SEO from '../../components/SEO/SEO';\n" + expDetContent;
    expDetContent = expDetContent.replace('<PageTransition>', "<PageTransition>\n      <SEO title={`${activeTourDetails.title} | Sri Lanka Journey | Authentra Ceylon`} description={`${(activeTourDetails.description || '').substring(0, 150)}...`} />");
    fs.writeFileSync(expDetPath, expDetContent);
}

// 8. Image Loading Lazy (Cards)
let destCardPath = 'src/components/Cards/Cards.jsx';
if (fs.existsSync(destCardPath)) {
    let cardContent = fs.readFileSync(destCardPath, 'utf8');
    cardContent = cardContent.replace(/<img /g, '<img loading="lazy" ');
    fs.writeFileSync(destCardPath, cardContent);
}

console.log("All React code fixes applied successfully.");
