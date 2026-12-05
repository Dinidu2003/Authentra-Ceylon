import SEO from '../../components/SEO/SEO';
import React, { useState, useEffect, useRef } from 'react';
import PageTransition from '../../components/PageTransition/PageTransition';
import Hero from '../../components/Hero/Hero';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import { DestinationCard } from '../../components/Cards/Cards';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import styles from '../Home/Home.module.css'; // Reusing some grid styles
import { experiencesData } from '../../data/experiencesData';

const Experiences = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCity, setSelectedCity] = useState('All');
  const itemsPerPage = 9;
  const { t } = useTranslation();

  const prevPageRef = useRef(currentPage);
  const prevCityRef = useRef(selectedCity);

  const cities = ['All', ...Array.from(new Set(experiencesData.map(e => e.city))).sort()];

  const filteredData = selectedCity === 'All' 
    ? experiencesData 
    : experiencesData.filter(e => e.city === selectedCity);

  // Scroll to section when page changes or city changes
  useEffect(() => {
    if (prevPageRef.current !== currentPage || prevCityRef.current !== selectedCity) {
      prevPageRef.current = currentPage;
      prevCityRef.current = selectedCity;
      const section = document.getElementById('all-experiences');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [currentPage, selectedCity]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = filteredData.slice(startIndex, endIndex);

  const getPaginationGroup = () => {
    let start = Math.max(1, currentPage - 2);
    let end = Math.min(totalPages, start + 4);
    if (end - start < 4) {
      start = Math.max(1, end - 4);
    }
    const group = [];
    for (let i = start; i <= end; i++) {
      group.push(i);
    }
    return group;
  };

  return (
    <PageTransition>
      <SEO title="Sri Lanka Experiences | Discover Authentra Ceylon" description="Discover our curated list of experiences in Sri Lanka by city." />
      <Hero
        title={t('experiencesPage.title', 'Experiences')}
        subtitle={t('experiencesPage.subtitle', 'Discover authentic moments, from ancient temples and wildlife safaris to vibrant local markets and serene beaches.')}
        image="/desti1.jpg"
        showButtons={true}
        primaryButtonText={t('experiencesPage.btn', 'Discover Experiences')}
        primaryButtonLink="#all-experiences"
        secondaryButtonText=""
      />

      <section id="all-experiences" className="section-spacing" style={{ paddingTop: '60px' }}>
        <div className="container">
          <SectionTitle
            title={t('experiencesPage.exploreTitle', 'Explore Experiences')}
            subtitle={t('experiencesPage.exploreSubtitle', 'The Best of Sri Lanka')}
          />

          <style>
            {`
              .filter-container::-webkit-scrollbar {
                display: none;
              }
            `}
          </style>

          {/* Filter Section */}
          <div style={{ position: 'relative', marginBottom: '50px', display: 'flex', alignItems: 'center' }}>
            <button 
              onClick={() => {
                const container = document.getElementById('filter-scroll-container');
                if (container) container.scrollBy({ left: -300, behavior: 'smooth' });
              }}
              style={{
                position: 'absolute',
                left: '-10px',
                zIndex: 10,
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: '#fff',
                border: '1px solid #eaeaea',
                boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: 'var(--color-text)'
              }}
            >
              <ChevronLeft size={20} />
            </button>

            <div 
              id="filter-scroll-container"
              className="filter-container"
              style={{ 
                display: 'flex', 
                overflowX: 'auto', 
                gap: '12px', 
                padding: '5px 40px 15px 40px',
                scrollbarWidth: 'none', 
                msOverflowStyle: 'none',
                WebkitOverflowScrolling: 'touch',
                flex: 1
              }}
            >
              {cities.map(city => (
                <button
                  key={city}
                  onClick={() => {
                    setSelectedCity(city);
                    setCurrentPage(1);
                  }}
                  onMouseEnter={(e) => {
                    if (selectedCity !== city) {
                      e.currentTarget.style.backgroundColor = '#e5e7eb';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (selectedCity !== city) {
                      e.currentTarget.style.backgroundColor = '#f3f4f6';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }
                  }}
                  style={{
                    padding: '10px 24px',
                    borderRadius: '30px',
                    border: 'none',
                    backgroundColor: selectedCity === city ? 'var(--color-primary)' : '#f3f4f6',
                    color: selectedCity === city ? 'white' : '#4b5563',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    fontFamily: 'var(--font-heading)',
                    fontWeight: '500',
                    fontSize: '0.95rem',
                    whiteSpace: 'nowrap',
                    boxShadow: selectedCity === city ? '0 6px 15px rgba(0,0,0,0.1)' : 'none',
                    transform: selectedCity === city ? 'translateY(-2px)' : 'translateY(0)'
                  }}
                >
                  {city}
                </button>
              ))}
            </div>

            <button 
              onClick={() => {
                const container = document.getElementById('filter-scroll-container');
                if (container) container.scrollBy({ left: 300, behavior: 'smooth' });
              }}
              style={{
                position: 'absolute',
                right: '-10px',
                zIndex: 10,
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: '#fff',
                border: '1px solid #eaeaea',
                boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: 'var(--color-text)'
              }}
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <div className={styles.grid3}>
            {currentItems.map((exp, index) => {
              const coverImage = exp.image || '/des1.jfif';

              return (
                <DestinationCard
                  key={exp.id}
                  image={coverImage}
                  location={t(`experiences.${exp.id}.title`, exp.title)}
                  description={t(`experiences.${exp.id}.description`, exp.description)}
                  delay={0.1 * ((index % 3) + 1)}
                  hideButton={true}
                />
              );
            })}
          </div>

          {currentItems.length === 0 && (
            <div style={{ textAlign: 'center', padding: '60px', color: '#9ca3af', fontSize: '1.1rem' }}>
              No experiences found for this city yet.
            </div>
          )}

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px', marginTop: '70px' }}>
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                style={{ 
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  width: '44px', height: '44px', borderRadius: '50%',
                  border: '1px solid #eaeaea', backgroundColor: '#fff',
                  cursor: currentPage === 1 ? 'not-allowed' : 'pointer', 
                  opacity: currentPage === 1 ? 0.4 : 1,
                  color: 'var(--color-text)',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.03)'
                }}
              >
                <ChevronLeft size={20} />
              </button>

              <div style={{ display: 'flex', gap: '8px' }}>
                {getPaginationGroup().map((pageNum) => (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    onMouseEnter={(e) => {
                      if (currentPage !== pageNum) {
                        e.currentTarget.style.backgroundColor = '#f9f9f9';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (currentPage !== pageNum) {
                        e.currentTarget.style.backgroundColor = 'transparent';
                      }
                    }}
                    style={{
                      width: '44px', height: '44px',
                      borderRadius: '50%',
                      border: 'none',
                      backgroundColor: currentPage === pageNum ? 'var(--color-primary)' : 'transparent',
                      color: currentPage === pageNum ? 'white' : '#6b7280',
                      fontWeight: currentPage === pageNum ? '600' : '500',
                      fontSize: '1rem',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    {pageNum}
                  </button>
                ))}
                
                {totalPages > 5 && currentPage < totalPages - 2 && (
                   <span style={{ display: 'flex', alignItems: 'flex-end', padding: '0 5px', color: '#9ca3af', fontWeight: 'bold' }}>...</span>
                )}
              </div>

              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                style={{ 
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  width: '44px', height: '44px', borderRadius: '50%',
                  border: '1px solid #eaeaea', backgroundColor: '#fff',
                  cursor: currentPage === totalPages ? 'not-allowed' : 'pointer', 
                  opacity: currentPage === totalPages ? 0.4 : 1,
                  color: 'var(--color-text)',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.03)'
                }}
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
};

export default Experiences;
