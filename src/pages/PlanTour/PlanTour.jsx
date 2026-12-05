import SEO from '../../components/SEO/SEO';
import React, { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import PageTransition from '../../components/PageTransition/PageTransition';
import Hero from '../../components/Hero/Hero';
import Button from '../../components/Button/Button';
import { Check } from 'lucide-react';
import styles from './PlanTour.module.css';

const ImageCard = ({ src, label, subLabel, selected, onClick, contain = false }) => (
  <div className={`${styles.imageCard} ${selected ? styles.selected : ''}`} onClick={onClick}>
    <div className={styles.imageWrapper}>
      <img src={src} alt={label} className={contain ? styles.containImage : ''} />
    </div>
    <span className={styles.imageLabel}>{label}</span>
    {subLabel && <span className={styles.imageSubLabel}>{subLabel}</span>}
    <div className={styles.checkmark}>
      <Check size={16} strokeWidth={3} />
    </div>
  </div>
);

const Counter = ({ label, value, onChange }) => (
  <div>
    <label className={styles.formLabel}>{label}</label>
    <div className={styles.counterControl}>
      <button type="button" className={styles.counterBtn} onClick={() => onChange(Math.max(0, value - 1))}>−</button>
      <span className={styles.counterValue}>{value}</span>
      <button type="button" className={styles.counterBtn} onClick={() => onChange(value + 1)}>+</button>
    </div>
  </div>
);

const initialFormData = {
  arrivalDate: '',
  departureDate: '',
  duration: 7,
  budget: 5000,
  flightsBooked: null,
  travellerType: '',
  travellerCounts: { adults: 2, infants: 0, childrenBelow6: 0, childrenBelow12: 0 },
  experiences: [],
  accommodations: [],
  mealPlan: '',
  holidayIdeas: '',
  specialRequests: [],
  travelPace: '',
  contactName: '',
  contactEmail: '',
  contactCountry: '',
  contactPhone: '',
  howDidYouHear: ''
};

const PlanTour = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState(initialFormData);
  const formContainerRef = useRef(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const toggleArrayItem = (arrayName, item) => {
    setFormData(prev => ({
      ...prev,
      [arrayName]: prev[arrayName].includes(item)
        ? prev[arrayName].filter(i => i !== item)
        : [...prev[arrayName], item]
    }));
  };

  const updateField = (field, value) => setFormData(prev => ({ ...prev, [field]: value }));
  const updateCount = (field, value) => setFormData(prev => ({
    ...prev,
    travellerCounts: { ...prev.travellerCounts, [field]: value }
  }));

  const specialRequestOptions = [
    "Dietary requirements", "Special occasions", "Accessibility requirements",
    "Mobility considerations", "Children's requirements", "Preferred travel pace",
    "Room preferences", "Any other special requests"
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    try {
      const makeWebhookUrl = 'https://hook.us2.make.com/so7i4euk8g82u6xrunyb7djbtinuqmdr';

      const payload = {
        arrivalDate: formData.arrivalDate,
        departureDate: formData.departureDate,
        travelDuration: formData.duration,
        budgetPerPerson: formData.budget,
        flightBooked: formData.flightsBooked,
        travellerType: formData.travellerType,
        adults: formData.travellerCounts.adults,
        infants: formData.travellerCounts.infants,
        childrenBelow6: formData.travellerCounts.childrenBelow6,
        childrenBelow12: formData.travellerCounts.childrenBelow12,
        experiences: formData.experiences,
        accommodationStyle: formData.accommodations,
        mealPlan: formData.mealPlan,
        holidayIdeas: formData.holidayIdeas,
        specialRequests: formData.specialRequests,
        travelPace: formData.travelPace,
        fullName: formData.contactName,
        email: formData.contactEmail,
        nationality: formData.contactCountry,
        phone: formData.contactPhone,
        referralSource: formData.howDidYouHear
      };

      const response = await fetch(makeWebhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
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
        setSubmitError(t('plan.s11.errorSubmitting', { status: response.status, defaultValue: `Failed to submit: Server responded with status ${response.status}.` }));
      }
    } catch (error) {
      console.error("Make Webhook Fetch Error:", error);
      setSubmitError(t('plan.s11.errorFetch', { defaultValue: 'An error occurred. Please check your connection and try again.' }));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageTransition>
      <SEO title="Plan Your Sri Lanka Tour | Tailor-Made Itineraries" description="Start planning your perfect Sri Lankan vacation with our expert travel specialists at Authentra Ceylon." />
      <Hero
        title={t('plan.hero.title', { defaultValue: 'Create Your Perfect Sri Lankan Journey' })}
        subtitle={t('plan.hero.subtitle', { defaultValue: 'Your journey should be as unique as you are.' })}
        image="/1.jpg"
        isMainHome={false}
        showButtons={false}
      />

      <section className={styles.planTourSection}>
        <div className="container">
          <div className={styles.planTourWrapper} ref={formContainerRef}>


            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <p className={styles.sectionDesc}>
                {t('plan.intro.p1', { defaultValue: 'Tell us what you would like to see, experience and explore, and our travel specialists will create a personalised Sri Lankan itinerary around your interests, travel style and pace.' })}
              </p>
              <br />
              <p className={styles.sectionDesc}>
                {t('plan.intro.p2', { defaultValue: 'From ancient kingdoms and sacred temples to tea plantations, tropical beaches, wildlife safaris and hidden village experiences, let us help you discover Sri Lanka beyond the ordinary.' })}
              </p>
            </div>

            {isSuccess ? (
              <div style={{ textAlign: 'center', padding: '4rem 2rem', backgroundColor: 'var(--bg-card)', borderRadius: 'var(--radius-card)', boxShadow: 'var(--shadow-default)' }}>
                <h2 className={styles.sectionTitle} style={{ color: 'var(--primary)' }}>{t('plan.success.title', { defaultValue: 'Thank you for reaching out!' })}</h2>
                <p className={styles.sectionDesc} style={{ maxWidth: '600px', margin: '0 auto 2rem' }}>
                  {t('plan.success.desc', { defaultValue: 'We have successfully received your travel preferences. Our travel specialists will review your details and get back to you shortly with a personalized itinerary.' })}
                </p>
                <Button variant="primary" onClick={() => { setIsSuccess(false); setFormData(initialFormData); }}>{t('plan.success.btn', { defaultValue: 'Plan Another Trip' })}</Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>

                {/* Error banner moved to bottom near submit button */}

                {/* 01. Trip Details */}
                <div className={styles.sectionHeader}>
                  <h2 className={styles.sectionTitle}>{t('plan.s1.title', { defaultValue: '01. Your Trip Details' })}</h2>
                  <p className={styles.sectionDesc}>{t('plan.s1.desc', { defaultValue: 'Request Your Tailor-Made Tour. Please share a few details about your trip.' })}</p>
                </div>
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label className={styles.formLabel}>{t('plan.s1.arrival', { defaultValue: 'Arrival Date*' })}</label>
                    <input type="date" className={styles.formInput} value={formData.arrivalDate} onChange={e => updateField('arrivalDate', e.target.value)} required />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.formLabel}>{t('plan.s1.departure', { defaultValue: 'Departure Date*' })}</label>
                    <input type="date" className={styles.formInput} value={formData.departureDate} onChange={e => updateField('departureDate', e.target.value)} required />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>{t('plan.s1.duration', { defaultValue: 'Travel Duration* (Days)' })}</label>
                  <div className={styles.sliderWrapper}>
                    <input type="range" min="1" max="60" className={styles.sliderInput} value={formData.duration} onChange={e => updateField('duration', parseInt(e.target.value))} />
                    <span className={styles.sliderValue}>{formData.duration} {formData.duration === 60 ? 'days+' : 'days'}</span>
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>{t('plan.s1.budget', { defaultValue: 'Approximate Budget Per Person (Optional)' })}</label>
                  <div className={styles.sliderWrapper}>
                    <input type="range" min="500" max="20000" step="100" className={styles.sliderInput} value={formData.budget} onChange={e => updateField('budget', parseInt(e.target.value))} />
                    <span className={styles.sliderValue}>USD {formData.budget.toLocaleString()}+</span>
                  </div>
                </div>

                {/* 02. Flights */}
                <div className={styles.sectionHeader} style={{ marginTop: '4rem' }}>
                  <h2 className={styles.sectionTitle}>{t('plan.s2.title', { defaultValue: '02. Have you booked your flight tickets yet?' })}</h2>
                  <p className={styles.sectionDesc}>{t('plan.s2.desc', { defaultValue: 'Please note that our agency does not offer flights.' })}</p>
                </div>
                <div className={styles.formGroup}>
                  <div className={styles.radioGroup}>
                    <div className={`${styles.radioBtn} ${formData.flightsBooked === true ? styles.selected : ''}`} onClick={() => updateField('flightsBooked', true)}>{t('plan.s2.yes', { defaultValue: 'Yes' })}</div>
                    <div className={`${styles.radioBtn} ${formData.flightsBooked === false ? styles.selected : ''}`} onClick={() => updateField('flightsBooked', false)}>{t('plan.s2.no', { defaultValue: 'No' })}</div>
                  </div>
                </div>

                {/* 03. Travellers */}
                <div className={styles.sectionHeader} style={{ marginTop: '4rem' }}>
                  <h2 className={styles.sectionTitle}>{t('plan.s3.title', { defaultValue: '03. Who Is Travelling?' })}</h2>
                  <p className={styles.sectionDesc}>{t('plan.s3.desc', { defaultValue: 'Tell Us About Your Travellers' })}</p>
                </div>
                <div className={styles.imageGrid}>
                  <ImageCard src="/plan/Travellers/Solo.png" label={t('plan.s3.types.solo.label', { defaultValue: 'Solo Traveller' })} subLabel={t('plan.s3.types.solo.sub', { defaultValue: 'A personalised journey designed around you.' })} selected={formData.travellerType === 'Solo'} onClick={() => updateField('travellerType', 'Solo')} contain />
                  <ImageCard src="/plan/Travellers/Couple.jfif" label={t('plan.s3.types.couple.label', { defaultValue: 'Couple' })} subLabel={t('plan.s3.types.couple.sub', { defaultValue: 'Romantic escapes, shared adventures.' })} selected={formData.travellerType === 'Couple'} onClick={() => updateField('travellerType', 'Couple')} contain />
                  <ImageCard src="/plan/Travellers/Family.png" label={t('plan.s3.types.family.label', { defaultValue: 'Family' })} subLabel={t('plan.s3.types.family.sub', { defaultValue: 'Comfortable experiences for all ages.' })} selected={formData.travellerType === 'Family'} onClick={() => updateField('travellerType', 'Family')} contain />
                  <ImageCard src="/plan/Travellers/37.jpeg" label={t('plan.s3.types.group.label', { defaultValue: 'Group' })} subLabel={t('plan.s3.types.group.sub', { defaultValue: 'For families, friends or larger groups.' })} selected={formData.travellerType === 'Group'} onClick={() => updateField('travellerType', 'Group')} contain />
                </div>

                <div className={styles.breakdownGrid}>
                  <Counter label={t('plan.s3.counts.adults', { defaultValue: 'Adults' })} value={formData.travellerCounts.adults} onChange={(val) => updateCount('adults', val)} />
                  <Counter label={t('plan.s3.counts.infants', { defaultValue: 'Infants Below 2' })} value={formData.travellerCounts.infants} onChange={(val) => updateCount('infants', val)} />
                  <Counter label={t('plan.s3.counts.child6', { defaultValue: 'Children Below 6' })} value={formData.travellerCounts.childrenBelow6} onChange={(val) => updateCount('childrenBelow6', val)} />
                  <Counter label={t('plan.s3.counts.child12', { defaultValue: 'Children Below 12' })} value={formData.travellerCounts.childrenBelow12} onChange={(val) => updateCount('childrenBelow12', val)} />
                </div>

                {/* 04. Experiences */}
                <div className={styles.sectionHeader} style={{ marginTop: '4rem' }}>
                  <h2 className={styles.sectionTitle}>{t('plan.s4.title', { defaultValue: '04. What Would You Like to Experience?' })}</h2>
                  <p className={styles.sectionDesc}>{t('plan.s4.desc', { defaultValue: 'Select as many activities as you like. Your choices will help us create an itinerary that feels truly yours.' })}</p>
                </div>
                <div className={styles.imageGridSmall}>
                  {[
                    { id: "Off-the-Beaten-Path", img: "/plan/Experiences/Off-the-Beaten-Path Experiences.jpg" },
                    { id: "Tea Plantations", img: "/plan/Experiences/Tea Plantations & Tea Factory Visits.jpg" },
                    { id: "Wildlife Safaris", img: "/plan/Experiences/Wildlife Safaris.jpg" },
                    { id: "Birdwatching", img: "/plan/Experiences/Birdwatching.jpg" },
                    { id: "Whale Watching", img: "/plan/Experiences/Whale & Dolphin Watching.jpg" },
                    { id: "Adventure", img: "/plan/Experiences/Adventure activities.jfif" },
                    { id: "Cycling", img: "/plan/Experiences/Cycling.jfif" },
                    { id: "Hiking", img: "/plan/Experiences/Hiking.jpg" },
                    { id: "Cultural", img: "/plan/Experiences/Cultural Experiences.png" },
                    { id: "Temples", img: "/plan/Experiences/Temples & Ancient Sites.jpg" },
                    { id: "Arts and Crafts", img: "/plan/Experiences/art.jpg" },
                    { id: "Village Life", img: "/plan/Experiences/Village & Local Life.png" },
                    { id: "Local Food", img: "/plan/Experiences/Local Food Experiences.jpeg" },
                    { id: "Farm Experiences", img: "/plan/Experiences/Farm Experiences.jfif" },
                    { id: "Honeymoon", img: "/plan/Experiences/Honeymoon & Romance.jfif" },
                    { id: "Water Activities", img: "/plan/Experiences/Water based activities.jfif" }
                  ].map(exp => (
                    <ImageCard
                      key={exp.id}
                      src={exp.img}
                      label={t(`plan.s4.experiences.${exp.id}`, { defaultValue: exp.id })}
                      selected={formData.experiences.includes(exp.id)}
                      onClick={() => toggleArrayItem('experiences', exp.id)}
                    />
                  ))}
                </div>

                {/* 05. Accommodation */}
                <div className={styles.sectionHeader} style={{ marginTop: '4rem' }}>
                  <h2 className={styles.sectionTitle}>{t('plan.s5.title', { defaultValue: '05. Accommodation Preferences' })}</h2>
                  <p className={styles.sectionDesc}>{t('plan.s5.desc', { defaultValue: 'Choose the accommodation style that best matches your travel preferences.' })}</p>
                </div>
                <div className={styles.imageGrid}>
                  {[
                    { id: "Luxury Hotel", img: "/plan/Accommodation/Luxury Hotel.webp" },
                    { id: "Boutique Hotel", img: "/plan/Accommodation/Boutique Hotel.jpg" },
                    { id: "Beach Resort", img: "/plan/Accommodation/Beach Resort.jpg" },
                    { id: "Eco Lodge", img: "/plan/Accommodation/Eco Lodge.jpg" },
                    { id: "Guesthouse / Homestay", img: "/plan/Accommodation/Guesthouse  Homestay.jpg" },
                    { id: "Luxury Camp", img: "/plan/Accommodation/Luxury Camp.jfif" },
                    { id: "Standard Hotel", img: "/plan/Accommodation/Standard Hotel.jfif" }
                  ].map(acc => (
                    <ImageCard
                      key={acc.id}
                      src={acc.img}
                      label={t(`plan.s5.accs.${acc.id}`, { defaultValue: acc.id })}
                      selected={formData.accommodations.includes(acc.id)}
                      onClick={() => toggleArrayItem('accommodations', acc.id)}
                    />
                  ))}
                </div>

                {/* 06. Meal Plan */}
                <div className={styles.sectionHeader} style={{ marginTop: '4rem' }}>
                  <h2 className={styles.sectionTitle}>{t('plan.s6.title', { defaultValue: '06. Preferred Meal Plan' })}</h2>
                </div>
                <div className={styles.imageGrid}>
                  {[
                    { id: "Breakfast", img: "/plan/Meal Plan/Breakfast.jpeg" },
                    { id: "Half Board", img: "/plan/Meal Plan/Lunch.jpeg" },
                    { id: "Full Board", img: "/plan/Meal Plan/Dinner.jpeg" },
                    { id: "All Inclusive", img: "/plan/Meal Plan/All inclusive.jpeg" }
                  ].map(meal => (
                    <ImageCard
                      key={meal.id}
                      src={meal.img}
                      label={t(`plan.s6.meals.${meal.id}`, { defaultValue: meal.id })}
                      selected={formData.mealPlan === meal.id}
                      onClick={() => updateField('mealPlan', meal.id)}
                      contain
                    />
                  ))}
                </div>

                {/* 07. Dream Trip */}
                <div className={styles.sectionHeader} style={{ marginTop: '4rem' }}>
                  <h2 className={styles.sectionTitle}>{t('plan.s7.title', { defaultValue: '07. Tell Us About Your Dream Trip' })}</h2>
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>{t('plan.s7.ideas', { defaultValue: 'Your Holiday Ideas (Optional)' })}</label>
                  <p className={styles.sectionDesc} style={{ marginBottom: '1rem' }}>{t('plan.s7.ideasDesc', { defaultValue: 'Tell us about places you would like to visit, activities you definitely want to include, or anything else you would love to experience.' })}</p>
                  <textarea
                    className={styles.formInput}
                    rows="5"
                    value={formData.holidayIdeas}
                    onChange={e => updateField('holidayIdeas', e.target.value)}
                    placeholder={t('plan.s7.ideasPlace', { defaultValue: 'Share your thoughts here...' })}
                  ></textarea>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>{t('plan.s7.requests', { defaultValue: 'Special Requests (Optional)' })}</label>
                  <div className={styles.checkboxList}>
                    {specialRequestOptions.map(req => (
                      <label key={req} className={styles.checkboxItem}>
                        <input
                          type="checkbox"
                          checked={formData.specialRequests.includes(req)}
                          onChange={() => toggleArrayItem('specialRequests', req)}
                        />
                        <span>{t(`plan.s7.reqList.${req}`, { defaultValue: req })}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* 08. Travel Pace */}
                <div className={styles.sectionHeader} style={{ marginTop: '4rem' }}>
                  <h2 className={styles.sectionTitle}>{t('plan.s8.title', { defaultValue: '08. Your Travel Pace' })}</h2>
                </div>
                <div className={styles.formGroup}>
                  <div className={styles.radioGroup}>
                    <div className={`${styles.radioBtn} ${formData.travelPace === 'Relaxed' ? styles.selected : ''}`} onClick={() => updateField('travelPace', 'Relaxed')}>
                      <strong>{t('plan.s8.paces.Relaxed.title', { defaultValue: 'Relaxed' })}</strong><br />
                      <span style={{ fontSize: '0.85rem', fontWeight: 'normal' }}>{t('plan.s8.paces.Relaxed.desc', { defaultValue: 'Take your time, enjoy longer stays' })}</span>
                    </div>
                    <div className={`${styles.radioBtn} ${formData.travelPace === 'Balanced' ? styles.selected : ''}`} onClick={() => updateField('travelPace', 'Balanced')}>
                      <strong>{t('plan.s8.paces.Balanced.title', { defaultValue: 'Balanced' })}</strong><br />
                      <span style={{ fontSize: '0.85rem', fontWeight: 'normal' }}>{t('plan.s8.paces.Balanced.desc', { defaultValue: 'Sightseeing + relaxation' })}</span>
                    </div>
                    <div className={`${styles.radioBtn} ${formData.travelPace === 'Active' ? styles.selected : ''}`} onClick={() => updateField('travelPace', 'Active')}>
                      <strong>{t('plan.s8.paces.Active.title', { defaultValue: 'Active' })}</strong><br />
                      <span style={{ fontSize: '0.85rem', fontWeight: 'normal' }}>{t('plan.s8.paces.Active.desc', { defaultValue: 'More activities & exploration' })}</span>
                    </div>
                  </div>
                </div>

                {/* {t('plan.s9.title', {defaultValue: '09. Contact Details'})} */}
                <div className={styles.sectionHeader} style={{ marginTop: '4rem' }}>
                  <h2 className={styles.sectionTitle}>09. Contact Details</h2>
                  <p className={styles.sectionDesc}>{t('plan.s9.desc', { defaultValue: 'Almost There! Now tell us where we can send your personalised tour proposal.' })}</p>
                </div>
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label className={styles.formLabel}>{t('plan.s9.name', { defaultValue: 'Full Name*' })}</label>
                    <input type="text" className={styles.formInput} value={formData.contactName} onChange={e => updateField('contactName', e.target.value)} required />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.formLabel}>{t('plan.s9.email', { defaultValue: 'Email Address*' })}</label>
                    <input type="email" className={styles.formInput} value={formData.contactEmail} onChange={e => updateField('contactEmail', e.target.value)} required />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.formLabel}>{t('plan.s9.country', { defaultValue: 'Nationality / Country*' })}</label>
                    <input type="text" className={styles.formInput} value={formData.contactCountry} onChange={e => updateField('contactCountry', e.target.value)} required />
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.formLabel}>{t('plan.s9.phone', { defaultValue: 'Phone Number (Optional)' })}</label>
                    <input type="tel" className={styles.formInput} value={formData.contactPhone} onChange={e => updateField('contactPhone', e.target.value)} />
                  </div>
                </div>

                {/* {t('plan.s10.title', {defaultValue: '10. How Did You Hear About Us?'})} */}
                <div className={styles.sectionHeader} style={{ marginTop: '2rem' }}>
                  <h2 className={styles.sectionTitle}>10. How Did You Hear About Us?</h2>
                </div>
                <div className={styles.formGroup}>
                  <select className={styles.formInput} value={formData.howDidYouHear} onChange={e => updateField('howDidYouHear', e.target.value)}>
                    <option value="">{t('plan.s10.select', { defaultValue: 'Please select...' })}</option>
                    <option value="Search Engine">{t('plan.s10.options.Search Engine', { defaultValue: 'Search Engine — Google, Bing, etc.' })}</option>
                    <option value="Social Media">{t('plan.s10.options.Social Media', { defaultValue: 'Social Media — Facebook, Instagram, etc.' })}</option>
                    <option value="Friend/Family">{t('plan.s10.options.Friend/Family', { defaultValue: 'Friend or Family Recommendation' })}</option>
                    <option value="Travel Advisor">{t('plan.s10.options.Travel Advisor', { defaultValue: 'Travel Advisor / Travel Agent' })}</option>
                    <option value="Returning Guest">{t('plan.s10.options.Returning Guest', { defaultValue: 'Returning Guest' })}</option>
                    <option value="Hotel/Partner">{t('plan.s10.options.Hotel/Partner', { defaultValue: 'Hotel or Partner Recommendation' })}</option>
                    <option value="Blog">{t('plan.s10.options.Blog', { defaultValue: 'Travel Website / Blog' })}</option>
                    <option value="Event">{t('plan.s10.options.Event', { defaultValue: 'Travel Fair or Event' })}</option>
                    <option value="Word of Mouth">{t('plan.s10.options.Word of Mouth', { defaultValue: 'Word of mouth' })}</option>
                    <option value="Other">{t('plan.s10.options.Other', { defaultValue: 'Other' })}</option>
                  </select>
                </div>

                {/* 11. Privacy & Submit */}
                <div className={styles.sectionHeader} style={{ marginTop: '4rem' }}>
                  <h2 className={styles.sectionTitle}>{t('plan.s11.title', { defaultValue: '11. Your Privacy' })}</h2>
                  <p className={styles.sectionDesc}>{t('plan.s11.desc', { defaultValue: 'Your information will only be used to understand your travel requirements, prepare your personalised itinerary and communicate with you regarding your journey.' })}</p>
                </div>
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                  <p className={styles.sectionDesc} style={{ color: 'var(--text-main)', fontWeight: '500' }}>
                    <strong>{t('plan.s11.storyTitle', { defaultValue: 'Your Sri Lanka Story Starts Here' })}</strong><br />
                    {t('plan.s11.storyDesc', { defaultValue: 'Whether you dream of exploring ancient cities, walking through misty tea plantations, watching elephants in the wild, learning to cook a traditional Sri Lankan meal, discovering hidden villages or simply relaxing beside the ocean, we are here to bring your ideas together.' })}
                  </p>
                </div>

                <div style={{ textAlign: 'center' }}>
                  {submitError && (
                    <div style={{ padding: '1rem', marginBottom: '2rem', backgroundColor: '#fee2e2', color: '#991b1b', borderRadius: '8px', display: 'inline-block', maxWidth: '400px', width: '100%' }}>
                      {submitError}
                    </div>
                  )}
                  <br />
                  <Button variant="primary" type="submit" className={styles.submitBtn} style={{ maxWidth: '400px' }} disabled={isSubmitting}>
                    {isSubmitting ? t('plan.s11.submitting', { defaultValue: 'Submitting...' }) : t('plan.s11.submit', { defaultValue: 'Request Your Tailor-Made Tour' })}
                  </Button>
                </div>

              </form>
            )}
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default PlanTour;
