import SEO from '../../components/SEO/SEO';
import React from 'react';
import { useTranslation } from 'react-i18next';
import PageTransition from '../../components/PageTransition/PageTransition';
import HeroCarousel from '../../components/HeroCarousel/HeroCarousel';
import WelcomeSection from '../../components/WelcomeSection/WelcomeSection';
import JourneyCategories from '../../components/JourneyCategories/JourneyCategories';
import InteractiveMap from '../../components/InteractiveMap/InteractiveMap';
import DestinationHighlights from '../../components/DestinationHighlights/DestinationHighlights';
import Testimonials from '../../components/Testimonials/Testimonials';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { DestinationCard, JourneyCard, HotelCard } from '../../components/Cards/Cards';
import Button from '../../components/Button/Button';
import styles from './Home.module.css';

const Home = () => {
  const { t, i18n } = useTranslation();
  const currentLangCode = i18n.resolvedLanguage || (i18n.language && i18n.language.split('-')[0]) || 'en';
  const langPrefix = currentLangCode === 'en' ? '' : `/${currentLangCode}`;

  React.useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.substring(1);
      
      // Try multiple times to scroll since the page might still be rendering
      let attempts = 0;
      const scrollInterval = setInterval(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          clearInterval(scrollInterval);
        }
        attempts++;
        if (attempts > 10) {
          clearInterval(scrollInterval); // Stop trying after 1 second (10 * 100ms)
        }
      }, 100);
    }
  }, []);

  return (
    <PageTransition>
      <SEO title="Sri Lanka Tailor-Made Tours & Luxury Travel" description="Discover the soul of Sri Lanka with Authentra Ceylon. We offer tailor-made journeys, luxury travel, and unforgettable cultural experiences." schemaType="TravelAgency" />
      <HeroCarousel />
      <WelcomeSection />
      <JourneyCategories />
      <InteractiveMap />
      <DestinationHighlights />




      {/* Featured Tours Section (Replaces Signature Journeys) */}
      <section className={styles.goBeyondSection}>
        <div className={styles.featuredToursHeader}>
          <h2>{t('home.featured.title')}</h2>
          <p dangerouslySetInnerHTML={{ __html: t('home.featured.subtitle') }}></p>
          <Link to={`${langPrefix}/journey`} className={styles.featuredToursLink}>
            {t('home.featured.viewAll', 'View all journeys')} <ChevronRight size={16} />
          </Link>
        </div>

        <div className={styles.toursGrid}>
          <Link to={`${langPrefix}/journey/cultural-wonders`} className={styles.tourItem}>
            <img src="/journey page/Main Images for tour themes/Cultural Wonders.jpg" alt="The Essence of Ceylon" />
            <div className={styles.tourOverlay}></div>
            <div className={styles.tourLabel}>
              <div className={styles.tourDuration}>{t('home.featured.days7')}</div>
              <h3>{t('home.featured.essenceTitle')}</h3>
              <div className={styles.tourCategory}>
                <img src="/leavesnew.png" alt="logo" style={{width: '34px', height: '34px', objectFit: 'contain', marginRight: '10px'}} />
                {t('home.featured.culturalCategory')}
              </div>
            </div>
          </Link>

          <Link to={`${langPrefix}/journey/wild-escapes`} className={styles.tourItem}>
            <img src="/journey page/Wild Escapes/Into the Wild/new.jpg" alt="Into the Wild" />
            <div className={styles.tourOverlay}></div>
            <div className={styles.tourLabel}>
              <div className={styles.tourDuration}>{t('home.featured.days10')}</div>
              <h3>{t('home.featured.wildTitle')}</h3>
              <div className={styles.tourCategory}>
                <img src="/leavesnew.png" alt="logo" style={{width: '34px', height: '34px', objectFit: 'contain', marginRight: '10px'}} />
                {t('home.featured.wildCategory')}
              </div>
            </div>
          </Link>

          <Link to={`${langPrefix}/journey/island-adventures`} className={styles.tourItem}>
            <img src="/journey page/Main Images for tour themes/Island Adventures.jpg" alt="Adventure Across Ceylon" />
            <div className={styles.tourOverlay}></div>
            <div className={styles.tourLabel}>
              <div className={styles.tourDuration}>{t('home.featured.days13')}</div>
              <h3>{t('home.featured.adventureTitle')}</h3>
              <div className={styles.tourCategory}>
                <img src="/leavesnew.png" alt="logo" style={{width: '34px', height: '34px', objectFit: 'contain', marginRight: '10px'}} />
                {t('home.featured.adventureCategory')}
              </div>
            </div>
          </Link>
        </div>
      </section>

      <Testimonials />

    </PageTransition>
  );
};

export default Home;
