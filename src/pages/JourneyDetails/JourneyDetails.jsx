import SEO from '../../components/SEO/SEO';
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, Check, X, Star, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '../../components/PageTransition/PageTransition';
import Hero from '../../components/Hero/Hero';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import Button from '../../components/Button/Button';
import { DestinationCard, JourneyCard } from '../../components/Cards/Cards';
import { useTranslation } from 'react-i18next';
import styles from './JourneyDetails.module.css';
import { experienceCategories, experienceDetails } from '../../data/experiencesData';

const ItineraryDay = ({ day, title, description, image }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className={styles.faqItem}>
      <div className={styles.faqQuestion} onClick={() => setIsOpen(!isOpen)}>
        <div>
          <span style={{ color: 'var(--color-primary)', marginRight: '8px' }}>Day {day}:</span> {title}
        </div>
        {isOpen ? <ChevronUp className={styles.icon} /> : <ChevronDown className={styles.icon} />}
      </div>
      {isOpen && (
        <div className={styles.faqAnswer}>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start', flexDirection: 'column' }}>
            {image && (
              <img src={image} alt={`Day ${day} - ${title}`} loading="lazy" style={{ width: '100%', maxHeight: '400px', objectFit: 'cover', borderRadius: '12px', marginBottom: '15px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }} />
            )}
            <p style={{ lineHeight: '1.8', textAlign: 'justify' }}>{description}</p>
          </div>
        </div>
      )}
    </div>
  );
};

const defaultData = {
  title: 'Luxury Journey',
  subtitle: 'A curated experience designed just for you.',
  image: 'https://images.unsplash.com/photo-1533614725357-1bf605e54d89?q=80&w=2874&auto=format&fit=crop',
  duration: 'Custom Duration',
  price: 'On Request',
  description: 'Experience the finest that Sri Lanka has to offer. Whether you are looking for a romantic honeymoon, a family adventure, or a wellness retreat, our tailor-made journeys ensure absolute perfection in every detail.',
  itinerary: [
    { day: 1, title: 'Arrival & Welcome', description: 'Welcome to Sri Lanka. Transfer to your initial luxury accommodation.' },
    { day: 2, title: 'Discovery Begins', description: 'Begin your curated journey exploring the highlights of your chosen region.' }
  ],
  destinations: [
    { image: 'https://images.unsplash.com/photo-1546708973-c603b7a5a8bd?q=80&w=2938&auto=format&fit=crop', location: 'Custom Location', description: 'Hand-picked destinations tailored to your interests.' }
  ],
  similarJourneys: []
};

const JourneyDetails = () => {
  const { id: categoryId } = useParams();
  const { t, i18n } = useTranslation();
  const langPrefix = i18n.language === 'en' ? '' : `/${i18n.language}`;
  
  const categoryBase = experienceCategories.find(c => c.id === categoryId);
  const transCat = categoryBase ? t(`experienceCategories.${categoryBase.id}`, { returnObjects: true }) : null;
  
  const category = categoryBase ? {
    ...categoryBase,
    title: transCat?.title || categoryBase.title,
    tours: categoryBase.tours.map((tour, idx) => ({
      ...tour,
      title: transCat?.tours?.[idx]?.title || tour.title,
      description: transCat?.tours?.[idx]?.description || tour.description,
      duration: transCat?.tours?.[idx]?.duration || tour.duration
    }))
  } : null;

  const [activeTourId, setActiveTourId] = useState(null);

  useEffect(() => {
    if (categoryBase && categoryBase.tours.length > 0) {
      setActiveTourId(categoryBase.tours[0].id);
      window.scrollTo(0, 0);
    }
  }, [categoryId]);

  if (!category) {
    return (
      <div style={{ paddingTop: '150px', textAlign: 'center', minHeight: '60vh' }}>
        <h2>Category Not Found</h2>
        <Link to={`${langPrefix}/journey`}><Button variant="primary">Back to Journeys</Button></Link>
      </div>
    );
  }

  const transTourRaw = activeTourId ? t(`experienceDetails.${activeTourId}`, { returnObjects: true }) : null;
  const transTour = typeof transTourRaw === 'object' && transTourRaw !== null ? transTourRaw : {};
  const baseTour = experienceDetails[activeTourId];

  // Fallback to default data if the detailed tour data is not yet available in experienceDetails object
  const activeTourDetails = baseTour ? {
    ...defaultData,
    title: transTour.title || baseTour.title || defaultData.title,
    subtitle: transTour.subtitle || baseTour.subtitle || defaultData.subtitle,
    duration: transTour.duration || baseTour.duration || defaultData.duration,
    price: (transTour.price && transTour.price !== 'On Request' ? transTour.price : baseTour.price) || defaultData.price,
    description: transTour.description || baseTour.description || defaultData.description,
    image: baseTour.image || defaultData.image,
    itinerary: (baseTour.itinerary || []).map((it, idx) => ({
      ...it,
      title: transTour.itinerary?.[idx]?.title || it.title,
      description: transTour.itinerary?.[idx]?.description || it.description
    })),
    destinations: (baseTour.destinations || []).map((d, idx) => ({
      ...d,
      location: transTour.destinations?.[idx]?.location || d.location,
      description: transTour.destinations?.[idx]?.description || d.description
    })),
    similarJourneys: baseTour.similarJourneys || [],
    signatureExperiences: transTour.signatureExperiences || baseTour.signatureExperiences || [],
    packageIncludes: transTour.packageIncludes || baseTour.packageIncludes || [],
    includedActivities: transTour.includedActivities || baseTour.includedActivities || [],
    notIncluded: transTour.notIncluded || baseTour.notIncluded || []
  } : {
    ...defaultData,
    title: category.tours.find(t => t.id === activeTourId)?.title || t('experiences.default.title', { defaultValue: 'Journey Details' }),
    duration: category.tours.find(t => t.id === activeTourId)?.duration || t('experiences.default.duration', { defaultValue: 'Custom' }),
    description: category.tours.find(t => t.id === activeTourId)?.description || t('experiences.default.description', { defaultValue: defaultData.description }),
    image: category.tours.find(t => t.id === activeTourId)?.image || category.image
  };

  return (
    <PageTransition>
      <SEO title={`${activeTourDetails.title} | Sri Lanka Journey | Authentra Ceylon`} description={`${(activeTourDetails.description || '').substring(0, 150)}...`} />
      {/* 1. Hero / Experience Description */}
      <Hero
        title={category.title.replace(/^\d+\.\s*/, '')}
        subtitle={t('experiences.hero.subtitle', { defaultValue: 'Explore our meticulously crafted itineraries under this theme.' })}
        image={category.image}
        isMainHome={false}
      />

      {/* 2. Tab Navigation Menu */}
      <div style={{ backgroundColor: '#fff', borderBottom: '1px solid #eaeaea', position: 'sticky', top: '70px', zIndex: 10 }}>
        <div className="container">
          <div style={{ display: 'flex', gap: '15px', overflowX: 'auto', padding: '20px 0', scrollbarWidth: 'none', msOverflowStyle: 'none', justifyContent: 'center' }}>
            {category.tours.map(tour => (
              <button
                key={tour.id}
                onClick={() => setActiveTourId(tour.id)}
                style={{
                  padding: '12px 28px',
                  borderRadius: '30px',
                  border: activeTourId === tour.id ? 'none' : '1px solid #ddd',
                  backgroundColor: activeTourId === tour.id ? 'var(--color-primary)' : '#fff',
                  color: activeTourId === tour.id ? '#fff' : '#555',
                  fontSize: '1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.3s ease'
                }}
              >
                {tour.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTourId && (
          <motion.div
            key={activeTourId}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            {/* 3. Overview */}
            <section style={{ padding: '40px 0' }}>
              <div className="container">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  style={{ marginBottom: '1.5rem' }}
                >
                  <Link to={`${langPrefix}/journey`} style={{ textDecoration: 'none' }}>
                    <Button variant="primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                      <ArrowLeft size={20} />
                      {t('experiences.backToJourneys', { defaultValue: 'Back to Journeys' })}
                    </Button>
                  </Link>
                </motion.div>
                <SectionTitle title={activeTourDetails.title} subtitle={activeTourDetails.duration} />
                <div className={styles.contentGrid}>
                  <div className={styles.textContent}>
                    <p className={styles.description} style={{ fontSize: '1.125rem', lineHeight: '1.8' }}>
                      {activeTourDetails.description}
                    </p>
                    <div style={{ marginTop: '30px' }}>
                      <p style={{ fontSize: '1.25rem', marginBottom: '4px' }}>
                        <strong>{t('experiences.overview.startingFrom', { defaultValue: 'Starting from:' })}</strong> {activeTourDetails.price}
                      </p>
                      <p style={{ fontSize: '0.9rem', color: 'var(--color-text-light)', marginBottom: '15px' }}>
                        {categoryId === 'family-journeys' ? t('experiences.overview.quadOccupancy', { defaultValue: '(based on quadruple occupancy)' }) : t('experiences.overview.doubleOccupancy', { defaultValue: '(based on double occupancy)' })}
                      </p>
                      <Link to={`${langPrefix}/plan-tour`} style={{ textDecoration: 'none' }}>
                        <Button variant="primary">{t('experiences.overview.enquire', { defaultValue: 'Enquire Now' })}</Button>
                      </Link>
                    </div>
                  </div>
                  <div className={styles.imageGallery}>
                    <img src={activeTourDetails.image} alt={activeTourDetails.title} className={styles.mainImage} />
                  </div>
                </div>
              </div>
            </section>

            {/* 4. Day by Day Itinerary */}
            <section style={{ padding: '40px 0', backgroundColor: '#f9f9f9' }}>
              <div className="container">
                <SectionTitle title={t('experiences.itinerary.title', { defaultValue: 'Itinerary' })} subtitle={t('experiences.itinerary.subtitle', { defaultValue: 'Day by Day' })} />
                <div className={styles.faqContainer}>
                  {activeTourDetails.itinerary.map((dayData, idx) => (
                    <ItineraryDay
                      key={idx}
                      day={dayData.day}
                      title={dayData.title}
                      description={dayData.description}
                      image={dayData.image}
                    />
                  ))}
                </div>
              </div>
            </section>

            {/* 5. Destinations You Will Visit */}
            {activeTourDetails.destinations && activeTourDetails.destinations.length > 0 && (
              <section style={{ padding: '40px 0' }}>
                <div className="container">
                  <SectionTitle title={t('experiences.destinations.title', { defaultValue: 'Destinations' })} subtitle={t('experiences.destinations.subtitle', { defaultValue: 'Places You Will Visit' })} />
                  <div className={styles.cardGrid} style={activeTourDetails.destinations.length < 3 ? { display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '30px' } : {}}>
                    {activeTourDetails.destinations.map((dest, idx) => (
                      <div key={idx} style={activeTourDetails.destinations.length < 3 ? { flex: '1 1 350px', maxWidth: '450px' } : {}}>
                        <DestinationCard 
                          {...dest} 
                          image={dest.image ? dest.image.replace('/Destinations/', '/Experiences Images/') : dest.image}
                          delay={idx * 0.1} 
                          hideButton={true} 
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* 6. Package Details */}
            {(activeTourDetails.signatureExperiences?.length > 0 || activeTourDetails.packageIncludes?.length > 0) && (
              <section style={{ padding: '40px 0', backgroundColor: '#fdfbf7' }}>
                <div className="container">
                  <SectionTitle title={t('experiences.package.title', { defaultValue: 'Package Details' })} subtitle={t('experiences.package.subtitle', { defaultValue: "What's included in your journey" })} />

                  {/* Signature Experiences */}
                  {activeTourDetails.signatureExperiences && activeTourDetails.signatureExperiences.length > 0 && (
                    <div style={{ marginBottom: '60px' }}>
                      <h3 style={{ fontSize: '1.8rem', marginBottom: '30px', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: '12px', justifyContent: 'center' }}>
                        <Star size={28} /> {t('experiences.package.signature', { defaultValue: 'Signature Experiences' })}
                      </h3>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '20px' }}>
                        {activeTourDetails.signatureExperiences.map((exp, idx) => (
                          <div key={idx} className={styles.centerMobile} style={{ display: 'flex', alignItems: 'center', gap: '15px', backgroundColor: '#fff', padding: '20px 25px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.03)', border: '1px solid rgba(0,0,0,0.05)' }}>
                            <div style={{ backgroundColor: '#f0fdf4', padding: '10px', borderRadius: '50%', display: 'flex' }}>
                              <Check size={24} style={{ color: '#2ecc71' }} />
                            </div>
                            <span style={{ fontSize: '1.15rem', color: '#333', fontWeight: '500' }}>{exp}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '30px', alignItems: 'stretch' }}>
                    {/* INCLUSIONS CARD */}
                    <div className={styles.packageCard} style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '40px', boxShadow: '0 10px 30px rgba(0,0,0,0.04)', borderTop: '4px solid #2ecc71' }}>
                      <h3 style={{ fontSize: '1.6rem', marginBottom: '25px', color: '#2c3e50', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        {t('experiences.package.included', { defaultValue: "What's Included" })}
                      </h3>

                      {activeTourDetails.packageIncludes && activeTourDetails.packageIncludes.length > 0 && (
                        <div style={{ marginBottom: '30px' }}>
                          <h4 style={{ fontSize: '1.1rem', color: '#7f8c8d', marginBottom: '15px', textTransform: 'uppercase', letterSpacing: '1px' }}>{t('experiences.package.pkgLabel', { defaultValue: 'Package' })}</h4>
                          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            {activeTourDetails.packageIncludes.map((inc, idx) => (
                              <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '1.05rem', color: '#444', lineHeight: '1.6' }}>
                                <Check size={20} style={{ color: '#2ecc71', flexShrink: 0, marginTop: '3px' }} />
                                <span>{inc}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {activeTourDetails.includedActivities && activeTourDetails.includedActivities.length > 0 && (
                        <div>
                          <h4 style={{ fontSize: '1.1rem', color: '#7f8c8d', marginBottom: '15px', textTransform: 'uppercase', letterSpacing: '1px' }}>{t('experiences.package.actLabel', { defaultValue: 'Activities included' })}</h4>
                          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            {activeTourDetails.includedActivities.map((act, idx) => (
                              <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '1.05rem', color: '#444', lineHeight: '1.6' }}>
                                <Check size={20} style={{ color: '#2ecc71', flexShrink: 0, marginTop: '3px' }} />
                                <span>{act}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    {/* EXCLUSIONS CARD */}
                    <div className={styles.packageCard} style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '40px', boxShadow: '0 10px 30px rgba(0,0,0,0.04)', borderTop: '4px solid #e74c3c' }}>
                      <h3 style={{ fontSize: '1.6rem', marginBottom: '25px', color: '#2c3e50', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        {t('experiences.package.notIncluded', { defaultValue: 'Not Included' })}
                      </h3>
                      {activeTourDetails.notIncluded && activeTourDetails.notIncluded.length > 0 ? (
                        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '15px' }}>
                          {activeTourDetails.notIncluded.map((notInc, idx) => (
                            <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '1.05rem', color: '#444', lineHeight: '1.6' }}>
                              <X size={20} style={{ color: '#e74c3c', flexShrink: 0, marginTop: '3px' }} />
                              <span>{notInc}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p style={{ color: '#7f8c8d', fontStyle: 'italic' }}>{t('experiences.package.noExclusions', { defaultValue: 'No exclusions listed.' })}</p>
                      )}
                    </div>
                  </div>
                </div>
              </section>
            )}


            {/* 7. CTA Section */}
            <section className="section-spacing" style={{ backgroundColor: 'var(--color-primary)', color: 'white', textAlign: 'center' }}>
              <div className="container">
                <h2 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>{t('experiences.cta.title', { defaultValue: `Ready to Experience ${activeTourDetails.title}?`, title: activeTourDetails.title })}</h2>
                <p style={{ fontSize: '1.125rem', opacity: 0.9, marginBottom: '30px', maxWidth: '600px', margin: '0 auto 30px' }}>
                  {t('experiences.cta.desc', { defaultValue: 'Let our expert travel designers customize this itinerary to match your exact preferences and travel dates.' })}
                </p>
                <Link to={`${langPrefix}/plan-tour`} style={{ textDecoration: 'none' }}>
                  <Button variant="secondary">{t('experiences.cta.btn', { defaultValue: 'Start Planning' })}</Button>
                </Link>
              </div>
            </section>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
};

export default JourneyDetails;
