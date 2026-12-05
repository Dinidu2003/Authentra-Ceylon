import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import styles from './JourneyCategories.module.css';

const categoriesBase = [
  { id: 'cultural-wonders', image: '/journey page/Main Images for tour themes/Cultural Wonders.jpg', link: '/journey/cultural-wonders', defaultName: 'Cultural Wonders' },
  { id: 'wild-escapes', image: '/journey page/Wild Escapes/Into the Wild/new.jpg', link: '/journey/wild-escapes', defaultName: 'Wild Escapes' },
  { id: 'mountain-trails', image: '/journey page/Mountain Trails/Misty Mountains of Ceylon/new.jpg', link: '/journey/mountain-trails', defaultName: 'Mountain Trails' },
  { id: 'coastal-bliss', image: '/journey page/Main Images for tour themes/Coastal Bliss.jpg', link: '/journey/coastal-bliss', defaultName: 'Coastal Bliss' },
  { id: 'local-flavours', image: '/journey page/Main Images for tour themes/Local Flavours.jpg', link: '/journey/local-flavours', defaultName: 'Local Flavours' },
  { id: 'island-adventures', image: '/journey page/Main Images for tour themes/Island Adventures.jpg', link: '/journey/island-adventures', defaultName: 'Island Adventures' },
  { id: 'wellness-retreats', image: '/journey page/Main Images for tour themes/Wellness Retreats.jpg', link: '/journey/wellness-retreats', defaultName: 'Wellness Retreats' },
  { id: 'hidden-ceylon', image: '/journey page/Hidden Ceylon/Northern Soul of Ceylon/new.jpg', link: '/journey/hidden-ceylon', defaultName: 'Hidden Ceylon' },
  { id: 'family-journeys', image: '/journey page/Main Images for tour themes/Family Journeys.jpg', link: '/journey/family-journeys', defaultName: 'Family Journeys' },
  { id: 'romantic-getaways', image: '/journey page/Main Images for tour themes/Romantic Getaways.jpg', link: '/journey/romantic-getaways', defaultName: 'Romantic Getaways' }
];

const JourneyCategories = () => {
  const { t, i18n } = useTranslation();
  const langPrefix = i18n.language === 'en' ? '' : `/${i18n.language}`;

  const categories = categoriesBase.map(c => ({
    ...c,
    name: t(`journeyCategories.categories.${c.id}`, { defaultValue: c.defaultName })
  }));

  const [activeCategory, setActiveCategory] = useState(categories[1]); // Default to Wild Escapes for impact
  const scrollRef = useRef(null);
  const bannerRef = useRef(null);

  const handleCategoryHover = (category) => {
    setActiveCategory(category);
  };

  const handleCategoryClick = (category) => {
    setActiveCategory(category);
    if (bannerRef.current) {
      bannerRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section className={styles.section}>
      <div className={styles.subtitle}>
        <img src="/leaves.jfif" alt="leaf logo" className={styles.subtitleIconImg} style={{ width: '22px', height: '22px', objectFit: 'contain', marginRight: '10px' }} />
        {t('journeyCategories.title')}
      </div>

      <h2 className={styles.title}>{t('journeyCategories.subtitle')}</h2>
      <p className={styles.subTitleText}>{t('journeyCategories.tagline')}</p>

      <div className={styles.categoriesWrapper}>
        <div className={styles.categoriesList} ref={scrollRef}>
          {categories.map((category) => (
            <div
              key={category.id}
              className={`${styles.categoryItem} ${activeCategory.id === category.id ? styles.active : ''}`}
              onClick={() => handleCategoryClick(category)}
              onMouseEnter={() => handleCategoryHover(category)}
            >
              <div className={styles.iconWrapper}>
                <img src={category.image} alt={category.name} className={styles.iconImage} />
              </div>
              <span className={styles.categoryName}>{category.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.bannerContainer} ref={bannerRef}>
        {categories.map((category) => (
          <img
            key={category.id}
            src={category.image}
            alt={category.name}
            className={styles.bannerImage}
            style={{
              display: activeCategory.id === category.id ? 'block' : 'none',
            }}
          />
        ))}

        <div className={styles.bannerContent}>
          <h3 className={styles.bannerTitle}>{activeCategory.name}</h3>
          <Link to={`${langPrefix}${activeCategory.link}`} className={styles.viewMoreBtn}>
            {t('journeyCategories.exploreMore', 'Explore more')} <ChevronRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default JourneyCategories;
