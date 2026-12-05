import React from 'react';
import { useTranslation } from 'react-i18next';
import styles from '../PrivacyPolicy/LegalPage.module.css';
import PageTransition from '../../components/PageTransition/PageTransition';

const TermsConditions = () => {
  const { t } = useTranslation();
  return (
    <PageTransition>
      <div className={styles.pageContainer}>
      <div className={`container ${styles.contentContainer}`}>
        <h1 className={styles.title}>{t('termsConditions.title', 'Terms & Conditions')}</h1>
        <p className={styles.effectiveDate}>{t('termsConditions.effectiveDate')}</p>

        <section className={styles.section}>
          <h2>{t('termsConditions.s1.title')}</h2>
          <p>{t('termsConditions.s1.p1')}</p>
          <p>{t('termsConditions.s1.p2')}</p>
          <p>{t('termsConditions.s1.p3')}</p>
          <p>{t('termsConditions.s1.p4')}</p>
          <p>{t('termsConditions.s1.p5')}</p>
          <p>{t('termsConditions.s1.p6')}</p>
        </section>

        <section className={styles.section}>
          <h2>{t('termsConditions.s2.title')}</h2>
          <p>{t('termsConditions.s2.p1')}</p>
          <ul>
            <li>{t('termsConditions.s2.li1')}</li>
            <li>{t('termsConditions.s2.li2')}</li>
            <li>{t('termsConditions.s2.li3')}</li>
            <li>{t('termsConditions.s2.li4')}</li>
            <li>{t('termsConditions.s2.li5')}</li>
            <li>{t('termsConditions.s2.li6')}</li>
          </ul>
          <p>{t('termsConditions.s2.p2')}</p>
          <p>{t('termsConditions.s2.p3')}</p>
        </section>

        <section className={styles.section}>
          <h2>{t('termsConditions.s3.title')}</h2>
          <h3>{t('termsConditions.s3.sub1')}</h3>
          <p>{t('termsConditions.s3.p1')}</p>
          <h3>{t('termsConditions.s3.sub2')}</h3>
          <p>{t('termsConditions.s3.p2')}</p>
          <p>{t('termsConditions.s3.p3')}</p>
          <h3>{t('termsConditions.s3.sub3')}</h3>
          <p>{t('termsConditions.s3.p4')}</p>
          <ol>
            <li>{t('termsConditions.s3.li1')}</li>
            <li>{t('termsConditions.s3.li2')}</li>
            <li>{t('termsConditions.s3.li3')}</li>
          </ol>
          <p>{t('termsConditions.s3.p5')}</p>
          <p>{t('termsConditions.s3.p6')}</p>
        </section>

        <section className={styles.section}>
          <h2>{t('termsConditions.s4.title')}</h2>
          <h3>{t('termsConditions.s4.sub1')}</h3>
          <p>{t('termsConditions.s4.p1')}</p>
          <p>{t('termsConditions.s4.p2')}</p>
          <h3>{t('termsConditions.s4.sub2')}</h3>
          <p>{t('termsConditions.s4.p3')}</p>
          <p>{t('termsConditions.s4.p4')}</p>
          <p>{t('termsConditions.s4.p5')}</p>
          <h3>{t('termsConditions.s4.sub3')}</h3>
          <p>{t('termsConditions.s4.p6')}</p>
          <p>{t('termsConditions.s4.p7')}</p>
          <h3>{t('termsConditions.s4.sub4')}</h3>
          <p>{t('termsConditions.s4.p8')}</p>
          <ul>
            <li>{t('termsConditions.s4.li1')}</li>
            <li>{t('termsConditions.s4.li2')}</li>
            <li>{t('termsConditions.s4.li3')}</li>
            <li>{t('termsConditions.s4.li4')}</li>
            <li>{t('termsConditions.s4.li5')}</li>
          </ul>
          <p>{t('termsConditions.s4.p9')}</p>
        </section>

        <section className={styles.section}>
          <h2>{t('termsConditions.s5.title')}</h2>
          <h3>{t('termsConditions.s5.sub1')}</h3>
          <p>{t('termsConditions.s5.p1')}</p>
          <p>{t('termsConditions.s5.p2')}</p>
          <p>{t('termsConditions.s5.p3')}</p>
          <h3>{t('termsConditions.s5.sub2')}</h3>
          <p>{t('termsConditions.s5.p4')}</p>
          <p>{t('termsConditions.s5.p5')}</p>
          <h3>{t('termsConditions.s5.sub3')}</h3>
          <p>{t('termsConditions.s5.p6')}</p>
          <p>{t('termsConditions.s5.p7')}</p>
          <p>{t('termsConditions.s5.p8')}</p>
          <h3>{t('termsConditions.s5.sub4')}</h3>
          <p>{t('termsConditions.s5.p9')}</p>
          <p>{t('termsConditions.s5.p10')}</p>
        </section>

        <section className={styles.section}>
          <h2>{t('termsConditions.s6.title')}</h2>
          <p>{t('termsConditions.s6.p1')}</p>
          <p>{t('termsConditions.s6.p2')}</p>
          <ul>
            <li>{t('termsConditions.s6.li1')}</li>
            <li>{t('termsConditions.s6.li2')}</li>
            <li>{t('termsConditions.s6.li3')}</li>
          </ul>
          <p>{t('termsConditions.s6.p3')}</p>
          <p>{t('termsConditions.s6.p4')}</p>
        </section>

        <section className={styles.section}>
          <h2>{t('termsConditions.s7.title')}</h2>
          <p>{t('termsConditions.s7.p1')}</p>
          <p>{t('termsConditions.s7.p2')}</p>
          <ol>
            <li>{t('termsConditions.s7.li1')}</li>
            <li>{t('termsConditions.s7.li2')}</li>
            <li>{t('termsConditions.s7.li3')}</li>
            <li>{t('termsConditions.s7.li4')}</li>
          </ol>
          <p>{t('termsConditions.s7.p3')}</p>
          <p>{t('termsConditions.s7.p4')}</p>
          <p>{t('termsConditions.s7.p5')}</p>
        </section>

        <section className={styles.section}>
          <h2>{t('termsConditions.s8.title')}</h2>
          <p>{t('termsConditions.s8.p1')}</p>
          <ul>
            <li>{t('termsConditions.s8.li1')}</li>
            <li>{t('termsConditions.s8.li2')}</li>
            <li>{t('termsConditions.s8.li3')}</li>
            <li>{t('termsConditions.s8.li4')}</li>
            <li>{t('termsConditions.s8.li5')}</li>
            <li>{t('termsConditions.s8.li6')}</li>
          </ul>
          <p>{t('termsConditions.s8.p2')}</p>
        </section>

        <section className={styles.section}>
          <h2>{t('termsConditions.s9.title')}</h2>
          <p>{t('termsConditions.s9.p1')}</p>
          <p>{t('termsConditions.s9.p2')}</p>
          <p>{t('termsConditions.s9.p3')}</p>
          <p>{t('termsConditions.s9.p4')}</p>
        </section>

        <section className={styles.section}>
          <h2>{t('termsConditions.s10.title')}</h2>
          <p>{t('termsConditions.s10.p1')}</p>
          <p>{t('termsConditions.s10.p2')}</p>
          <p>{t('termsConditions.s10.p3')}</p>
          <p>{t('termsConditions.s10.p4')}</p>
        </section>

        <section className={styles.section}>
          <h2>{t('termsConditions.s11.title')}</h2>
          <p>{t('termsConditions.s11.p1')}</p>
          <ul>
            <li>{t('termsConditions.s11.li1')}</li>
            <li>{t('termsConditions.s11.li2')}</li>
            <li>{t('termsConditions.s11.li3')}</li>
            <li>{t('termsConditions.s11.li4')}</li>
            <li>{t('termsConditions.s11.li5')}</li>
          </ul>
          <p>{t('termsConditions.s11.p2')}</p>
          <p>{t('termsConditions.s11.p3')}</p>
          <p>{t('termsConditions.s11.p4')}</p>
        </section>

        <section className={styles.section}>
          <h2>{t('termsConditions.s12.title')}</h2>
          <p>{t('termsConditions.s12.p1')}</p>
          <p>{t('termsConditions.s12.p2')}</p>
          <p>{t('termsConditions.s12.p3')}</p>
          <ul>
            <li>{t('termsConditions.s12.li1')}</li>
            <li>{t('termsConditions.s12.li2')}</li>
            <li>{t('termsConditions.s12.li3')}</li>
            <li>{t('termsConditions.s12.li4')}</li>
          </ul>
          <p>{t('termsConditions.s12.p4')}</p>
        </section>

        <section className={styles.section}>
          <h2>{t('termsConditions.s13.title')}</h2>
          <p>{t('termsConditions.s13.p1')}</p>
          <p>{t('termsConditions.s13.p2')}</p>
          <p>{t('termsConditions.s13.p3')}</p>
          <ul>
            <li>{t('termsConditions.s13.li1')}</li>
            <li>{t('termsConditions.s13.li2')}</li>
            <li>{t('termsConditions.s13.li3')}</li>
            <li>{t('termsConditions.s13.li4')}</li>
          </ul>
          <p>{t('termsConditions.s13.p4')}</p>
        </section>

        <section className={styles.section}>
          <h2>{t('termsConditions.s14.title')}</h2>
          <p>{t('termsConditions.s14.p1')}</p>
          <p>{t('termsConditions.s14.p2')}</p>
          <p>{t('termsConditions.s14.p3')}</p>
          <p>{t('termsConditions.s14.p4')}</p>
        </section>

        <section className={styles.section}>
          <h2>{t('termsConditions.s15.title')}</h2>
          <p>{t('termsConditions.s15.p1')}</p>
          <p>{t('termsConditions.s15.p2')}</p>
          <p>{t('termsConditions.s15.p3')}</p>
          <p>{t('termsConditions.s15.p4')}</p>
        </section>

        <section className={styles.section}>
          <h2>{t('termsConditions.s16.title')}</h2>
          <p>{t('termsConditions.s16.p1')}</p>
          <p>{t('termsConditions.s16.p2')}</p>
        </section>

        <section className={styles.section}>
          <h2>{t('termsConditions.s17.title')}</h2>
          <p>{t('termsConditions.s17.p1')}</p>
          <p>{t('termsConditions.s17.p2')}</p>
          <p>{t('termsConditions.s17.p3')}</p>
          <p>{t('termsConditions.s17.p4')}</p>
        </section>

        <section className={styles.section}>
          <h2>{t('termsConditions.s18.title')}</h2>
          <p>{t('termsConditions.s18.p1')}</p>
          <p>{t('termsConditions.s18.p2')}</p>
          <p>{t('termsConditions.s18.p3')}</p>
          <p>{t('termsConditions.s18.p4')}</p>
        </section>

        <section className={styles.section}>
          <h2>{t('termsConditions.s19.title')}</h2>
          <p>{t('termsConditions.s19.p1')}</p>
          <p>{t('termsConditions.s19.p2')}</p>
          <p>{t('termsConditions.s19.p3')}</p>
          <p>{t('termsConditions.s19.p4')}</p>
        </section>

        <section className={styles.section}>
          <h2>{t('termsConditions.s20.title')}</h2>
          <p>{t('termsConditions.s20.p1')}</p>
          <p><strong>{t('termsConditions.s20.name')}</strong><br/>
          {t('termsConditions.s20.web')}<br/>
          {t('termsConditions.s20.email')}<br/>
          {t('termsConditions.s20.tel')}<br/>
          {t('termsConditions.s20.addr')}</p>
        </section>
      </div>
      </div>
    </PageTransition>
  );
};

export default TermsConditions;
