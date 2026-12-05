import SEO from '../../components/SEO/SEO';
import React from 'react';
import PageTransition from '../../components/PageTransition/PageTransition';
import Hero from '../../components/Hero/Hero';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import Button from '../../components/Button/Button';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import styles from '../Home/Home.module.css'; // Reusing grid styles for consistency
import aboutStyles from './About.module.css';

const About = () => {
  const { t, i18n } = useTranslation();
  const langPrefix = i18n.language === 'en' ? '' : `/${i18n.language}`;

  return (
    <PageTransition>
      <SEO title="About Authentra Ceylon | Sri Lanka Travel Specialists" description="Learn about Authentra Ceylon, your premier Sri Lankan travel agency dedicated to creating personalized itineraries and luxury tours." />
      <Hero
        title={t('about.hero.title')}
        subtitle={t('about.hero.subtitle')}
        image="/about2.jpg"
        showButtons={true}
        primaryButtonText={t('about.hero.btn1')}
        primaryButtonLink="#our-story"
        secondaryButtonText={t('about.hero.btn2')}
        secondaryButtonLink={`${langPrefix}/#testimonials`}
      />

      {/* 1. Intro Section */}
      <section style={{ padding: '60px 0' }}>
        <div className="container">
          <div className={aboutStyles.grid2}>
            <div className={aboutStyles.textWrapper}>
              <SectionTitle title={t('about.discover.title')} subtitle={t('about.discover.subtitle')} />
              <p className={aboutStyles.leadText}>{t('about.discover.p1')}</p>
              <p className={aboutStyles.standardText}>{t('about.discover.p2')}</p>
              <p className={aboutStyles.standardText}>{t('about.discover.p3')}</p>
              <p className={aboutStyles.standardText}>{t('about.discover.p4')}</p>
              <p className={aboutStyles.quote}>{t('about.discover.quote')}</p>
            </div>
            <div className={aboutStyles.imageWrapper}>
              <img src="/about4.jpg" alt="Sri Lanka Scenic Beauty" className={aboutStyles.directorImage} />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Our Story Section */}
      <section id="our-story" className={styles.lightBg} style={{ padding: '60px 0' }}>
        <div className="container">
          <div className={aboutStyles.grid2}>
            <div className={aboutStyles.imageWrapper}>
              <img src="/about5.jpg" alt="Sri Lankan Tea Plantations" className={aboutStyles.directorImage} />
            </div>
            <div className={aboutStyles.textWrapper}>
              <SectionTitle title={t('about.story.title')} subtitle={t('about.story.subtitle')} />
              <p className={aboutStyles.standardText}>{t('about.story.p1')}</p>
              <p className={aboutStyles.standardText}>{t('about.story.p2')}</p>
              <p className={aboutStyles.standardText}>{t('about.story.p3')}</p>
              <p className={aboutStyles.standardText}>{t('about.story.p4')}</p>
              <p className={aboutStyles.standardText}>{t('about.story.p5')}</p>
              <p className={aboutStyles.quote}>{t('about.story.quote')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Vision & Mission Section */}
      <section id="mission-vision" style={{ padding: '60px 0' }}>
        <div className="container">
          <SectionTitle title={t('about.vision.title')} subtitle={t('about.vision.subtitle')} />

          <div className={aboutStyles.missionVisionGrid}>
            <div className={aboutStyles.card}>
              <h3 className={aboutStyles.cardTitle}>{t('about.vision.vTitle')}</h3>
              <p className={aboutStyles.standardText}>{t('about.vision.vP1')}</p>
              <p className={aboutStyles.standardText}>{t('about.vision.vP2')}</p>
            </div>

            <div className={aboutStyles.card}>
              <h3 className={aboutStyles.cardTitle}>{t('about.vision.mTitle')}</h3>
              <p className={aboutStyles.standardText}>{t('about.vision.mP1')}</p>
            </div>
          </div>

          <div style={{ textAlign: 'center', margin: '40px 0' }}>
            <p className={aboutStyles.standardText} style={{ fontSize: '1.25rem', fontWeight: '500', color: 'var(--color-primary)' }}>{t('about.vision.goal')}</p>
          </div>

          <h4 style={{ fontSize: '1.75rem', marginBottom: '30px', textAlign: 'center', color: 'var(--color-black)' }}>{t('about.vision.commitTitle')}</h4>

          <div className={aboutStyles.commitmentGrid}>
            <div className={aboutStyles.commitmentItem}>
              <strong style={{ fontSize: '1.125rem', color: 'var(--color-primary)', display: 'block', marginBottom: '10px' }}>{t('about.vision.commits.understanding.title')}</strong>
              <p style={{ opacity: 0.8, lineHeight: 1.6 }}>{t('about.vision.commits.understanding.desc')}</p>
            </div>
            <div className={aboutStyles.commitmentItem}>
              <strong style={{ fontSize: '1.125rem', color: 'var(--color-primary)', display: 'block', marginBottom: '10px' }}>{t('about.vision.commits.creating.title')}</strong>
              <p style={{ opacity: 0.8, lineHeight: 1.6 }}>{t('about.vision.commits.creating.desc')}</p>
            </div>
            <div className={aboutStyles.commitmentItem}>
              <strong style={{ fontSize: '1.125rem', color: 'var(--color-primary)', display: 'block', marginBottom: '10px' }}>{t('about.vision.commits.showcasing.title')}</strong>
              <p style={{ opacity: 0.8, lineHeight: 1.6 }}>{t('about.vision.commits.showcasing.desc')}</p>
            </div>
            <div className={aboutStyles.commitmentItem}>
              <strong style={{ fontSize: '1.125rem', color: 'var(--color-primary)', display: 'block', marginBottom: '10px' }}>{t('about.vision.commits.delivering.title')}</strong>
              <p style={{ opacity: 0.8, lineHeight: 1.6 }}>{t('about.vision.commits.delivering.desc')}</p>
            </div>
            <div className={aboutStyles.commitmentItem}>
              <strong style={{ fontSize: '1.125rem', color: 'var(--color-primary)', display: 'block', marginBottom: '10px' }}>{t('about.vision.commits.travelling.title')}</strong>
              <p style={{ opacity: 0.8, lineHeight: 1.6 }}>{t('about.vision.commits.travelling.desc')}</p>
            </div>
            <div className={aboutStyles.commitmentItem}>
              <strong style={{ fontSize: '1.125rem', color: 'var(--color-primary)', display: 'block', marginBottom: '10px' }}>{t('about.vision.commits.improving.title')}</strong>
              <p style={{ opacity: 0.8, lineHeight: 1.6 }}>{t('about.vision.commits.improving.desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Why Authentra Ceylon? */}
      <section id="why-us" className={styles.lightBg} style={{ padding: '60px 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <SectionTitle title={t('about.whyUs.title')} subtitle={t('about.whyUs.subtitle')} />

          <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <p className={aboutStyles.quote} style={{ display: 'inline-block', textAlign: 'center', marginBottom: '40px' }} dangerouslySetInnerHTML={{ __html: t('about.whyUs.quote') }} />

            <p className={aboutStyles.leadText} style={{ marginBottom: '50px' }}>
              {t('about.whyUs.lead')}
            </p>

            <div className={aboutStyles.whyUsList}>
              <div className={aboutStyles.whyUsItem}>
                <div className={aboutStyles.whyUsIcon}>👥</div>
                <div className={aboutStyles.whyUsTitle}>{t('about.whyUs.items.people.title')}</div>
                <div className={aboutStyles.whyUsDesc}>{t('about.whyUs.items.people.desc')}</div>
              </div>
              <div className={aboutStyles.whyUsItem}>
                <div className={aboutStyles.whyUsIcon}>🍽️</div>
                <div className={aboutStyles.whyUsTitle}>{t('about.whyUs.items.flavours.title')}</div>
                <div className={aboutStyles.whyUsDesc}>{t('about.whyUs.items.flavours.desc')}</div>
              </div>
              <div className={aboutStyles.whyUsItem}>
                <div className={aboutStyles.whyUsIcon}>🎭</div>
                <div className={aboutStyles.whyUsTitle}>{t('about.whyUs.items.traditions.title')}</div>
                <div className={aboutStyles.whyUsDesc}>{t('about.whyUs.items.traditions.desc')}</div>
              </div>
              <div className={aboutStyles.whyUsItem}>
                <div className={aboutStyles.whyUsIcon}>🌄</div>
                <div className={aboutStyles.whyUsTitle}>{t('about.whyUs.items.landscapes.title')}</div>
                <div className={aboutStyles.whyUsDesc}>{t('about.whyUs.items.landscapes.desc')}</div>
              </div>
              <div className={aboutStyles.whyUsItem}>
                <div className={aboutStyles.whyUsIcon}>📖</div>
                <div className={aboutStyles.whyUsTitle}>{t('about.whyUs.items.stories.title')}</div>
                <div className={aboutStyles.whyUsDesc}>{t('about.whyUs.items.stories.desc')}</div>
              </div>
              <div className={aboutStyles.whyUsItem}>
                <div className={aboutStyles.whyUsIcon}>🤝</div>
                <div className={aboutStyles.whyUsTitle}>{t('about.whyUs.items.warmth.title')}</div>
                <div className={aboutStyles.whyUsDesc}>{t('about.whyUs.items.warmth.desc')}</div>
              </div>
            </div>

            <p className={aboutStyles.standardText}>
              {t('about.whyUs.footerText1')}<br />
              <strong style={{ fontSize: '1.25rem', color: 'var(--color-primary)' }}>{t('about.whyUs.footerText2')}</strong>
            </p>
          </div>
        </div>
      </section>


      {/* 5. CTA Section */}
      <section className="section-spacing" style={{ backgroundColor: 'var(--color-primary)', color: 'white', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontSize: '2.5rem', marginBottom: '20px', fontWeight: 'bold' }}>
            {t('about.cta.title')}
          </h2>
          <p style={{ fontSize: '1.125rem', opacity: 0.9, marginBottom: '30px', maxWidth: '700px', margin: '0 auto 30px', lineHeight: 1.6 }}>
            {t('about.cta.desc')}
          </p>
          <div style={{ marginBottom: '30px', fontStyle: 'italic', opacity: 0.9 }}>
            <p style={{ marginBottom: '5px' }}>{t('about.cta.quote1')}</p>
            <p>{t('about.cta.quote2')}</p>
          </div>
          <Link to={`${langPrefix}/plan-tour`} style={{ textDecoration: 'none' }}>
            <Button variant="secondary">{t('about.cta.btn')}</Button>
          </Link>
        </div>
      </section>

    </PageTransition>
  );
};

export default About;
