'use client';

import React from 'react';
import Link from 'next/link';
import styles from './About.module.css';

export default function About() {
  return (
    <section id="about" className={styles.aboutSectionWrapper}>
      <div className={styles.aboutContainer}>
        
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
          <div className={styles.imageBlobMask}>
            <img 
              src="https://media.licdn.com/dms/image/v2/D4D12AQHC9PUu4o4Jsg/article-cover_image-shrink_180_320/B4DZVkuoSuHAAY-/0/1741151700526?e=1783555200&v=beta&t=v3fy_oQhMZ63Rum6lmF4oH3WnKlZH7zrdQamVAcYu0E" 
              alt="Hon. George Mentz" 
            />
          </div>

          {/* Background dots element nested on left-bottom side */}
          <div className={styles.visualDots}></div>

        </div>

        {/* RIGHT COLUMN: CONTENT WRITING */}
        <div className={styles.contentColumn}>
          
          <span className={styles.tagline}>Global Leader & Legal Expert</span>
          
          {/* Core Catchy Heading */}
          <h2 className={styles.heading}>
            Meet Comm'r George <span className={styles.highlight}>Mentz, JD, MBA, CWM®</span>
          </h2>

          {/* Main Paragraphs with precise semantic content formatting */}
          <p className={styles.description}>
            With over 30+ years of global experience, Hon. George Mentz is an internationally recognized lawyer, author, and education executive. He serves as the <strong>CEO of the Global Academy of Finance and Management (GAFM)</strong> and is the <strong>Chairman of the Civil Service Commission</strong>.
          </p>

          <p className={styles.description}>
            Renowned worldwide for his contributions to wealth management, economics, and international law, Mentz holds distinguished international titles including <strong>Lord of Ennerdale</strong> and <strong>Datuk Seri</strong>. His mission is to elevate professional standards and provide unparalleled advisory on a global scale.
          </p>

          {/* Modernised Process Link CTA Button */}
          <Link href="#books" className={styles.learnMoreBtn}>
            <span className={styles.btnText}>Download Executive Bio</span>
            <span className={styles.arrowCircle}>
              {/* Custom SVG arrow for ultra-sharp rendering */}
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </Link>

        </div>

      </div>
    </section>
  );
}
