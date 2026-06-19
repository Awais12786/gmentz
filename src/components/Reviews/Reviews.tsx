'use client';

import React, { useState, useEffect, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import styles from './Reviews.module.css';

const reviewsData = [
  {
    initials: 'SS',
    color: '#102A43',
    name: 'Sam Sewell',
    title: 'Director at Best Self USA',
    text: '"David is brilliant! He is very competent and honorable. He has wisdom to add to all he does."'
  },
  {
    initials: 'DM',
    color: '#FFB800',
    name: 'Dayna McColley',
    title: 'Constitutional Studies Advocate',
    text: '"David\'s ability to explain complex constitutional concepts in such a clear, engaging manner is truly impressive. His books and teaching have helped me appreciate the brilliance of our founding documents."'
  },
  {
    initials: 'RJ',
    color: '#102A43',
    name: 'Robert Jenkins',
    title: 'Senior Partner, Jenkins & Associates',
    text: '"I have had the pleasure of co-counseling with David on several complex constitutional cases. His profound understanding of the law and meticulous attention to detail are unparalleled."'
  },
  {
    initials: 'EW',
    color: '#486581',
    name: 'Eleanor Wright',
    title: 'Former Client',
    text: '"When my constitutional rights were challenged, David provided not only exceptional legal representation but also genuine compassion. He is exactly the advocate you want in your corner."'
  },
  {
    initials: 'MT',
    color: '#FFB800',
    name: 'Marcus Thompson',
    title: 'Legal Scholar & Author',
    text: '"David Shestokas is a rare breed of attorney who combines deep historical knowledge with practical litigation skills. His insights into constitutional originalism are consistently brilliant."'
  },
  {
    initials: 'LB',
    color: '#102A43',
    name: 'Laura Bennett',
    title: 'Business Owner',
    text: '"The arbitration services provided by David were efficient, fair, and incredibly professional. He resolved our dispute with a level of insight that saved us years of litigation."'
  }
];

export default function Reviews() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: 'start' },
    [Autoplay({ delay: 5000, stopOnInteraction: false, stopOnMouseEnter: true })]
  );

  const [prevBtnEnabled, setPrevBtnEnabled] = useState(false);
  const [nextBtnEnabled, setNextBtnEnabled] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index: number) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);

  const onInit = useCallback((emblaApi: any) => {
    setScrollSnaps(emblaApi.scrollSnapList());
  }, []);

  const onSelect = useCallback((emblaApi: any) => {
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setPrevBtnEnabled(emblaApi.canScrollPrev());
    setNextBtnEnabled(emblaApi.canScrollNext());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    onInit(emblaApi);
    onSelect(emblaApi);
    emblaApi.on('reInit', onInit);
    emblaApi.on('reInit', onSelect);
    emblaApi.on('select', onSelect);
  }, [emblaApi, onInit, onSelect]);

  return (
    <section id="testimonials" className={styles.reviewsSection}>
      <div className={styles.reviewsContainer}>
        
        <div className={styles.reviewsHeader}>
          <span className={styles.reviewsTagline}>Testimonials & Recommendations</span>
          <h2 className={styles.reviewsTitle}>
            What Clients & Colleagues{' '}
            <span className={styles.titleHighlight}>
              Say
              <svg className={styles.underlineSvg} viewBox="0 0 200 20" preserveAspectRatio="none">
                <path d="M5,15 Q100,0 195,15" />
              </svg>
            </span>
          </h2>
        </div>

        <div className={styles.carouselWrapper}>
          <div className={styles.embla} ref={emblaRef}>
            <div className={styles.emblaContainer}>
              {reviewsData.map((review, index) => (
                <div key={index} className={styles.emblaSlide}>
                  <div className={styles.gridCard}>
                    <div className={styles.studentInfo}>
                      <div className={styles.studentAvatar} style={{ backgroundColor: review.color }}>
                        {review.initials}
                      </div>
                      <div className={styles.studentDetails}>
                        <h4>{review.name}</h4>
                        <p>{review.title}</p>
                      </div>
                    </div>
                    <p className={styles.reviewText}>{review.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.carouselControls}>
            <button
              className={`${styles.navButton} ${!prevBtnEnabled ? styles.disabled : ''}`}
              onClick={scrollPrev}
              disabled={!prevBtnEnabled}
              aria-label="Previous slide"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>

            <div className={styles.pagination}>
              {scrollSnaps.map((_, index) => (
                <button
                  key={index}
                  className={`${styles.dotButton} ${index === selectedIndex ? styles.dotSelected : ''}`}
                  onClick={() => scrollTo(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            <button
              className={`${styles.navButton} ${!nextBtnEnabled ? styles.disabled : ''}`}
              onClick={scrollNext}
              disabled={!nextBtnEnabled}
              aria-label="Next slide"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
