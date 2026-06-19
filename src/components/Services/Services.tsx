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
    <section id="services" className={`${styles.servicesSectionWrapper} py-12 md:py-20 bg-neutral-50`}>
      <div className={`${styles.servicesContainer} max-w-7xl mx-auto`}>
        
        {/* SECTION HEADER */}
        <div className={`${styles.servicesHeader} text-center px-4 sm:px-6 md:px-8`}>
          <span className={`${styles.tagline} text-sm font-bold text-blue-900 tracking-wider uppercase mb-2 block`}>Services & Expertise</span>
          <h2 className={`${styles.heading} text-3xl sm:text-4xl md:text-5xl leading-tight mb-4`}>Professional Legal Services</h2>
          <p className={`${styles.subheading} text-base md:text-lg text-gray-600 max-w-3xl mx-auto`}>
            Dedicated to defending your rights, consulting on constitutional principles, and resolving disputes with integrity.
          </p>
        </div>

        {/* SERVICES GRID */}
        <div className={`${styles.servicesGrid} grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4 sm:px-6 md:px-8 mt-12`}>
          
          {servicesData.map((service, index) => (
            <div key={index} className={`${styles.serviceCard} p-6 flex flex-col bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition h-full`}>
              <div className={styles.iconWrapper}>
                {/* Soft background blob dynamically mapped to specific color */}
                <div className={`${styles.iconBlob} ${service.blobClass}`}></div>
                <span className="material-symbols-outlined relative z-10">{service.icon}</span>
              </div>
              <h3 className={`${styles.cardTitle} text-xl font-bold text-blue-950 mt-4 mb-2`}>{service.title}</h3>
              <p className={`${styles.cardText} text-sm text-gray-600 mb-6 flex-grow`}>{service.text}</p>
              
              <Link href={service.link} className={`${styles.cardLink} inline-flex items-center text-blue-800 font-semibold min-h-[48px] py-3 mt-auto`}>
                View Details <span className="material-symbols-outlined ml-1">chevron_right</span>
              </Link>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
