import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, CheckCircle2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import styles from './WelcomeSection.module.css';

const WelcomeSection = () => {
  const { t, i18n } = useTranslation();
  const langPrefix = i18n.language === 'en' ? '' : `/${i18n.language}`;

  const features = [
    t('welcome.features.tailor'),
    t('welcome.features.expertise'),
    t('welcome.features.personalized'),
    t('welcome.features.selected'),
    t('welcome.features.trusted'),
    t('welcome.features.detail'),
    t('welcome.features.responsible')
  ];

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.subtitle}>
            <img src="/leaves.jfif" alt="leaf logo" className={styles.subtitleIconImg} style={{ width: '22px', height: '22px', objectFit: 'contain', marginRight: '10px' }} />
            {t('welcome.title')}
          </div>
          
          <h2 className={styles.title}>
            {t('welcome.subtitle')}
          </h2>
          
          <Link to={`${langPrefix}/about`} className={styles.learnMoreLink} style={{ color: 'var(--color-purple)' }}>
            {t('welcome.button')} <ChevronRight size={18} />
          </Link>
          
          <p className={styles.description}>
            {t('welcome.paragraph1')}
          </p>
          
          <p className={styles.description}>
            {t('welcome.paragraph2')}
          </p>
          
          <div className={styles.featuresGrid}>
            {features.map((feature, idx) => (
              <div key={idx} className={styles.featureItem}>
                <img src="/leaves.jfif" alt="logo bullet" className={styles.featureIconImg} style={{ width: '24px', height: '24px', objectFit: 'contain' }} />
                <span>{feature}</span>
              </div>
            ))}
          </div>
          
          <div className={styles.closingText}>
            {t('welcome.tagline')}
          </div>
        </div>
        
        <div className={styles.imageWrapper}>
          {/* Using a high quality image from the public folder or unsplash that represents Sri Lankan hospitality */}
          <img 
            src="/about2.jpg" 
            alt="Sri Lankan Hospitality" 
            className={styles.image} 
          />
        </div>
      </div>
    </section>
  );
};

export default WelcomeSection;
