'use client';

import React from 'react';
import styles from './HowItWorks.module.css';

const processSteps = [
  {
    stepNum: '01',
    title: 'Initial Legal Assessment',
    desc: 'We begin by analyzing the facts of your situation, reviewing documents, and identifying the key legal and constitutional questions at play.',
    icon: 'find_in_page'
  },
  {
    stepNum: '02',
    title: 'Constitutional Review & Strategy',
    desc: 'David J. Shestokas designs a tailored legal framework, leveraging deep constitutional expertise to build a robust course of action.',
    icon: 'schema'
  },
  {
    stepNum: '03',
    title: 'Action & Resolution',
    desc: 'We initiate litigation, arbitration, or consulting processes to resolve your issue and defend your rights.',
    icon: 'gavel'
  }
];

export default function HowItWorks() {
  return (
    <section className={styles.processSectionWrapper}>
      <div className={styles.processContainer}>
        
        {/* SECTION HEADER */}
        <div className={styles.processHeader}>
          <span className={styles.processTagline}>Our Process</span>
          <h2 className={styles.processHeading}>How It Works: Guided Legal Representation</h2>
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
