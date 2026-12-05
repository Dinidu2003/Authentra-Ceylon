import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import styles from './LanguageSelector.module.css';
import { Globe } from 'lucide-react';

const languages = [
  { code: 'en', name: 'English', flagUrl: 'https://flagcdn.com/w20/gb.png' },
  { code: 'fr', name: 'Français', flagUrl: 'https://flagcdn.com/w20/fr.png' },
  { code: 'de', name: 'Deutsch', flagUrl: 'https://flagcdn.com/w20/de.png' },
  { code: 'it', name: 'Italiano', flagUrl: 'https://flagcdn.com/w20/it.png' },
];

const LanguageSelector = () => {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const currentLangCode = i18n.resolvedLanguage || (i18n.language && i18n.language.split('-')[0]) || 'en';
  const currentLang = languages.find(lang => lang.code === currentLangCode) || languages[0];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const changeLanguage = (langCode) => {
    if (i18n.language === langCode) {
      setIsOpen(false);
      return;
    }

    const pathSegments = location.pathname.split('/').filter(Boolean);
    const currentPrefix = pathSegments[0];
    const isCurrentPrefixLang = ['en', 'fr', 'de', 'it'].includes(currentPrefix);
    
    const pathWithoutLang = isCurrentPrefixLang 
      ? '/' + pathSegments.slice(1).join('/') 
      : location.pathname;

    // Handle hash or query params
    const search = location.search;
    const hash = location.hash;
    
    const newPath = langCode === 'en'
      ? `${pathWithoutLang === '' ? '/' : pathWithoutLang}${search}${hash}`
      : `/${langCode}${pathWithoutLang === '/' ? '' : pathWithoutLang}${search}${hash}`;

    // Actually change the language in i18n happens in LangUpdater via Route match,
    // but setting it here provides immediate feedback
    i18n.changeLanguage(langCode);
    navigate(newPath);
    setIsOpen(false);
  };

  return (
    <div className={styles.selectorContainer} ref={dropdownRef}>
      <button 
        className={styles.selectorButton} 
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className={styles.icon}><img src={currentLang.flagUrl} alt={currentLang.code} style={{ width: '20px', borderRadius: '2px' }} /></span>
        <span className={styles.currentLang}>{currentLang.code.toUpperCase()} ▼</span>
      </button>

      {isOpen && (
        <ul className={styles.dropdown} role="listbox">
          {languages.map((lang) => (
            <li key={lang.code} role="option" aria-selected={lang.code === currentLang.code}>
              <button
                className={`${styles.dropdownItem} ${lang.code === currentLang.code ? styles.active : ''}`}
                onClick={() => changeLanguage(lang.code)}
              >
                <span className={styles.flag}><img src={lang.flagUrl} alt={lang.code} style={{ width: '20px', borderRadius: '2px' }} /></span>
                {lang.name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default LanguageSelector;
