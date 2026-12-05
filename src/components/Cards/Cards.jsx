import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import styles from './Cards.module.css';
import Button from '../Button/Button';

export const DestinationCard = ({ image, location, description, delay = 0, hideButton = false }) => {
  const formattedLocation = location.toLowerCase().replace(/\s+/g, '-');

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay }}
      className={styles.card}
      style={{ willChange: 'opacity, transform' }}
    >
      <div className={styles.imageContainer}>
        <img loading="lazy" src={image} alt={location} className={styles.image} />
        <div className={styles.overlay} />
      </div>
      <div className={styles.content}>
        <div className={styles.locationWrapper}>
          <MapPin size={18} className={styles.icon} />
          <h3 className={styles.title}>{location}</h3>
        </div>
        <p className={styles.description}>{description}</p>
        {!hideButton && (
          <div style={{ textDecoration: 'none' }}>
            <Button variant="outline-dark" className={styles.button}>Discover</Button>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export const JourneyCard = ({ image, duration, title, description, price, delay = 0, linkId }) => {
  const formattedTitle = title.toLowerCase().replace(/\s+/g, '-');
  const { t, i18n } = useTranslation();
  const langPrefix = i18n.language === 'en' ? '' : `/${i18n.language}`;
  const finalLink = linkId ? `${langPrefix}/journey/${linkId}` : `${langPrefix}/journey/${formattedTitle}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay }}
      className={styles.card}
    >
      <div className={styles.imageContainer}>
        <img loading="lazy" src={image} alt={title} className={styles.image} />
        <div className={styles.durationBadge}>{duration}</div>
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        <div className={styles.footer}>
          <Link to={finalLink} style={{ textDecoration: 'none' }}>
            <Button variant="outline-dark">{t('journey.viewJourney', 'View Journey')}</Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export const HotelCard = ({ image, stars, location, title, link = "#", delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay }}
      className={styles.card}
    >
      <div className={styles.imageContainer}>
        <img loading="lazy" src={image} alt={title} className={styles.image} />
        <div className={styles.starsBadge}>{'★'.repeat(stars)}</div>
      </div>
      <div className={styles.content}>
        <div className={styles.locationWrapper}>
          <MapPin size={16} className={styles.iconSmall} />
          <span className={styles.locationText}>{location}</span>
        </div>
        <h3 className={styles.title}>{title}</h3>
        <a href={link} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', marginTop: 'auto', display: 'block' }}>
          <Button variant="outline-dark" className={styles.fullButton}>Visit Website</Button>
        </a>
      </div>
    </motion.div>
  );
};
