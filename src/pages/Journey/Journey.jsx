import SEO from '../../components/SEO/SEO';
import React from 'react';
import PageTransition from '../../components/PageTransition/PageTransition';
import Hero from '../../components/Hero/Hero';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import { JourneyCard } from '../../components/Cards/Cards';
import styles from '../Home/Home.module.css';
import { experienceCategories } from '../../data/experiencesData';
import { useTranslation } from 'react-i18next';

const Journey = () => {
  const { t, i18n } = useTranslation();
  const langPrefix = i18n.language === 'en' ? '' : `/${i18n.language}`;
  return (
    <PageTransition>
      <SEO title="Sri Lanka Tailor-Made Journeys & Tours | Authentra Ceylon" description="Browse our handpicked journeys and tailor-made tours in Sri Lanka, designed for luxury, adventure, and cultural immersion." />
      <Hero
        title={t('journeyPage.hero.title', { defaultValue: 'Journeys' })}
        subtitle={t('journeyPage.hero.subtitle', { defaultValue: 'Embark on meticulously crafted itineraries designed to showcase the very best of Sri Lanka in absolute luxury.' })}
        image="/footer1.jpg"
        isMainHome={false}
        showButtons={true}
        primaryButtonText={t('journeyPage.hero.btn', { defaultValue: 'Start Your Journey' })}
        primaryButtonLink={`${langPrefix}/plan-tour`}
        secondaryButtonText={null}
      />

      <section id="journeys" className="section-spacing">
        <div className="container">
          <SectionTitle
            title={t('journeyPage.explore.title', { defaultValue: 'Choose Your Journey' })}
            subtitle={t('journeyPage.explore.subtitle', { defaultValue: 'Explore our 10 curated themes' })}
          />
          <div className={styles.grid3}>
            {experienceCategories.map((category, index) => {
              const transData = t(`journeyCategories.categories.${category.id}`, { defaultValue: category.title });
              return (
                <JourneyCard
                  key={category.id}
                  image={category.image}
                  duration={`${category.tours.length} ${category.tours.length === 1 ? 'Journey' : 'Journeys'}`}
                  title={transData}
                  description={t('journeyPage.explore.cardDesc', { defaultValue: `Discover perfectly curated journeys under the ${category.title.substring(4)} theme.`, theme: transData })}
                  delay={index * 0.1}
                  linkId={category.id}
                />
              );
            })}
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Journey;
