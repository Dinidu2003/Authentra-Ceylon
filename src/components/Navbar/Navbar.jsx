import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Mail } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import styles from './Navbar.module.css';
import Button from '../Button/Button';
import LanguageSelector from '../LanguageSelector/LanguageSelector';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { t, i18n } = useTranslation();

  // Determine if we're on a page with a full hero that needs transparent nav at top
  // Handle language prefixed routes
  const pathSegments = location.pathname.split('/').filter(Boolean);
  const isHomePage = pathSegments.length === 0 || (pathSegments.length === 1 && ['en', 'fr', 'de', 'it'].includes(pathSegments[0]));

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on mount
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const currentLangCode = i18n.resolvedLanguage || (i18n.language && i18n.language.split('-')[0]) || 'en';
  const langPrefix = currentLangCode === 'en' ? '' : `/${currentLangCode}`;

  const navLinks = [
    { name: t('nav.discover'), path: `${langPrefix}/` },
    { name: t('nav.our_story'), path: `${langPrefix}/about` },
    { name: t('nav.experiences', 'Experiences'), path: `${langPrefix}/experiences` },
    { name: t('nav.journeys'), path: `${langPrefix}/journey` },
    { name: t('nav.connect'), path: `${langPrefix}/contact` },
  ];

  const isLegalPage = pathSegments.some(segment => 
    segment.includes('privacy') || segment.includes('terms')
  );

  const forceSolid = isLegalPage || (isMobileMenuOpen && !isScrolled);

  const headerClasses = [
    styles.header,
    isScrolled || isLegalPage ? styles.scrolled : '',
    forceSolid && !isScrolled && !isLegalPage ? styles.solidBackground : '',
  ].join(' ');

  const navbarClasses = [
    styles.navbar,
    forceSolid && !isScrolled && !isLegalPage ? styles.solidBackground : '',
  ].join(' ');

  return (
    <header className={headerClasses}>
      <div className={styles.topBar}>
        <div className={`container ${styles.topBarContainer}`}>
          <div className={styles.topBarLeft}>
            {/* Empty or add left-side items if needed */}
          </div>
          <div className={styles.topBarRight}>
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=info@authentraceylon.com" target="_blank" rel="noreferrer" className={styles.topBarLink}>
              <Mail size={14} /> info@authentraceylon.com
            </a>
            <div className={styles.desktopLanguageSelector}>
              <LanguageSelector />
            </div>
            <Button variant="secondary" to={`${langPrefix}/plan-tour`} className={styles.topBarBtn} style={{ padding: '0.4rem 1rem', fontSize: '0.8rem', marginLeft: '1rem' }}>
              {t('nav.plan_your_tour_top')}
            </Button>
          </div>
        </div>
      </div>

      <nav className={navbarClasses}>
        <div className={`container ${styles.navContainer}`}>
          <Link to={`${langPrefix}/`} className={styles.logo}>
            <img
              src="/logo.png"
              alt="Authentra Ceylon Logo"
            />
          </Link>

          <div className={`${styles.navLinks} ${isMobileMenuOpen ? styles.mobileOpen : ''}`}>
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`${styles.navLink} ${location.pathname === link.path || location.pathname === link.path + '/' ? styles.active : ''}`}
              >
                {link.name}
              </Link>
            ))}
            <div className={styles.mobileAction}>
              <Button variant="primary" to={`${langPrefix}/plan-tour`}>{t('nav.plan_tour')}</Button>
            </div>
            {/* Add LanguageSelector inside mobile menu for mobile view, but we hide it via CSS and show the one in navActions on desktop */}
            <div className={styles.mobileLanguageSelector}>
               <LanguageSelector />
            </div>
          </div>

          <div className={styles.navActions}>
            <button
              className={styles.mobileMenuToggle}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
