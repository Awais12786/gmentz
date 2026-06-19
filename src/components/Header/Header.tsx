'use client';

import React from 'react';
import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.headerWrapper}>
      <Link href="#home" className={styles.logoText}>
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

        <div className={styles.headerActions}>
          <Link href="#contact" className={styles.btnConsultation}>
            Get Legal Consultation
          </Link>
        </div>
      </div>
    </header>
  );
}

