'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import styles from './FAQ.module.css';

const faqData = [
  {
    question: 'What does a Constitutional Law Consultant do?',
    answer: 'A consultant analyzes policies, case files, government actions, and legislation to ensure compliance with the U.S. Constitution and foundational legal principles.'
  },
  {
    question: 'How does the arbitration process work in Illinois?',
    answer: 'Arbitration is an alternative dispute resolution method where a neutral arbitrator resolves civil disputes out of court, offering a faster and less formal process than standard courtroom litigation.'
  },
  {
    question: 'What is David\'s background in public service?',
    answer: 'David served as an Assistant State\'s Attorney in Cook County, Illinois, and played a significant role in expanding the Illinois Attorney General\'s Public Integrity Bureau.'
  },
  {
    question: 'How can I obtain a copy of his books?',
    answer: 'His books, including "Constitutional Sound Bites", are widely available in paperback, audiobook, and Kindle formats on Amazon and other major bookstores.'
  },
  {
    question: 'Are consultation sessions confidential?',
    answer: 'Yes, absolutely. All legal consultations are strictly confidential, adhering to attorney-client privilege guidelines.'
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
              Find answers to common inquiries regarding David J. Shestokas\'s practice areas, books, constitutional consulting, and arbitration.
            </p>
            
            <div className={styles.supportBox}>
              <h3 className={styles.supportTitle}>Have a unique case?</h3>
              <p className={styles.supportText}>
                David is available for consulting, keynotes, and media appearances. Reach out to discuss your specific needs.
              </p>
              <Link href="#contact" className={styles.btn}>Contact David</Link>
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
