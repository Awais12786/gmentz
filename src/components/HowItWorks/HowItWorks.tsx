'use client';

import React from 'react';
import styles from './HowItWorks.module.css';

const processSteps = [
  {
    stepNum: '01',
    title: 'The Aspen Commission',
    desc: 'Serving as Chairman, leading strategic initiatives and fostering educational advancement and public service.',
    icon: 'account_balance'
  },
  {
    stepNum: '02',
    title: 'The Resource Exchange',
    desc: 'Member of the Board of Directors, contributing governance and oversight to empower community resources.',
    icon: 'group'
  },
  {
    stepNum: '03',
    title: 'The Winter Night Club',
    desc: 'Past President of the prestigious organization, promoting civic engagement and cultural enrichment.',
    icon: 'volunteer_activism'
  }
];

export default function HowItWorks() {
  return (
    <section className={styles.processSectionWrapper}>
      <div className={styles.processContainer}>
        
        {/* SECTION HEADER */}
        <div className={styles.processHeader}>
          <span className={styles.processTagline}>Leadership & Service</span>
          <h2 className={styles.processHeading}>Board Memberships & Philanthropy</h2>
        </div>

        {/* TIMELINE CONTAINER */}
        <div className={styles.timelineWrapper}>
          
          {processSteps.map((step, index) => (
            <div key={index} className={styles.timelineStep}>
              {/* Text Block */}
              <div className={styles.stepContent}>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.desc}</p>
                <div className={styles.stepDivider}></div>
              </div>
              
              {/* Number Indicator */}
              <div className={styles.stepIndicator}>
                <span className={styles.stepLabel}>Step</span>
                <span className={styles.stepNum}>{step.stepNum}</span>
              </div>
              
              {/* Visual Block */}
              <div className={styles.stepVisual}>
                <div className={styles.processIconWrap}>
                  <div className={styles.processIconCircle}>
                    <span className="material-symbols-outlined">{step.icon}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
