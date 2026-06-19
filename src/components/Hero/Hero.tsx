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

          <span className={styles.subtitle}>Constitutional Law & Arbitration</span>
          <h1 className={styles.title}>
            The People's Lawyer:<br />
            Defending Your <span className={styles.highlight}>Constitutional</span><br />
            Rights.
          </h1>
          <p className={styles.description}>
            Over 38 years of experience. Attorney, Arbitrator, and Author of Constitutional Sound Bites dedicated to upholding American liberty.
          </p>
          
          <div className={styles.actions}>
            <Link href="#contact" className={`${styles.btn} ${styles.btnPrimary}`}>
              Request a Free Consultation
            </Link>
            <Link href="https://www.youtube.com/@ConstitutionalSoundBites" target="_blank" rel="noopener noreferrer" className={`${styles.btn} ${styles.btnPlay}`}>
              <span className={styles.playIcon}>
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 5V19L19 12L8 5Z"/>
                </svg>
              </span>
              Watch My Videos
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
              src="https://media.licdn.com/dms/image/v2/D5603AQFVNR2o_rik9g/profile-displayphoto-crop_800_800/B56Zq8wkIQJkAI-/0/1764103440706?e=1783555200&v=beta&t=51u-ITqQRw1aeZ3zcVHr5d5IuJPjEJCVdtRQ73oFTg0" 
              alt="David J. Shestokas - The People's Lawyer" 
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
                <h4>38+ Years</h4>
                <p>EXPERIENCE</p>
              </div>
            </div>
          </div>

        </div>
        
      </div>
    </div>
  );
}
