import SEO from '../../components/SEO/SEO';
import React, { useState, useRef } from 'react';
import PageTransition from '../../components/PageTransition/PageTransition';
import Hero from '../../components/Hero/Hero';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import Button from '../../components/Button/Button';
import { MapPin, Phone, Mail, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import styles from './Contact.module.css';
// import destStyles from '../ExperiencesDetails/ExperiencesDetails.module.css'; // Removed missing dependency

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className={styles.faqItem}>
      <SEO title="Contact Authentra Ceylon | Sri Lanka Travel Experts" description="Get in touch with Authentra Ceylon to plan your luxury journey to Sri Lanka. We are here to help you every step of the way." />
      <div className={styles.faqQuestion} onClick={() => setIsOpen(!isOpen)}>
        {question}
        {isOpen ? <ChevronUp className={styles.icon} /> : <ChevronDown className={styles.icon} />}
      </div>
      {isOpen && <div className={styles.faqAnswer}>{answer}</div>}
    </div>
  );
};

const Contact = () => {
  const { t, i18n } = useTranslation();
  const langPrefix = i18n.language === 'en' ? '' : `/${i18n.language}`;

  const formContainerRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    try {
      const webhookUrl = 'https://hook.us2.make.com/b7c43dhyybpfbuy4618nghqkh6obge87';
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSuccess(true);
        setTimeout(() => {
          if (formContainerRef.current) {
            const y = formContainerRef.current.getBoundingClientRect().top + window.scrollY - 100;
            window.scrollTo({ top: y, behavior: 'smooth' });
          }
        }, 100);
      } else {
        const errorText = await response.text();
        console.error("Make Webhook Error:", response.status, errorText);
        setSubmitError(t('contact.form.errorSubmitting', { status: response.status }));
      }
    } catch (error) {
      console.error("Make Webhook Fetch Error:", error);
      setSubmitError(t('contact.form.errorFetch'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const faqs = [
    { question: t('contact.faq.items.q1'), answer: t('contact.faq.items.a1') },
    { question: t('contact.faq.items.q2'), answer: t('contact.faq.items.a2') },
    { question: t('contact.faq.items.q3'), answer: t('contact.faq.items.a3') },
    { question: t('contact.faq.items.q4'), answer: t('contact.faq.items.a4') }
  ];

  return (
    <PageTransition>
      <Hero
        title={t('contact.hero.title')}
        subtitle={t('contact.hero.subtitle')}
        image="/5.jpg"
        isMainHome={false}
        showButtons={false}
      />

      <section style={{ padding: '60px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 4rem auto' }}>
            <SectionTitle
              title={t('contact.begin.title')}
              subtitle={t('contact.begin.subtitle')}
            />
            <p style={{ fontSize: '1.1rem', color: 'var(--text-light)', lineHeight: '1.8', marginBottom: '1.5rem' }}>
              {t('contact.begin.p1')}
            </p>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-light)', lineHeight: '1.8', marginBottom: '2rem' }}>
              {t('contact.begin.p2')}
              <br /><br />
              <strong>Authentra Ceylon</strong><br />
              <em>{t('contact.begin.quote')}</em>
            </p>
            <Button variant="primary" to={`${langPrefix}/plan-tour`}>{t('contact.begin.btn')}</Button>
          </div>
          <SectionTitle
            title={t('contact.info.title')}
            subtitle={t('contact.info.subtitle')}
          />

          <div className={styles.contactWrapper}>
            <div className={styles.contactInfo}>
              <h3 className={styles.infoTitle}>{t('contact.info.connectTitle')}</h3>
              <p className={styles.infoDesc}>
                {t('contact.info.connectDesc')}
              </p>

              <ul className={styles.infoList}>
                <li>
                  <div className={styles.iconBox}><MapPin size={24} /></div>
                  <div>
                    <h4>{t('contact.info.office')}</h4>
                    <p>291/40 Mandawila Road<br />Kesbawa, Piliyandala 10300<br />Sri Lanka</p>
                  </div>
                </li>
                <li>
                  <div className={styles.iconBox}><Phone size={24} /></div>
                  <div>
                    <h4>{t('contact.info.phone')}</h4>
                    <p><a href="https://wa.me/94776617434" target="_blank" rel="noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>+94 77 661 7434</a></p>
                  </div>
                </li>
                <li>
                  <div className={styles.iconBox}><Mail size={24} /></div>
                  <div>
                    <h4>{t('contact.info.email')}</h4>
                    <p><a href="https://mail.google.com/mail/?view=cm&fs=1&to=info@authentraceylon.com" target="_blank" rel="noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>info@authentraceylon.com</a></p>
                  </div>
                </li>
                <li>
                  <div className={styles.iconBox}><Clock size={24} /></div>
                  <div>
                    <h4>{t('contact.info.social')}</h4>
                    <p>
                      <a href="https://www.instagram.com/authentraceylon/" target="_blank" rel="noreferrer" style={{ color: 'inherit', display: 'block', textDecoration: 'underline', marginBottom: '4px' }}>Instagram</a>
                      <a href="https://www.facebook.com/people/Authentra-Ceylon/61593533322078/" target="_blank" rel="noreferrer" style={{ color: 'inherit', display: 'block', textDecoration: 'underline', marginBottom: '4px' }}>Facebook</a>
                      <a href="https://www.tripadvisor.com.sg/Attraction_Review-g5496152-d34702401-Reviews-Authentra_Ceylon-Piliyandala_Western_Province.html" target="_blank" rel="noreferrer" style={{ color: 'inherit', display: 'block', textDecoration: 'underline' }}>TripAdvisor</a>
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className={styles.contactFormContainer} ref={formContainerRef}>
              {isSuccess ? (
                <div style={{ textAlign: 'center', padding: '3rem 2rem', backgroundColor: 'var(--bg-card)', borderRadius: 'var(--radius-card)', boxShadow: 'var(--shadow-default)' }}>
                  <h3 style={{ color: 'var(--primary)', marginBottom: '1rem', fontSize: '1.5rem' }}>{t('contact.form.successTitle')}</h3>
                  <p style={{ color: 'var(--text-light)', marginBottom: '2rem' }}>{t('contact.form.successDesc')}</p>
                  <Button variant="primary" onClick={() => { setIsSuccess(false); setFormData({ name: '', email: '', phone: '', message: '' }); }}>{t('contact.form.successBtn')}</Button>
                </div>
              ) : (
                <form className={styles.form} onSubmit={handleSubmit}>
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <input type="text" name="name" placeholder={t('contact.form.name')} value={formData.name} onChange={handleChange} required className={styles.formInput} />
                    </div>
                    <div className={styles.formGroup}>
                      <input type="email" name="email" placeholder={t('contact.form.email')} value={formData.email} onChange={handleChange} required className={styles.formInput} />
                    </div>
                  </div>
                  <div className={styles.formGroup}>
                    <input type="tel" name="phone" placeholder={t('contact.form.phone')} value={formData.phone} onChange={handleChange} className={styles.formInput} />
                  </div>
                  <div className={styles.formGroup}>
                    <textarea name="message" placeholder={t('contact.form.message')} rows="5" value={formData.message} onChange={handleChange} required className={`${styles.formInput} ${styles.formTextarea}`}></textarea>
                  </div>
                  {submitError && (
                    <div style={{ padding: '1rem', marginBottom: '1.5rem', backgroundColor: '#fee2e2', color: '#991b1b', borderRadius: '8px', textAlign: 'center' }}>
                      {submitError}
                    </div>
                  )}
                  <Button type="submit" variant="primary" disabled={isSubmitting} style={{ width: '100%', maxWidth: '100%' }}>
                    {isSubmitting ? t('contact.form.sending') : t('contact.form.send')}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Find Us Section (Map) */}
      <section style={{ padding: '60px 0', backgroundColor: '#f9f9f9' }}>
        <div className="container">
          <SectionTitle
            title={t('contact.findUs.title')}
            subtitle={t('contact.findUs.subtitle')}
          />
          <p style={{ textAlign: 'center', marginBottom: '2rem', color: 'var(--text-light)' }}>{t('contact.findUs.desc')}</p>
          <div style={{ width: '100%', height: '450px', borderRadius: '12px', overflow: 'hidden', boxShadow: 'var(--shadow-soft)' }}>
            <iframe
              src="https://maps.google.com/maps?q=291%2F40%20Mandawila%20Road,%20Kesbawa,%20Piliyandala%2010300,%20Sri%20Lanka&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Piliyandala Map"
            ></iframe>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section style={{ padding: '60px 0' }}>
        <div className="container">
          <SectionTitle
            title={t('contact.faq.title')}
            subtitle={t('contact.faq.subtitle')}
          />
          <div className={styles.faqContainer}>
            {faqs.map((faq, idx) => (
              <FAQItem key={idx} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Contact;
