import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import styles from './InteractiveMap.module.css';

// Coordinates (x, y percentages) for places
const placesCoordinates = {
  "Jaffna": { x: 36.5, y: 10.2 },
  "Mannar": { x: 30.5, y: 22.8 },
  "Wilpattu": { x: 35.0, y: 32.5 },
  "Anuradhapura": { x: 45.5, y: 33.2 },
  "Nilaveli": { x: 63.5, y: 31.8 },
  "Trincomalee": { x: 65.0, y: 34.2 },
  "Kalpitiya": { x: 23.5, y: 38.5 },
  "Kaudulla": { x: 57.5, y: 40.5 },
  "Minneriya": { x: 59.0, y: 42.0 },
  "Polonnaruwa": { x: 63.5, y: 43.2 },
  "Pasikuda": { x: 74.0, y: 45.8 },
  "Sigiriya": { x: 52.0, y: 44.2 },
  "Habarana": { x: 54.5, y: 43.0 },
  "Dambulla": { x: 51.0, y: 47.2 },
  "Wasgamuwa": { x: 61.5, y: 52.0 },
  "Matale": { x: 52.5, y: 54.8 },
  "Riverston": { x: 55.0, y: 53.5 },
  "Knuckles": { x: 56.8, y: 55.5 },
  "Meemure": { x: 60.5, y: 56.0 },
  "Kandy": { x: 50.0, y: 59.5 },
  "Mahiyanganaya": { x: 63.0, y: 59.0 },
  "Gal Oya": { x: 77.0, y: 61.5 },
  "Negombo": { x: 28.0, y: 62.5 },
  "Colombo": { x: 27.2, y: 67.2 },
  "Kitulgala": { x: 43.5, y: 67.5 },
  "Ramboda": { x: 52.5, y: 65.0 },
  "Hatton": { x: 48.0, y: 69.2 },
  "Adam’s Peak": { x: 46.0, y: 71.0 },
  "Nuwara Eliya": { x: 55.0, y: 68.8, pos: "top" },
  "Wadduwa": { x: 29.5, y: 72.8, pos: "left" },
  "Bandarawela": { x: 61.5, y: 70.2, pos: "top" },
  "Haputale": { x: 59.0, y: 71.5, pos: "bottom" },
  "Ella": { x: 64.0, y: 71.2, pos: "right" },
  "Horton Plains": { x: 55.5, y: 72.0, pos: "bottom" },
  "Arugam Bay": { x: 81.5, y: 69.5 },
  "Beruwala": { x: 30.5, y: 76.2, pos: "left" },
  "Bentota": { x: 31.8, y: 78.0, pos: "bottom" },
  "Belihuloya": { x: 52.0, y: 74.8, pos: "left" },
  "Kumana": { x: 80.0, y: 78.5, pos: "right" },
  "Sinharaja": { x: 43.5, y: 79.5, pos: "top" },
  "Udawalawe": { x: 56.5, y: 80.2, pos: "bottom" },
  "Yala": { x: 73.5, y: 81.0, pos: "bottom" },
  "Galle": { x: 38.5, y: 86.0, pos: "left" },
  "Unawatuna": { x: 40.5, y: 86.8, pos: "bottom" },
  "Weligama": { x: 46.0, y: 87.5, pos: "top" },
  "Mirissa": { x: 48.0, y: 87.8, pos: "bottom" },
  "Polhena": { x: 51.0, y: 88.0, pos: "bottom" },
  "Talpe": { x: 42.0, y: 86.5, pos: "top" },
  "Tangalle": { x: 55.0, y: 88.0, pos: "right" },
  "Kosgoda": { x: 31.0, y: 77.0, pos: "right" },
  "Ahangama": { x: 44.0, y: 87.0, pos: "bottom" },
  "Kalutara": { x: 29.5, y: 74.0, pos: "left" },
  "Lunugamvehera": { x: 68.0, y: 80.0, pos: "top" },
  "Kanneliya": { x: 44.0, y: 82.0, pos: "bottom" },
  "Batticaloa": { x: 75.0, y: 48.0 },
  "Ratnapura": { x: 42.0, y: 72.0 },
  "Maduru Oya": { x: 68.0, y: 49.0, pos: "right" }
};

const categoriesBase = [
  {
    id: 'beaches',
    image: '/journey page/Main Images for tour themes/Coastal Bliss.jpg',
    places: ["Mirissa", "Unawatuna", "Bentota", "Weligama", "Negombo", "Nilaveli", "Pasikuda", "Arugam Bay", "Talpe", "Tangalle", "Trincomalee", "Kalpitiya", "Kosgoda", "Ahangama", "Kalutara", "Polhena"]
  },
  {
    id: 'wildlife',
    image: '/journey page/Wild Escapes/Into the Wild/new.jpg',
    places: ["Yala", "Udawalawe", "Wilpattu", "Minneriya", "Kaudulla", "Kumana", "Gal Oya", "Sinharaja", "Wasgamuwa", "Lunugamvehera", "Kanneliya", "Maduru Oya"]
  },
  {
    id: 'adventure',
    image: '/journey page/Main Images for tour themes/Island Adventures.jpg',
    places: ["Ella", "Kitulgala", "Knuckles", "Riverston", "Horton Plains", "Adam’s Peak", "Arugam Bay", "Kalpitiya"]
  },
  {
    id: 'tea',
    image: '/journey page/Mountain Trails/Misty Mountains of Ceylon/new.jpg',
    places: ["Nuwara Eliya", "Ella", "Haputale", "Hatton", "Kandy", "Ramboda", "Bandarawela", "Horton Plains", "Knuckles", "Riverston", "Belihuloya"]
  },
  {
    id: 'history',
    image: '/journey page/Main Images for tour themes/Cultural Wonders.jpg',
    places: ["Anuradhapura", "Polonnaruwa", "Sigiriya", "Dambulla", "Kandy", "Jaffna", "Galle", "Matale"]
  },
  {
    id: 'lesser',
    image: '/journey page/Hidden Ceylon/Northern Soul of Ceylon/new.jpg',
    places: ["Jaffna", "Mannar", "Kalpitiya", "Gal Oya", "Riverston", "Knuckles", "Meemure", "Haputale", "Belihuloya", "Mahiyanganaya", "Batticaloa", "Ratnapura"]
  },
  {
    id: 'gastronomy',
    image: '/journey page/Main Images for tour themes/Local Flavours.jpg',
    places: ["Colombo", "Kandy", "Jaffna", "Matale", "Dambulla", "Galle", "Ella", "Negombo"]
  },
  {
    id: 'wellness',
    image: '/journey page/Main Images for tour themes/Wellness Retreats.jpg',
    places: ["Bentota", "Beruwala", "Wadduwa", "Kandy", "Dambulla", "Habarana", "Weligama", "Galle"]
  }
];

const InteractiveMap = () => {
  const { t, i18n } = useTranslation();
  const langPrefix = i18n.language === 'en' ? '' : `/${i18n.language}`;

  const categories = categoriesBase.map(c => ({
    ...c,
    name: t(`interactiveMap.filters.${c.id}`)
  }));

  const [activeCategory, setActiveCategory] = useState(categories[0]);

  const leftCategories = categories.slice(0, 4);
  const rightCategories = categories.slice(4, 8);

  const renderCategoryItem = (category) => (
    <div
      key={category.id}
      className={`${styles.categoryItem} ${activeCategory.id === category.id ? styles.active : ''}`}
      onClick={() => setActiveCategory(category)}
      onMouseEnter={() => setActiveCategory(category)}
    >
      <img src={category.image} alt={category.name} className={styles.categoryIcon} />
      <span className={styles.categoryName}>{category.name}</span>
    </div>
  );

  return (
    <section className={styles.section}>
      <div className={styles.subtitle}>
        <img src="/leaves.jfif" alt="leaf logo" className={styles.subtitleIconImg} style={{ width: '22px', height: '22px', objectFit: 'contain', marginRight: '10px' }} />
        {t('interactiveMap.title')}
      </div>

      <h2 className={styles.title}>{t('interactiveMap.title')}</h2>
      <p className={styles.subTitleText}>{t('interactiveMap.subtitle')}</p>

      <Link to={`${langPrefix}/experiences`} className={styles.viewAllBtn}>
        {t('interactiveMap.viewAll')} <ChevronRight size={18} />
      </Link>

      <div className={styles.mapContainer}>
        {/* Left Side Categories */}
        <div className={styles.categoryList}>
          {leftCategories.map(renderCategoryItem)}
        </div>

        {/* Center Map */}
        <div className={styles.mapWrapper}>
          <img src="/map6.jfif" alt="Map of Sri Lanka" className={styles.mapImage} />
          {activeCategory.places.map((placeName, index) => {
            const coords = placesCoordinates[placeName];
            if (!coords) return null;

            return (
              <div
                key={`${activeCategory.id}-${placeName}-${index}`}
                className={`${styles.pin} ${styles.pulse}`}
                style={{ left: `${coords.x}%`, top: `${coords.y}%` }}
              >
                <div className={styles.pinDot}></div>
                <div className={`${styles.pinLabel} ${coords.pos ? styles['label' + coords.pos.charAt(0).toUpperCase() + coords.pos.slice(1)] : styles.labelRight}`}>{placeName}</div>
              </div>
            );
          })}
        </div>

        {/* Right Side Categories */}
        <div className={styles.categoryList}>
          {rightCategories.map(renderCategoryItem)}
        </div>
      </div>
    </section>
  );
};

export default InteractiveMap;
