import React from 'react';
import styles from './BannerDestinations.module.css';

const banners = [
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

const BannerDestinations = () => {
  return (
    <section className={styles.section}>
      <div className="container">
        {banners.map((banner, index) => (
          <div 
            key={index} 
            className={`${styles.item} ${index % 2 !== 0 ? styles.itemReverse : ''}`}
          >
            <div className={styles.imageWrapper}>
              <img src={banner.image} alt={banner.title} className={styles.image} />
            </div>
            <div className={styles.content}>
              <h2 className={styles.title}>{banner.title}</h2>
              <p className={styles.desc}>{banner.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BannerDestinations;
