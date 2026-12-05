import React, { useEffect, Suspense, lazy } from 'react';
const Home = lazy(() => import('./pages/Home/Home'));
const About = lazy(() => import('./pages/About/About'));
const Experiences = lazy(() => import('./pages/Experiences/Experiences'));
const Journey = lazy(() => import('./pages/Journey/Journey'));
const Contact = lazy(() => import('./pages/Contact/Contact'));
const PlanTour = lazy(() => import('./pages/PlanTour/PlanTour'));
const JourneyDetails = lazy(() => import('./pages/JourneyDetails/JourneyDetails'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy/PrivacyPolicy'));
const TermsConditions = lazy(() => import('./pages/TermsConditions/TermsConditions'));
const NotFound = lazy(() => import('./pages/NotFound/NotFound'));
import { Routes, Route, useLocation, Outlet } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import SEO from './components/SEO/SEO';

// Placeholder Pages
// Details Pages

const LangUpdater = ({ lang }) => {
  const { i18n } = useTranslation();
  useEffect(() => {
    if (i18n.language !== lang) {
      i18n.changeLanguage(lang);
    }
  }, [lang, i18n]);
  return <Outlet />;
};

function App() {
  const location = useLocation();

  const appRoutes = (
    <>
      <Route index element={<Home />} />
      <Route path="about" element={<About />} />
      <Route path="experiences" element={<Experiences />} />
      <Route path="journey" element={<Journey />} />
      <Route path="plan-tour" element={<PlanTour />} />
      <Route path="contact" element={<Contact />} />
      <Route path="journey/:id" element={<JourneyDetails />} />
      <Route path="privacy-policy" element={<PrivacyPolicy />} />
      <Route path="terms-conditions" element={<TermsConditions />} />
      <Route path="*" element={<NotFound />} />
    </>
  );

  return (
    <>
      <SEO />
      <Navbar />
      <AnimatePresence mode="wait" onExitComplete={() => {
        if (window.location.hash) {
          const id = window.location.hash.substring(1);
          let attempts = 0;
          const scrollInterval = setInterval(() => {
            const element = document.getElementById(id);
            if (element) {
              element.scrollIntoView({ behavior: 'smooth' });
              clearInterval(scrollInterval);
            }
            attempts++;
            if (attempts > 10) clearInterval(scrollInterval);
          }, 100);
        } else {
          window.scrollTo(0, 0);
        }
      }}>
        {(() => {
          const pathSegments = location.pathname.split('/').filter(Boolean);
          const hasLang = pathSegments.length > 0 && ['en', 'fr', 'de', 'it'].includes(pathSegments[0]);
          const pathWithoutLang = hasLang ? '/' + pathSegments.slice(1).join('/') : location.pathname;
          const routeKey = pathWithoutLang || '/';
          return (
            <Suspense fallback={<div style={{ height: "100vh", display: "flex", justifyContent: "center", alignItems: "center" }}>Loading...</div>}>
              <Routes location={location} key={routeKey}>
                {['en', 'fr', 'de', 'it'].map((lang) => (
                  <Route
                    key={lang}
                    path={lang === 'en' ? '/' : `/${lang}`}
                    element={<LangUpdater lang={lang} />}
                  >
                    {appRoutes}
                  </Route>
                ))}
              </Routes>
            </Suspense>
          );
        })()}
      </AnimatePresence>
      <Footer />
    </>
  );
}

export default App;
