import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import styles from './Hero.module.css';
import Button from '../Button/Button';

const Hero = ({
  title,
  subtitle,
  image,
  mobileImage,
  mobileTitle,
  badge,
  primaryButtonText = "Explore Journeys",
  primaryButtonLink = "/journey",
  secondaryButtonText = "Read Testimonials",
  secondaryButtonLink = "/about#testimonials",
  showButtons = false
}) => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 400]);

  const handleLinkClick = (e, link) => {
    if (link && link.startsWith('#')) {
      const id = link.substring(1);
      const element = document.getElementById(id);
      if (element) {
        e.preventDefault();
        element.scrollIntoView({ behavior: 'smooth' });
        window.history.pushState(null, '', link);
      }
    }
  };

  return (
    <div className={styles.heroContainer}>
      <motion.div
        className={styles.backgroundWrapper}
        style={{ y }}
      >
        <motion.div
          className={styles.backgroundImage}
          style={{ 
            '--bg-desktop': `url("${image}")`,
            '--bg-mobile': `url("${mobileImage || image}")`
          }}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "linear" }}
        />
        <div className={styles.overlay} />
      </motion.div>

      <div className={`container ${styles.content}`}>
        {badge && (
          <motion.span
            className={styles.badge}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {badge}
          </motion.span>
        )}

        <motion.h1
          className={styles.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {title}
        </motion.h1>

        {mobileTitle && (
          <motion.h1
            className={styles.mobileTitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {mobileTitle}
          </motion.h1>
        )}

        {subtitle && (
          <motion.p
            className={styles.subtitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {subtitle}
          </motion.p>
        )}

        {showButtons && (
          <motion.div
            className={styles.buttons}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            {primaryButtonText && (
              <Link 
                to={primaryButtonLink} 
                style={{ textDecoration: 'none' }}
                onClick={(e) => handleLinkClick(e, primaryButtonLink)}
              >
                <Button variant="primary">{primaryButtonText}</Button>
              </Link>
            )}
            {secondaryButtonText && (
              <Link 
                to={secondaryButtonLink} 
                style={{ textDecoration: 'none' }}
                onClick={(e) => handleLinkClick(e, secondaryButtonLink)}
              >
                <Button variant="secondary">{secondaryButtonText}</Button>
              </Link>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Hero;
