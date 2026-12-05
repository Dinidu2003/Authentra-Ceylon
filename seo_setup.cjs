const fs = require('fs');
const path = require('path');

// 1. Create robots.txt
fs.writeFileSync('public/robots.txt', `User-agent: *
Allow: /
Sitemap: https://authentraceylon.com/sitemap.xml
`);

// 2. Create sitemap.xml
const pages = [
  '',
  '/about',
  '/destinations',
  '/journey',
  '/plan-tour',
  '/contact'
];
const langs = ['', '/fr', '/de', '/it'];
const today = new Date().toISOString().split('T')[0];

let sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n`;

for (const page of pages) {
  for (const lang of langs) {
    const loc = `https://authentraceylon.com${lang}${page}`;
    sitemap += `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n`;
    for (const altLang of langs) {
        const altLoc = `https://authentraceylon.com${altLang}${page}`;
        const hreflang = altLang ? altLang.substring(1) : 'en';
        sitemap += `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${altLoc}"/>\n`;
    }
    sitemap += `    <xhtml:link rel="alternate" hreflang="x-default" href="https://authentraceylon.com${page}"/>\n`;
    sitemap += `  </url>\n`;
  }
}
sitemap += `</urlset>`;
fs.writeFileSync('public/sitemap.xml', sitemap);

// 3. Edit SEO.jsx
let seoContent = fs.readFileSync('src/components/SEO/SEO.jsx', 'utf-8');
if (!seoContent.includes('Organization')) {
seoContent = seoContent.replace('</Helmet>', `
      {/* Social & Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={finalTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content="https://authentraceylon.com/logo1.jpeg" />
      <meta property="og:type" content="website" />
      <meta property="og:image" content="https://authentraceylon.com/logo1.jpeg" />
      <meta property="og:site_name" content="Authentra Ceylon" />

      {/* Structured Data */}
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
    </Helmet>`);
fs.writeFileSync('src/components/SEO/SEO.jsx', seoContent);
}

// 4. Update Pages
const pageUpdates = {
  'src/pages/Home/Home.jsx': { title: "Sri Lanka Tailor-Made Tours & Luxury Travel", desc: "Discover the soul of Sri Lanka with Authentra Ceylon. We offer tailor-made journeys, luxury travel, and unforgettable cultural experiences." },
  'src/pages/About/About.jsx': { title: "About Authentra Ceylon | Sri Lanka Travel Specialists", desc: "Learn about Authentra Ceylon, your premier Sri Lankan travel agency dedicated to creating personalized itineraries and luxury tours." },
  'src/pages/Destinations/Destinations.jsx': { title: "Sri Lanka Destinations | Explore the Island with Authentra Ceylon", desc: "Explore the most breathtaking destinations in Sri Lanka. From ancient ruins to pristine beaches, discover where your next journey takes you." },
  'src/pages/Journey/Journey.jsx': { title: "Sri Lanka Tailor-Made Journeys & Tours | Authentra Ceylon", desc: "Browse our handpicked journeys and tailor-made tours in Sri Lanka, designed for luxury, adventure, and cultural immersion." },
  'src/pages/PlanTour/PlanTour.jsx': { title: "Plan Your Sri Lanka Tour | Tailor-Made Itineraries", desc: "Start planning your perfect Sri Lankan vacation with our expert travel specialists at Authentra Ceylon." },
  'src/pages/Contact/Contact.jsx': { title: "Contact Authentra Ceylon | Sri Lanka Travel Experts", desc: "Get in touch with Authentra Ceylon to plan your luxury journey to Sri Lanka. We are here to help you every step of the way." }
};

for (const [file, meta] of Object.entries(pageUpdates)) {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf-8');
    if (!content.includes('<SEO')) {
      // Find the first main container (PageTransition, div, etc) and inject SEO
      content = content.replace(/(return\s*\(\s*<[^>]+>)/, `$1\n      <SEO title="${meta.title}" description="${meta.desc}" />`);
      
      // Ensure SEO is imported
      if (!content.includes('SEO from')) {
         content = `import SEO from '../../components/SEO/SEO';\n` + content;
      }
      fs.writeFileSync(file, content);
    }
  }
}

console.log("SEO updates complete.");
