'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import styles from './FAQ.module.css';

const faqData = [
  {
    question: 'How can my institution become GAFM accredited?',
    answer: 'Institutions can apply for GAFM accreditation by meeting our global standards for executive education. We review curriculums to ensure they align with ISO certified requirements for wealth management and business programs.'
  },
  {
    question: 'Is Dr. Mentz available for international keynote speaking?',
    answer: 'Yes, Dr. Mentz frequently travels globally to deliver keynote speeches on topics spanning international law, wealth management, personal success, and educational standards.'
  },
  {
    question: 'What areas of international law does he consult on?',
    answer: 'He provides expert consulting on global economic policies, international wealth management regulations, and the intersection of educational standards with international legal frameworks.'
  }
];

export default function FAQ() {
  // Start with the first FAQ item open by default
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setActiveIndex(prevIndex => (prevIndex === index ? null : index));
  };

  return (
    <section className={styles.faqSection}>
      <div className={styles.container}>
        <div className={styles.faqGrid}>
          
          {/* Left Column: Context & Support */}
          <div className={styles.faqIntro}>
            <span className={styles.tagline}>Get Answers</span>
            <h2 className={styles.heading}>Frequently Asked <span>Questions</span></h2>
            <p className={styles.description}>
              Find answers to common inquiries regarding Hon. George Mentz's practice areas, books, consulting, and GAFM accreditation.
            </p>
            
            <div className={styles.supportBox}>
              <h3 className={styles.supportTitle}>Looking for Expert Advisory?</h3>
              <p className={styles.supportText}>
                Hon. George Mentz is available for consulting, keynotes, and media appearances. Reach out to discuss your specific needs.
              </p>
              <Link href="#contact" className={styles.btn}>Contact George</Link>
            </div>
          </div>

          {/* Right Column: Accordion List */}
          <div className={styles.faqList}>
            {faqData.map((faq, index) => {
              const isActive = activeIndex === index;
              
              return (
                <div 
                  key={index} 
                  className={`${styles.faqItem} ${isActive ? styles.active : ''}`}
                >
                  <div 
                    className={styles.faqHeader} 
                    onClick={() => toggleAccordion(index)}
                  >
                    <h4 className={styles.faqQuestion}>{faq.question}</h4>
                    <div className={styles.faqIcon}></div>
                  </div>
                  
                  {/* Using the CSS grid-template-rows trick for smooth opening */}
                  <div className={styles.faqBody}>
                    <div className={styles.faqBodyInner}>
                      <p className={styles.faqAnswer}>{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
