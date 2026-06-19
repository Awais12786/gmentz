'use client';

import React from 'react';
import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={`${styles.headerWrapper} w-full overflow-hidden px-4 md:px-8`}>
      <div className="flex justify-between items-center w-full">
        <Link href="#home" className={`${styles.logoText} text-base sm:text-lg font-bold shrink`}>
          David J. Shestokas
        </Link>

        <div className={styles.navContainer}>
          <nav>
            <ul className={styles.navMenu}>
              <li><Link href="#about" className={styles.navLink}>About</Link></li>
              <li><Link href="#services" className={styles.navLink}>Services</Link></li>
              <li><Link href="#books" className={styles.navLink}>Books</Link></li>
              <li><Link href="#testimonials" className={styles.navLink}>Testimonials</Link></li>
            </ul>
          </nav>
        </div>

        <div className={styles.headerActions}>
          <Link href="#contact" className={`${styles.btnConsultation} shrink-0 text-xs px-3 py-2 sm:text-sm whitespace-nowrap`}>
            Get Legal Consultation
          </Link>
        </div>
      </div>
    </header>
  );
}
