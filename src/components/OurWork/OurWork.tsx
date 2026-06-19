'use client';

import React from 'react';
import styles from './OurWork.module.css';

const booksData = [
  {
    category: "Educational Guide",
    title: "Constitutional Sound Bites",
    description: "150 Q&As about America's Founding documents",
    features: ["U.S. Constitution & Bill of Rights", "Paperback & Kindle"],
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400",
    link: "https://www.amazon.com/stores/David-Shestokas/author/B002G6UAGU?ref=ap_rdr&shoppingPortalEnabled=true"
  },
  {
    category: "Historical Narrative",
    title: "Creating the Declaration of Independence",
    description: "Inside the minds of Jefferson and Adams",
    features: ["American Founding History", "Paperback & Kindle"],
    image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=400",
    link: "https://www.amazon.com/stores/David-Shestokas/author/B002G6UAGU?ref=ap_rdr&shoppingPortalEnabled=true"
  }
];

export default function OurWork() {
  return (
    <section
      id="books"
      style={{
        width: '100%',
        padding: '4rem 1rem',
        backgroundColor: '#FDFBF7',
        overflow: 'hidden',
        boxSizing: 'border-box'
      }}
    >
      {/* Section Header */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h2
          style={{
            fontSize: '2.25rem',
            fontWeight: 800,
            color: '#102A43',
            marginBottom: '0.75rem',
            fontFamily: "'Outfit', 'Inter', sans-serif"
          }}
        >
          Publications &amp; Books
        </h2>
        <div
          style={{
            width: '3.5rem',
            height: '4px',
            backgroundColor: '#FFB800',
            margin: '0 auto 1.25rem auto',
            borderRadius: '9999px'
          }}
        ></div>
        <p
          style={{
            color: '#486581',
            fontSize: '1rem',
            maxWidth: '38rem',
            margin: '0 auto',
            lineHeight: 1.6
          }}
        >
          Explore David J. Shestokas&apos;s foundational books designed to make
          America&apos;s legal history and constitutional principles accessible to everyone.
        </p>
      </div>

      {/* Cards Grid */}
      <div
        style={{
          maxWidth: '72rem',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
          gap: '2rem'
        }}
      >
        {booksData.map((book, index) => (
          <div key={index} className={styles.bookCard}>

            {/* Book Image */}
            <div className={styles.bookImageWrap}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={book.image}
                alt={book.title}
                className={styles.bookImage}
              />
            </div>

            {/* Content */}
            <div className={styles.bookContent}>
              <span className={styles.badge}>{book.category}</span>

              <h3 className={styles.bookTitle}>{book.title}</h3>

              <p className={styles.bookDesc}>{book.description}</p>

              <div className={styles.featureList}>
                {book.features.map((feat, i) => (
                  <span key={i} className={styles.featureItem}>
                    <span className={styles.featureCheck}>✓</span>
                    {feat}
                  </span>
                ))}
              </div>

              <a
                href={book.link}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.ctaButton}
              >
                Get the Book →
              </a>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}
