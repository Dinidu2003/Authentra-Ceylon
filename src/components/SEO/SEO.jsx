import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';

const SEO = ({ title, description, schemaType }) => {
  const { i18n } = useTranslation();
  const location = useLocation();
  const currentLang = i18n.language || 'en';

  // Update HTML lang attribute
  useEffect(() => {
    document.documentElement.lang = currentLang;
  }, [currentLang]);

  // Construct base URL for canonical and hreflang
  const baseUrl = 'https://authentraceylon.com';
  
  // Get pathname without language prefix
  const getPathWithoutLang = (path) => {
    const segments = path.split('/').filter(Boolean);
    if (['en', 'fr', 'de', 'it'].includes(segments[0])) {
      return '/' + segments.slice(1).join('/');
    }
    return path;
  };

  const pathWithoutLang = getPathWithoutLang(location.pathname);
  
  const currentUrl = currentLang === 'en' 
    ? `${baseUrl}${pathWithoutLang}`
    : `${baseUrl}/${currentLang}${pathWithoutLang}`;
    
  // Format URLs, handling trailing slashes correctly
  const formattedCurrentUrl = currentUrl.replace(/\/$/, '') || baseUrl;
  const enUrl = `${baseUrl}${pathWithoutLang}`.replace(/\/$/, '') || baseUrl;
  const frUrl = `${baseUrl}/fr${pathWithoutLang}`.replace(/\/$/, '');
  const deUrl = `${baseUrl}/de${pathWithoutLang}`.replace(/\/$/, '');
  const itUrl = `${baseUrl}/it${pathWithoutLang}`.replace(/\/$/, '');

  const defaultTitle = "Authentra Ceylon - Discover Sri Lanka";
  const finalTitle = title ? `${title} | Authentra Ceylon` : defaultTitle;

  return (
    <Helmet>
      <title>{finalTitle}</title>
      {description && <meta name="description" content={description} />}
      
      <link rel="canonical" href={formattedCurrentUrl} />
      
      {/* hreflang tags */}
      <link rel="alternate" hreflang="en" href={enUrl} />
      <link rel="alternate" hreflang="fr" href={frUrl} />
      <link rel="alternate" hreflang="de" href={deUrl} />
      <link rel="alternate" hreflang="it" href={itUrl} />
      <link rel="alternate" hreflang="x-default" href={enUrl} />
      
      {/* Open Graph */}
      <meta property="og:title" content={finalTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={formattedCurrentUrl} />
      <meta property="og:locale" content={currentLang} />
    
      {/* Social & Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={finalTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content="https://authentraceylon.com/logo1.jpeg" />
      <meta property="og:type" content="website" />
      <meta property="og:image" content="https://authentraceylon.com/logo1.jpeg" />
      <meta property="og:site_name" content="Authentra Ceylon" />

      {/* Structured Data */}
      {schemaType === 'TravelAgency' && (
      <script type="application/ld+json">
        {`
          {
            "@context": "https://schema.org",
            "@type": "TravelAgency",
            "name": "Authentra Ceylon",
            "url": "https://authentraceylon.com",
            "logo": "https://authentraceylon.com/logo1.jpeg",
            "description": "Sri Lanka Tailor-Made Tours & Luxury Travel",
            "email": "info@authentraceylon.com",
            "telephone": "+94 77 661 7434",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "291/40 Mandawila Road",
              "addressLocality": "Kesbawa, Piliyandala",
              "postalCode": "10300",
              "addressCountry": "LK"
            }
          }
        `}
      </script>
      )}
    </Helmet>
  );
};

export default SEO;
