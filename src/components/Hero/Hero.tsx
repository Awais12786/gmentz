'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <div id="home" className={styles.heroWrapper}>
      {/* Glowing Background Orbs */}
      <div className={`${styles.ambientGlow} ${styles.glowGold}`}></div>
      <div className={`${styles.ambientGlow} ${styles.glowNavy}`}></div>

      <div className={styles.container}>
        
        {/* Left Content area */}
        <div className={styles.leftContent}>
          {/* Decorative Lines SVG */}
          <svg className={styles.decorLines} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 90 C 20 40, 60 20, 90 10" stroke="#102A43" strokeWidth="1.5" fill="transparent"/>
            <path d="M20 100 C 30 50, 70 30, 100 20" stroke="#102A43" strokeWidth="1.5" fill="transparent"/>
          </svg>

          <span className={styles.subtitle}>International Lawyer & CEO</span>
          <h1 className={styles.title}>
            Hon. George Mentz:<br />
            Defending Global Standards in <span className={styles.highlight}>Law, Wealth & Education.</span>
          </h1>
          <p className={styles.description}>
            International Lawyer, White House Commissioner, CEO of GAFM, and Bestselling Author.
          </p>
          
          <div className={styles.actions}>
            <Link href="#contact" className={`${styles.btn} ${styles.btnPrimary}`}>
              Book a Consultation
            </Link>
            <Link href="#about" className={`${styles.btn} ${styles.btnPlay}`}>
              <span className={styles.playIcon}>
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2h12c1.1 0 2-.9 2-2V8l-6-6zm-3 15.5l-4-4 1.41-1.41 2.59 2.58 5.17-5.17 1.41 1.41-6.58 6.59z"/>
                </svg>
              </span>
              View Credentials
            </Link>
          </div>
        </div>

        {/* Right Visual Area with Geometric Shapes */}
        <div className={styles.rightVisual}>
          <div className={`${styles.dots} ${styles.topRight}`}></div>
          <div className={`${styles.dots} ${styles.bottomLeft}`}></div>
          <div className={styles.frameOutline}></div>
          
          {/* Deep Navy Abstract Jagged Background Shape */}
          <div className={styles.abstractShape}></div>
          
          {/* Main Student Image */}
          <div className={styles.imageContainer}>
            <Image 
              src="/hero_law_wealth.png" 
              alt="Hon. George Mentz - International Lawyer & CEO" 
              width={320}
              height={480}
              unoptimized
            />
            
            {/* Floating Trust Badge/Card */}
            <div className={styles.floatingCard}>
              <div className={styles.floatingIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z" />
                </svg>
              </div>
              <div className={styles.floatingText}>
                <h4>ISO 21001</h4>
                <p>CERTIFIED</p>
              </div>
            </div>
          </div>

        </div>
        
      </div>
    </div>
  );
}
