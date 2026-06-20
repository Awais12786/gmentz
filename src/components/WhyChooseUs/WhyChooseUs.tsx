'use client';

import React from 'react';
import Link from 'next/link';
import styles from './WhyChooseUs.module.css';

const featuresData = [
  {
    icon: 'menu_book',
    title: '100+ Books Published',
    text: 'Prolific author covering topics from law to wealth management and personal success.'
  },
  {
    icon: 'public',
    title: '10M+ Global Network',
    text: 'Connected with millions of professionals worldwide through educational initiatives.'
  },
  {
    icon: 'workspace_premium',
    title: 'Triple ISO Certified Education Body',
    text: 'Leading GAFM with premier internationally recognized ISO certifications.'
  },
  {
    icon: 'group',
    title: '250K+ LinkedIn Followers',
    text: 'A massive following engaging with global thought leadership and advisory content.'
  }
];

export default function WhyChooseUs() {
  return (
    <section className={styles.trustSectionWrapper}>
      <div className={styles.trustContainer}>
        
        {/* LEFT SIDE: CARDS GRID */}
        <div className={styles.trustGrid}>
          {featuresData.map((feature, index) => (
            <div key={index} className={styles.trustCard}>
              <div className={styles.blobIcon}>
                <span className="material-symbols-outlined">{feature.icon}</span>
              </div>
              <h3 className={styles.trustCardTitle}>{feature.title}</h3>
              <p className={styles.trustCardText}>{feature.text}</p>
            </div>
          ))}
        </div>

        {/* RIGHT SIDE: CONTENT & CTA */}
        <div className={styles.trustContent}>
          
          <span className={styles.trustPill}>
            <span className="material-symbols-outlined">workspace_premium</span>
            Experience & Integrity
          </span>
          
          <h2 className={styles.trustHeading}>
            Unmatched Global <span className={styles.trustHighlight}>Credentials.</span>
          </h2>
          
          <p className={styles.trustDesc}>
            Hon. George Mentz combines extensive practical leadership experience, public integrity service, and profound legal knowledge to provide outstanding consulting, representation, and executive education globally.
          </p>
          
          <Link href="#contact" className={styles.solidBtn}>
            Request a Consultation
            <div className={styles.btnArrowWrap}>
              <span className="material-symbols-outlined">arrow_forward</span>
            </div>
          </Link>

        </div>

      </div>
    </section>
  );
}
