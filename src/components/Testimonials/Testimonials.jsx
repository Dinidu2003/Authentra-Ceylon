import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import styles from './Testimonials.module.css';

const testimonialsData = [
  {
    id: 1,
    quoteKey: 'testimonials.text1',
    name: "Charlotte",
    country: "United Kingdom"
  },
  {
    id: 2,
    quote: "Authentra Ceylon provided an unforgettable experience. The itinerary was perfectly balanced between culture and relaxation. Every hotel exceeded our expectations.",
    name: "James",
    country: "Australia"
  },
  {
    id: 3,
    quote: "From the majestic elephants in Yala to the breathtaking tea plantations, everything was arranged flawlessly. The team was always available and incredibly helpful.",
    name: "Sarah",
    country: "Canada"
  }
];

const Testimonials = () => {
  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  const currentTestimonial = testimonialsData[currentIndex];

  return (
    <section id="testimonials" className={`section-spacing ${styles.section}`}>
      <div className={`container ${styles.container}`}>
        {/* Left Side: Images */}
        <div className={styles.imageGallery}>
          <img 
            src="/about4.jpg" 
            alt="Couple looking at sunset" 
            className={styles.mainImage} 
          />
          <img 
            src="/about5.jpg" 
            alt="Couple enjoying trip" 
            className={styles.subImage} 
          />
        </div>

        {/* Right Side: Content */}
        <div className={styles.content}>
          <div className={styles.header}>
            <span className={styles.subtitle}>
              <img src="/leaves.jfif" alt="logo" style={{width: '22px', height: '22px', objectFit: 'contain', marginRight: '6px'}} />
              {t('testimonials.title')}
            </span>
            <h2 className={styles.title}>{t('testimonials.subtitle')}</h2>
          </div>

          <div className={styles.testimonialSlider}>
            <div className={styles.quoteIconWrapper}>
              <Quote className={styles.quoteIcon} color="#e91e63" fill="#e91e63" size={32} />
            </div>
            <p className={styles.quoteText}>
              {currentTestimonial.quoteKey ? t(currentTestimonial.quoteKey) : currentTestimonial.quote}
            </p>
            
            <div className={styles.author}>
              <span className={styles.authorName}>{currentTestimonial.name}</span>
              <span className={styles.authorCountry}>{currentTestimonial.country}</span>
            </div>
          </div>

          <div className={styles.navigation}>
            <button className={styles.navBtn} onClick={prevTestimonial} aria-label="Previous testimonial">
              <ChevronLeft size={20} />
            </button>
            <button className={`${styles.navBtn} ${styles.navBtnActive}`} onClick={nextTestimonial} aria-label="Next testimonial">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
