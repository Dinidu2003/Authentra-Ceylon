import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import styles from './DestinationHighlights.module.css';

const destinations = {
  galle: { name: 'Galle', image: '/Experiences Images/Galle/Galle Fort.jpg', link: '/destination/galle' },
  kandy: { name: 'Kandy', image: '/Experiences Images/Kandy/Kandy Lake.jpg', link: '/destination/kandy' },
  sigiriya: { name: 'Sigiriya', image: '/Experiences Images/Sigiriya/Sigiriya Rock Fortress.jpg', link: '/destination/sigiriya' },
  arugambay: { name: 'Arugam Bay', image: '/Experiences Images/Arugam Bay/Arugam Bay Surfing.jfif', link: '/destination/arugam-bay' },
  colombo: { name: 'Colombo', image: '/Experiences Images/Colombo/Lotus Tower.jpg', link: '/destination/colombo' },
  nuwaraEliya: { name: 'Nuwara Eliya', image: '/Experiences Images/Nuwara Eliya/Horton Plains.jpg', link: '/destination/nuwara-eliya' }
};

const DestinationHighlights = () => {
  const { t, i18n } = useTranslation();
  const langPrefix = i18n.language === 'en' ? '' : `/${i18n.language}`;

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2>{t('destinationHighlights.title', 'Top Destinations')}</h2>
        <p>{t('destinationHighlights.subtitle')}</p>
      </div>

      <div className={styles.gridContainer}>
        <div className={styles.gridLeft}>
          <div className={`${styles.item} ${styles.item1}`}>
            <img src={destinations.galle.image} alt={destinations.galle.name} className={styles.image} />
            <div className={styles.overlay}></div>
            <div className={styles.label}>
              <h3>{destinations.galle.name}</h3>
              <p><img src="/leavesnew.png" alt="logo" style={{width: '28px', height: '28px', objectFit: 'contain', marginRight: '8px'}} /> {t('nav.destinations')}</p>
            </div>
          </div>

          <div className={`${styles.item} ${styles.item2}`}>
            <img src={destinations.kandy.image} alt={destinations.kandy.name} className={styles.image} />
            <div className={styles.overlay}></div>
            <div className={styles.label}>
              <h3>{destinations.kandy.name}</h3>
              <p><img src="/leavesnew.png" alt="logo" style={{width: '28px', height: '28px', objectFit: 'contain', marginRight: '8px'}} /> {t('nav.destinations')}</p>
            </div>
          </div>

          <div className={`${styles.item} ${styles.item3}`}>
            <img src={destinations.sigiriya.image} alt={destinations.sigiriya.name} className={styles.image} />
            <div className={styles.overlay}></div>
            <div className={styles.label}>
              <h3>{destinations.sigiriya.name}</h3>
              <p><img src="/leavesnew.png" alt="logo" style={{width: '28px', height: '28px', objectFit: 'contain', marginRight: '8px'}} /> {t('nav.destinations')}</p>
            </div>
          </div>

          <div className={`${styles.item} ${styles.item4}`}>
            <img src={destinations.arugambay.image} alt={destinations.arugambay.name} className={styles.image} />
            <div className={styles.overlay}></div>
            <div className={styles.label}>
              <h3>{destinations.arugambay.name}</h3>
              <p><img src="/leavesnew.png" alt="logo" style={{width: '28px', height: '28px', objectFit: 'contain', marginRight: '8px'}} /> {t('nav.destinations')}</p>
            </div>
          </div>

          <div className={`${styles.item} ${styles.item5}`}>
            <img src={destinations.colombo.image} alt={destinations.colombo.name} className={styles.image} />
            <div className={styles.overlay}></div>
            <div className={styles.label}>
              <h3>{destinations.colombo.name}</h3>
              <p><img src="/leavesnew.png" alt="logo" style={{width: '28px', height: '28px', objectFit: 'contain', marginRight: '8px'}} /> {t('nav.destinations')}</p>
            </div>
          </div>
        </div>

        <div className={styles.gridRight}>
          <img src={destinations.nuwaraEliya.image} alt={destinations.nuwaraEliya.name} className={styles.image} />
          <div className={styles.overlay}></div>
          <div className={styles.label}>
            <h3>{destinations.nuwaraEliya.name}</h3>
            <p><img src="/leavesnew.png" alt="logo" style={{width: '28px', height: '28px', objectFit: 'contain', marginRight: '8px'}} /> {t('nav.destinations')}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DestinationHighlights;
