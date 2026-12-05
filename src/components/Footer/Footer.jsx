import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import styles from './Footer.module.css';

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

const TripAdvisorIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
    <path d="M12.012 3c-1.396 0-3.308.57-5.02 1.458-1.503.782-2.906 1.76-3.804 2.7-.097.102-.12.25-.054.373l1.107 2.06c.07.13.218.2.364.17l2.875-.584c.645-.13 1.345-.224 2.08-.28-1.464 1.378-2.394 3.322-2.394 5.485 0 4.195 3.415 7.61 7.61 7.61s7.61-3.415 7.61-7.61c0-2.163-.93-4.107-2.394-5.486.735.056 1.435.15 2.08.28l2.876.584c.146.03.293-.04.364-.17l1.107-2.06c.066-.123.043-.27-.054-.373-.898-.94-2.3-1.918-3.804-2.7C15.32 3.57 13.408 3 12.012 3zm-4.78 8.014c2.257 0 4.093 1.836 4.093 4.093 0 2.257-1.836 4.093-4.093 4.093-2.257 0-4.093-1.836-4.093-4.093 0-2.257 1.836-4.093 4.093-4.093zm9.536 0c2.257 0 4.093 1.836 4.093 4.093 0 2.257-1.836 4.093-4.093 4.093-2.257 0-4.093-1.836-4.093-4.093 0-2.257 1.836-4.093 4.093-4.093zM7.232 12.51c-1.434 0-2.597 1.163-2.597 2.597 0 1.434 1.163 2.597 2.597 2.597s2.597-1.163 2.597-2.597c0-1.434-1.163-2.597-2.597-2.597zm9.536 0c-1.434 0-2.597 1.163-2.597 2.597 0 1.434 1.163 2.597 2.597 2.597s2.597-1.163 2.597-2.597c0-1.434-1.163-2.597-2.597-2.597z" />
  </svg>
);

const Footer = () => {
  const { t, i18n } = useTranslation();
  const langPrefix = i18n.language === 'en' ? '' : `/${i18n.language}`;

  const [email, setEmail] = React.useState('');
  const [isSubscribed, setIsSubscribed] = React.useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 5000);
    }
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.glassContainer}>

        <div className={styles.infoRow}>
          <div className={styles.contactInfo}>
            <div className={styles.contactItem}>
              <Phone size={18} />
              <span><strong>{t('footer.contact.hotline', 'Hotline:')}</strong> <a href="https://wa.me/94776617434" target="_blank" rel="noreferrer" className={styles.contactLink}>+94 77 661 7434</a></span>
            </div>
            <div className={styles.contactItem}>
              <Mail size={18} />
              <span><strong>{t('footer.contact.email', 'Email:')}</strong> <a href="https://mail.google.com/mail/?view=cm&fs=1&to=info@authentraceylon.com" target="_blank" rel="noreferrer" className={styles.contactLink}>info@authentraceylon.com</a></span>
            </div>
            <div className={styles.contactItem}><MapPin size={18} style={{ flexShrink: 0 }} /> <span><strong>{t('footer.contact.address', 'Address:')}</strong> {t('footer.contact.addressValue', '291/40 Mandawila Road, Kesbawa, Piliyandala 10300, Sri Lanka')}</span></div>
            <div className={styles.contactItem}><Clock size={18} /> <span><strong>{t('footer.contact.openingHours', 'Opening Hours:')}</strong> {t('footer.contact.openingHoursValue', 'Mon - Sun, 9:00 AM - 6:00 PM')}</span></div>
          </div>

          <div className={styles.logoCol}>
            <img src="/logo1.jpeg" alt="Authentra Ceylon" className={styles.footerLogo} />
          </div>

          <div className={styles.socialCol}>
            <div className={styles.newsletterSection}>
              <div className={styles.stayConnected}>{t('footer.newsletter.stayConnected', 'Stay connected')}</div>
              <p className={styles.newsletterText}>{t('footer.newsletter.subscribeText', 'Subscribe to our newsletter for exclusive offers.')}</p>
              <form className={styles.newsletterForm} onSubmit={handleSubscribe}>
                <input
                  type="email"
                  placeholder={t('footer.newsletter.placeholder', 'Enter your email...')}
                  className={styles.emailInput}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className={styles.subscribeBtn}>{t('footer.newsletter.subscribeBtn', 'Subscribe')}</button>
              </form>
              <div className={`${styles.successMessage} ${isSubscribed ? styles.showSuccess : ''}`}>
                {t('footer.newsletter.successMsg', '✓ Successfully subscribed!')}
              </div>
            </div>

            <div className={styles.socialIcons}>
              <a href="https://www.instagram.com/authentraceylon/" target="_blank" rel="noreferrer" aria-label="Instagram"><InstagramIcon /></a>
              <a href="https://www.facebook.com/people/Authentra-Ceylon/61593533322078/" target="_blank" rel="noreferrer" aria-label="Facebook"><FacebookIcon /></a>
              <a href="https://www.tripadvisor.com.sg/Attraction_Review-g5496152-d34702401-Reviews-Authentra_Ceylon-Piliyandala_Western_Province.html" target="_blank" rel="noreferrer" aria-label="TripAdvisor"><TripAdvisorIcon /></a>
            </div>
          </div>
        </div>

        <div className={styles.navRow}>
          <div className={styles.navLinks}>
            <Link to={`${langPrefix}/`}>{t('footer.nav.discover', 'Discover')}</Link>
            <span className={styles.separator}>|</span>
            <Link to={`${langPrefix}/about`}>{t('footer.nav.ourStory', 'About Us')}</Link>
            <span className={styles.separator}>|</span>
            <Link to={`${langPrefix}/journey`}>{t('nav.journeys', 'Journeys')}</Link>
            <span className={styles.separator}>|</span>
            <Link to={`${langPrefix}/experiences`}>{t('footer.nav.destinations', 'Experiences')}</Link>
            <span className={styles.separator}>|</span>
            <Link to={`${langPrefix}/contact`}>{t('footer.nav.connect', 'Contact Us')}</Link>
            <span className={styles.separator}>|</span>
            <Link to={`${langPrefix}/privacy-policy`}>{t('footer.nav.privacyPolicy', 'Privacy Policy')}</Link>
            <span className={styles.separator}>|</span>
            <Link to={`${langPrefix}/terms-conditions`}>{t('footer.nav.termsConditions', 'Terms & Conditions')}</Link>
          </div>
        </div>

        <div className={styles.bottomRow}>
          <h1 className={styles.giantText}>AUTHENTRA</h1>
        </div>

        <div className={styles.copyrightRow}>
          &copy; {new Date().getFullYear()} {t('footer.copyright', 'Authentra Ceylon, All Rights Reserved')}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
