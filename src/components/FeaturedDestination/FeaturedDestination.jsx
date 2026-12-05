import React from 'react';
import styles from './FeaturedDestination.module.css';

const FeaturedDestination = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.subtitle}>
            <span className={styles.subtitleIcon}></span>
            Historic landmark and new hub of 'cool'
          </div>
          
          <div className={styles.tagline}>
            Where history and modernity merge
          </div>
          
          <h2 className={styles.title}>GALLE</h2>
          
          <p className={styles.description}>
            In this Southern capital natural and cultural diversity thrives, and history lives on. Galle has weathered many storms over the centuries, from battling colonial rulers to a devastating tsunami. Yet, an indomitable spirit seems to keep the city unshaken. Historically, Galle was an important trade post due to its location and natural harbour. In 1505, a Portuguese fleet landed by accident changing the course of the island's history.
          </p>
          
          <p className={styles.description}>
            They were ousted by the Dutch in 1640, who lost to the British in 1796. Their legacies shaped the city; and are seen to date.
          </p>
        </div>
        
        <div className={styles.mapWrapper}>
          {/* Using a rough coordinate for Galle (x: 30%, y: 92%) */}
          <div 
            className={styles.pin}
            style={{ left: '30%', top: '92%' }}
          >
            <div className={styles.pinDot}></div>
            <div className={styles.pinLabel}>Galle</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedDestination;
