import React from 'react';
import { useTranslation } from 'react-i18next';
import styles from './LegalPage.module.css';
import PageTransition from '../../components/PageTransition/PageTransition';

const PrivacyPolicy = () => {
  const { t } = useTranslation();
  return (
    <PageTransition>
      <div className={styles.pageContainer}>
      <div className={`container ${styles.contentContainer}`}>
        <h1 className={styles.title}>{t('privacyPolicy.title', 'Privacy Policy')}</h1>
        <p className={styles.effectiveDate}>{t('privacyPolicy.effectiveDate')}</p>
        
        <section className={styles.section}>
          <h2>{t('privacyPolicy.s1.title')}</h2>
          <p>{t('privacyPolicy.s1.p1')}</p>
          <p>{t('privacyPolicy.s1.p2')}</p>
          <p>{t('privacyPolicy.s1.p3')}</p>
          <p>{t('privacyPolicy.s1.p4')}</p>
        </section>

        <section className={styles.section}>
          <h2>{t('privacyPolicy.s2.title')}</h2>
          <p>{t('privacyPolicy.s2.p1')}</p>
          <h3>{t('privacyPolicy.s2.sub1')}</h3>
          <ul>
            <li>{t('privacyPolicy.s2.li1_1')}</li>
            <li>{t('privacyPolicy.s2.li1_2')}</li>
            <li>{t('privacyPolicy.s2.li1_3')}</li>
          </ul>
          <h3>{t('privacyPolicy.s2.sub2')}</h3>
          <ul>
            <li>{t('privacyPolicy.s2.li2_1')}</li>
            <li>{t('privacyPolicy.s2.li2_2')}</li>
            <li>{t('privacyPolicy.s2.li2_3')}</li>
            <li>{t('privacyPolicy.s2.li2_4')}</li>
          </ul>
          <p>{t('privacyPolicy.s2.p2')}</p>
          
          <h3>{t('privacyPolicy.s2.sub3')}</h3>
          <p>{t('privacyPolicy.s2.p3')}</p>
          
          <h3>{t('privacyPolicy.s2.sub4')}</h3>
          <p>{t('privacyPolicy.s2.p4')}</p>
        </section>

        <section className={styles.section}>
          <h2>{t('privacyPolicy.s3.title')}</h2>
          <p>{t('privacyPolicy.s3.p1')}</p>
          <ul>
            <li>{t('privacyPolicy.s3.li1')}</li>
            <li>{t('privacyPolicy.s3.li2')}</li>
            <li>{t('privacyPolicy.s3.li3')}</li>
            <li>{t('privacyPolicy.s3.li4')}</li>
          </ul>
          <p>{t('privacyPolicy.s3.p2')}</p>
        </section>

        <section className={styles.section}>
          <h2>{t('privacyPolicy.s4.title')}</h2>
          <p>{t('privacyPolicy.s4.p1')}</p>
          <ul>
            <li>{t('privacyPolicy.s4.li1')}</li>
            <li>{t('privacyPolicy.s4.li2')}</li>
            <li>{t('privacyPolicy.s4.li3')}</li>
            <li>{t('privacyPolicy.s4.li4')}</li>
            <li>{t('privacyPolicy.s4.li5')}</li>
            <li>{t('privacyPolicy.s4.li6')}</li>
            <li>{t('privacyPolicy.s4.li7')}</li>
            <li>{t('privacyPolicy.s4.li8')}</li>
          </ul>
          <p>{t('privacyPolicy.s4.p2')}</p>
        </section>

        <section className={styles.section}>
          <h2>{t('privacyPolicy.s5.title')}</h2>
          <p>{t('privacyPolicy.s5.p1')}</p>
          <p>{t('privacyPolicy.s5.p2')}</p>
          <h3>{t('privacyPolicy.s5.sub1')}</h3>
          <p>{t('privacyPolicy.s5.p3')}</p>
          <h3>{t('privacyPolicy.s5.sub2')}</h3>
          <p>{t('privacyPolicy.s5.p4')}</p>
          <h3>{t('privacyPolicy.s5.sub3')}</h3>
          <p>{t('privacyPolicy.s5.p5')}</p>
          <p>{t('privacyPolicy.s5.p6')}</p>
        </section>

        <section className={styles.section}>
          <h2>{t('privacyPolicy.s6.title')}</h2>
          <p>{t('privacyPolicy.s6.p1')}</p>
          <p>{t('privacyPolicy.s6.p2')}</p>
          <p>{t('privacyPolicy.s6.p3')}</p>
        </section>

        <section className={styles.section}>
          <h2>{t('privacyPolicy.s7.title')}</h2>
          <p>{t('privacyPolicy.s7.p1')}</p>
          <p>{t('privacyPolicy.s7.p2')}</p>
          <p>{t('privacyPolicy.s7.p3')}</p>
        </section>

        <section className={styles.section}>
          <h2>{t('privacyPolicy.s8.title')}</h2>
          <p>{t('privacyPolicy.s8.p1')}</p>
          <p>{t('privacyPolicy.s8.p2')}</p>
        </section>

        <section className={styles.section}>
          <h2>{t('privacyPolicy.s9.title')}</h2>
          <p>{t('privacyPolicy.s9.p1')}</p>
          <p>{t('privacyPolicy.s9.p2')}</p>
          <p>{t('privacyPolicy.s9.p3')}</p>
          <p>{t('privacyPolicy.s9.p4')}</p>
        </section>

        <section className={styles.section}>
          <h2>{t('privacyPolicy.s10.title')}</h2>
          <p>{t('privacyPolicy.s10.p1')}</p>
          <p>{t('privacyPolicy.s10.p2')}</p>
          <p>{t('privacyPolicy.s10.p3')}</p>
        </section>

        <section className={styles.section}>
          <h2>{t('privacyPolicy.s11.title')}</h2>
          <p>{t('privacyPolicy.s11.p1')}</p>
          <ul>
            <li>{t('privacyPolicy.s11.li1')}</li>
            <li>{t('privacyPolicy.s11.li2')}</li>
            <li>{t('privacyPolicy.s11.li3')}</li>
            <li>{t('privacyPolicy.s11.li4')}</li>
            <li>{t('privacyPolicy.s11.li5')}</li>
            <li>{t('privacyPolicy.s11.li6')}</li>
          </ul>
          <p>{t('privacyPolicy.s11.p2')}</p>
          <p>{t('privacyPolicy.s11.p3')}</p>
        </section>

        <section className={styles.section}>
          <h2>{t('privacyPolicy.s12.title')}</h2>
          <p>{t('privacyPolicy.s12.p1')}</p>
          <p>{t('privacyPolicy.s12.p2')}</p>
        </section>

        <section className={styles.section}>
          <h2>{t('privacyPolicy.s13.title')}</h2>
          <p>{t('privacyPolicy.s13.p1')}</p>
          <p>{t('privacyPolicy.s13.p2')}</p>
          <p>{t('privacyPolicy.s13.p3')}</p>
        </section>

        <section className={styles.section}>
          <h2>{t('privacyPolicy.s14.title')}</h2>
          <p>{t('privacyPolicy.s14.p1')}</p>
          <p>{t('privacyPolicy.s14.p2')}</p>
        </section>

        <section className={styles.section}>
          <h2>{t('privacyPolicy.s15.title')}</h2>
          <p>{t('privacyPolicy.s15.p1')}</p>
          <p><strong>{t('privacyPolicy.s15.name')}</strong><br/>
          {t('privacyPolicy.s15.web')}<br/>
          {t('privacyPolicy.s15.email')}<br/>
          {t('privacyPolicy.s15.tel')}<br/>
          {t('privacyPolicy.s15.addr')}</p>
        </section>
      </div>
      </div>
    </PageTransition>
  );
};

export default PrivacyPolicy;
