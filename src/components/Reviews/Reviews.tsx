'use client';

import React, { useState, useEffect, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import styles from './Reviews.module.css';

const reviewsData = [
  {
    initials: 'ES',
    color: '#102A43',
    name: 'Enrico Salvagni',
    title: 'Professional Colleague',
    text: '"A visionary Pioneer in professional education. George Mentz consistently demonstrates an unparalleled commitment to elevating global standards."'
  },
  {
    initials: 'AH',
    color: '#FFB800',
    name: 'Dr. Abdulrahman Hashem',
    title: 'Industry Expert',
    text: '"Constantly shows integrity, honesty and professionalism. His guidance and expertise are highly respected in the international community."'
  },
  {
    initials: 'MJ',
    color: '#102A43',
    name: 'Michael Johnson',
    title: 'Executive Director',
    text: '"Hon. George Mentz is an exceptional leader and visionary in the fields of international law and wealth management. His insights are transformative."'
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
