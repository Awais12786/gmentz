'use client';

import React from 'react';
import Link from 'next/link';
import styles from './About.module.css';

export default function About() {
  return (
    <section id="about" className={`${styles.aboutSectionWrapper} px-4 sm:px-6 md:px-8 py-12 md:py-20`}>
      <div className={`${styles.aboutContainer} flex flex-col md:flex-row items-center text-center md:text-left gap-8 md:gap-16`}>
        
        {/* LEFT COLUMN: PHOTO WITH ORGANIC FRAME */}
        <div className={styles.visualColumn}>
          
          {/* Hand-drawn style decorative strokes above */}
          <svg className={styles.abstractDecor} viewBox="0 0 100 50" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 45C25 25 55 5 95 10" stroke="#102A43" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M15 48C32 30 60 12 92 22" stroke="#102A43" strokeWidth="1" strokeDasharray="2 2" strokeLinecap="round"/>
          </svg>

          {/* Soft behind shadow blob */}
          <div className={styles.blobBackplate}></div>

          {/* Animated dash-outline following the fluid shape */}
          <svg className={styles.blobOutlineSvg} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 5 C75 12, 90 25, 95 50 C92 75, 75 90, 50 95 C25 92, 10 75, 5 50 C12 25, 25 12, 50 5 Z" stroke="#FFB800" strokeWidth="0.8" fill="none"/>
          </svg>

          {/* Main Organic Image Blob Mask */}
          <div className={`${styles.imageBlobMask} relative w-40 h-40 sm:w-48 sm:h-48 md:w-64 md:h-64 shrink-0 mx-auto md:mx-0 overflow-hidden rounded-full shadow-lg`}>
            {/* Premium high-resolution student portrait styled placeholder */}
            <img 
              src="/about-us.jpg" 
              alt="David J. Shestokas - Attorney and Author" 
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Background dots element nested on left-bottom side */}
          <div className={styles.visualDots}></div>

        </div>

        {/* RIGHT COLUMN: CONTENT WRITING */}
        <div className={styles.contentColumn}>
          
          {/* Welcome Tagline */}
          <span className={`${styles.tagline} text-sm md:text-base font-bold text-blue-900 tracking-wider uppercase mb-2 block`}>The People's Lawyer</span>
          
          {/* Core Catchy Heading */}
          <h2 className={`${styles.heading} text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight mb-6`}>
            Meet David J. <span className={styles.highlight}>Shestokas</span>
          </h2>

          {/* Main Paragraphs with precise semantic content formatting */}
          <p className={styles.description}>
            David J. Shestokas earned his B.A. in Political Science from <strong>Bradley University</strong> and his Juris Doctor (cum laude) from <strong>The John Marshall Law School</strong>, where he served on the law review. He has also studied comparative constitutional law at <strong>Trinity College Dublin</strong>.
          </p>

          <p className={styles.description}>
            Dedicated to defending citizens against government overreach, David's career includes expanding the Illinois Attorney General's Public Integrity Bureau. His mission is to empower individuals with constitutional knowledge and resolve legal disputes with honor and precision.
          </p>

          {/* Modernised Process Link CTA Button */}
          <Link href="#books" className={`${styles.learnMoreBtn} w-full md:w-auto min-h-[48px] py-3 md:py-4 px-6 md:px-8 mt-6 flex items-center justify-center md:justify-between gap-4 rounded-full bg-blue-900 text-white font-semibold shadow-md hover:bg-blue-800 transition`}>
            <span className={styles.btnText}>Explore my publications and books</span>
            <span className={`${styles.arrowCircle} flex shrink-0`}>
              {/* Custom SVG arrow for ultra-sharp rendering */}
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 stroke-current">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
              </svg>
            </span>
          </Link>

        </div>

      </div>
    </section>
  );
}
