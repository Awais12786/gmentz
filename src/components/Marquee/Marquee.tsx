import React from 'react';
import styles from './Marquee.module.css';

const marqueeItems = [
  { value: '🎓', label: 'John Marshall Law School Cum Laude' },
  { value: '🌍', label: 'Trinity College Dublin' },
  { value: '🎙️', label: 'WGUF 98.9 Radio Host' },
  { value: '⚖️', label: 'Illinois State Arbitrator' },
];

export default function Marquee() {
  return (
    <div className={styles.marqueeLayeredContainer}>
      <div className={styles.marqueeBackAccentStripe}></div>
      <div className={styles.marqueeMainStripe}>
        <div className={styles.marqueeTrack}>
          {/* We duplicate the items to create the infinite scroll effect seamlessly */}
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <React.Fragment key={index}>
              <div className={styles.marqueeItem}>
                <span>{item.value}</span> {item.label}
              </div>
              <div className={styles.marqueeSeparator}>
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9L12 2Z"/>
                </svg>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
