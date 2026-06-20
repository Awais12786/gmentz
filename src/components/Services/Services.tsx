'use client';

import React from 'react';
import Link from 'next/link';
import styles from './Services.module.css';

// Using an array allows us to map the identical cards dynamically
const servicesData = [
  {
    title: 'GAFM Certification (ISO Certified)',
    text: 'Global standards in professional certification and accredited executive education.',
    icon: 'workspace_premium',
    blobClass: styles.blobBlue,
    link: '#contact',
  },
  {
    title: 'Wealth Management & Economics',
    text: 'Expert advisory on global wealth management, economic strategy, and financial policy.',
    icon: 'account_balance',
    blobClass: styles.blobGold,
    link: '#contact',
  },
  {
    title: 'International Law & Diplomacy',
    text: 'Consulting for individuals, organizations, and governments on international law.',
    icon: 'public',
    blobClass: styles.blobMint,
    link: '#contact',
  },
  {
    title: 'EdTech Accreditation',
    text: 'Providing accreditation and academic standards for global EdTech and business programs.',
    icon: 'school',
    blobClass: styles.blobPeach,
    link: '#contact',
  },
  {
    title: 'Keynote Speaking',
    text: 'Delivering powerful insights on law, wealth, success, and international standards.',
    icon: 'mic',
    blobClass: styles.blobBlue,
    link: '#contact',
  },
  {
    title: 'Government Advisory',
    text: 'Serving as a White House Commissioner and advising on civil service and government policy.',
    icon: 'account_balance_wallet',
    blobClass: styles.blobGold,
    link: '#contact',
  }
];

export default function Services() {
  return (
    <section id="services" className={styles.servicesSectionWrapper}>
      <div className={styles.servicesContainer}>
        
        {/* SECTION HEADER */}
        <div className={styles.servicesHeader}>
          <span className={styles.tagline}>Global Advisory & Legal Services</span>
          <h2 className={styles.heading}>Professional Global Advisory</h2>
          <p className={styles.subheading}>
            Delivering unparalleled expertise in wealth management, certification standards, and international law.
          </p>
        </div>

        {/* SERVICES GRID */}
        <div className={styles.servicesGrid}>
          
          {servicesData.map((service, index) => (
            <div key={index} className={styles.serviceCard}>
              <div className={styles.iconWrapper}>
                {/* Soft background blob dynamically mapped to specific color */}
                <div className={`${styles.iconBlob} ${service.blobClass}`}></div>
                <span className="material-symbols-outlined">{service.icon}</span>
              </div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardText}>{service.text}</p>
              
              <Link href={service.link} className={styles.cardLink}>
                View Details <span className="material-symbols-outlined">chevron_right</span>
              </Link>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
