import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import styles from './HeroCarousel.module.css';

const slides = [
  {
    image: '/Banner Images Home Page - First Section/Sigiriya.jpg',
    title: 'Sigiriya, Sri Lanka',
    desc: "An ancient royal fortress rising above lush tropical forests, offering a remarkable glimpse into Sri Lanka's rich history."
  },
  {
    image: '/Banner Images Home Page - First Section/Kandy.jpg',
    title: 'Kandy, Sri Lanka',
    desc: 'The cultural heart of Sri Lanka, where sacred temples, misty hills and timeless traditions come together.'
  },
  {
    image: '/Banner Images Home Page - First Section/Galle.jpg',
    title: 'Galle, Sri Lanka',
    desc: 'A timeless coastal city where a historic fort, colonial charm and vibrant oceanfront life meet.'
  },
  {
    image: '/Banner Images Home Page - First Section/Mirissa.jpg',
    title: 'Mirissa, Sri Lanka',
    desc: "A laid-back tropical haven of golden sands, swaying palms and turquoise waters along Sri Lanka's southern coast."
  },
  {
    image: '/Banner Images Home Page - First Section/Haputale.jpg',
    title: 'Haputale, Sri Lanka',
    desc: 'A tranquil mountain retreat wrapped in emerald tea fields, misty valleys and sweeping views across the highlands.'
  },
  {
    image: '/Banner Images Home Page - First Section/Yala.jpg',
    title: 'Yala, Sri Lanka',
    desc: 'A wild sanctuary of untamed landscapes, where golden plains, dense forests and remarkable wildlife await.'
  }
];

const HeroCarousel = () => {
  const { t } = useTranslation();
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6000); // 6 seconds per slide
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  return (
    <div className={styles.heroContainer}>
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`${styles.slide} ${index === currentSlide ? styles.active : ''}`}
        >
          <img src={slide.image} alt={slide.title} className={styles.backgroundImage} />
          <div className={styles.overlay}></div>
        </div>
      ))}

      <div className={styles.content}>
        <h1 className={styles.mainTitle}>{t('heroCarousel.mainTitle', { defaultValue: 'Authentra Ceylon' })}</h1>
        <p className={styles.tagline}>{t('heroCarousel.tagline', { defaultValue: 'Authentic Journeys, Timeless Memories' })}</p>
      </div>

      <div className={styles.slideInfo}>
        <h3 className={styles.slideTitle}>{t(`heroCarousel.slides.${currentSlide}.title`, { defaultValue: slides[currentSlide].title })}</h3>
        <p className={styles.slideDesc}>{t(`heroCarousel.slides.${currentSlide}.desc`, { defaultValue: slides[currentSlide].desc })}</p>
      </div>

      <div className={styles.controls}>
        <button className={styles.controlBtn} onClick={prevSlide}>
          <ChevronLeft size={24} />
        </button>
        <button className={styles.controlBtn} onClick={nextSlide}>
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
};

export default HeroCarousel;
