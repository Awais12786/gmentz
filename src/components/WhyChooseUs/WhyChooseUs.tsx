'use client';

import React from 'react';
import Link from 'next/link';
import styles from './WhyChooseUs.module.css';

const featuresData = [
  {
    icon: 'work_history',
    title: '38+ Years Experience',
    text: 'A long and distinguished career in civil litigation, arbitration, and criminal prosecution.'
  },
  {
    icon: 'gavel',
    title: 'State Arbitrator',
    text: 'Appointed as a State of Illinois Arbitrator, resolving complex litigation cases.'
  },
  {
    icon: 'policy',
    title: 'Constitutional Authority',
    text: 'Author, speaker, and legal educator specializing in foundational American documents.'
  },
  {
    icon: 'shield',
    title: 'Public Integrity Record',
    text: 'Former Assistant State\'s Attorney and instrumental in expanding the AG\'s Public Integrity Bureau.'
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
            Why Choose David J. <span className={styles.trustHighlight}>Shestokas.</span>
          </h2>
          
          <p className={styles.trustDesc}>
            David J. Shestokas combines extensive practical courtroom experience, public integrity service, and profound constitutional knowledge to provide outstanding legal consulting, litigation representation, and arbitration services.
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
