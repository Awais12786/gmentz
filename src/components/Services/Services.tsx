'use client';

import React from 'react';
import Link from 'next/link';
import styles from './Services.module.css';

// Using an array allows us to map the identical cards dynamically
const servicesData = [
  {
    title: 'Civil Litigation & Arbitration',
    text: 'Serving as a State of Illinois Arbitrator and representing clients in complex civil litigation matters.',
    icon: 'gavel',
    blobClass: styles.blobBlue,
    link: '#contact',
  },
  {
    title: 'Constitutional Law Consulting',
    text: 'Consulting for individuals, organizations, and legal bodies on Constitutional principles and rights.',
    icon: 'policy',
    blobClass: styles.blobGold,
    link: '#contact',
  },
  {
    title: 'Pro Bono Representation',
    text: 'Proud provider of pro bono legal representation and counsel, including Salvation Army legal services.',
    icon: 'volunteer_activism',
    blobClass: styles.blobMint,
    link: '#contact',
  },
  {
    title: 'Educational Speaking & Media',
    text: 'Constitutional instruction, keynotes, and radio broadcasting as a host and commentator.',
    icon: 'mic',
    blobClass: styles.blobPeach,
    link: '#contact',
  }
];

export default function Services() {
  return (
    <section id="services" className={styles.servicesSectionWrapper}>
      <div className={styles.servicesContainer}>
        
        {/* SECTION HEADER */}
        <div className={styles.servicesHeader}>
          <span className={styles.tagline}>Services & Expertise</span>
          <h2 className={styles.heading}>Professional Legal Services</h2>
          <p className={styles.subheading}>
            Dedicated to defending your rights, consulting on constitutional principles, and resolving disputes with integrity.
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
