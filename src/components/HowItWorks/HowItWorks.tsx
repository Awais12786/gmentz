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
    <section className={`${styles.processSectionWrapper} py-12 md:py-20 bg-white`}>
      <div className={`${styles.processContainer} max-w-5xl mx-auto px-4 sm:px-6 md:px-8`}>
        
        {/* SECTION HEADER */}
        <div className={`${styles.processHeader} text-center mb-12`}>
          <span className={`${styles.processTagline} text-sm font-bold text-blue-900 tracking-wider uppercase mb-2 block`}>Our Process</span>
          <h2 className={`${styles.processHeading} text-3xl sm:text-4xl md:text-5xl font-bold leading-tight`}>How It Works: Guided Legal Representation</h2>
        </div>

        {/* TIMELINE CONTAINER */}
        <div className={`${styles.timelineWrapper} flex flex-col gap-12 relative`}>
          
          {/* Vertical connecting line - hidden on mobile, visible on md */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gray-100 transform -translate-x-1/2"></div>
          
          {processSteps.map((step, index) => (
            <div key={index} className={`${styles.timelineStep} flex flex-col md:flex-row items-center md:justify-between w-full relative`}>
              
              {/* Text Block */}
              <div className={`${styles.stepContent} w-full md:w-[45%] text-center md:text-right order-2 md:order-1 mt-6 md:mt-0`}>
                <h3 className={`${styles.stepTitle} text-xl md:text-2xl font-bold text-blue-950 mb-3`}>{step.title}</h3>
                <p className={`${styles.stepDesc} text-gray-600 text-sm md:text-base`}>{step.desc}</p>
                <div className={`${styles.stepDivider} hidden md:block h-[2px] w-12 bg-yellow-400 mt-4 ml-auto`}></div>
              </div>
              
              {/* Number Indicator - Center */}
              <div className={`${styles.stepIndicator} flex flex-col items-center justify-center bg-white rounded-full border-4 border-gray-50 z-10 w-20 h-20 shadow-md shrink-0 order-1 md:order-2`}>
                <span className={`${styles.stepLabel} text-[10px] uppercase font-bold text-gray-400 tracking-wider`}>Step</span>
                <span className={`${styles.stepNum} text-2xl font-black text-blue-900 leading-none mt-1`}>{step.stepNum}</span>
              </div>
              
              {/* Visual Block */}
              <div className={`${styles.stepVisual} hidden md:flex w-full md:w-[45%] order-3 justify-start`}>
                <div className={`${styles.processIconWrap} w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-900`}>
                  <span className="material-symbols-outlined text-3xl">{step.icon}</span>
                </div>
              </div>
              
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
