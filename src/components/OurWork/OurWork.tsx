'use client';

import React from 'react';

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
      className="w-full py-12 bg-neutral-50"
      style={{ width: '100%', padding: '3rem 1rem', backgroundColor: '#FDFBF7' }}
    >
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '3rem', padding: '0 1rem' }}>
        <h2
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: '2.25rem',
            fontWeight: 800,
            color: '#102A43',
            marginBottom: '0.5rem'
          }}
        >
          Publications &amp; Books
        </h2>
        <div
          style={{
            width: '4rem',
            height: '4px',
            backgroundColor: '#FFB800',
            margin: '0 auto 1rem auto',
            borderRadius: '9999px'
          }}
        ></div>
        <p style={{ color: '#486581', fontSize: '1rem', maxWidth: '36rem', margin: '0 auto' }}>
          Explore David J. Shestokas&apos;s foundational books designed to make America&apos;s legal history and constitutional principles accessible to everyone.
        </p>
      </div>

      {/* Grid */}
      <div
        className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 px-4"
        style={{
          maxWidth: '72rem',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))',
          gap: '2rem',
          padding: '0 1rem'
        }}
      >
        {booksData.map((book, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl p-6 flex flex-col md:flex-row gap-6 items-start shadow-sm border border-gray-100"
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '1rem',
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'row',
              gap: '1.5rem',
              alignItems: 'flex-start',
              border: '1px solid #f3f4f6',
              boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
              overflow: 'hidden'
            }}
          >

            {/* Image - strictly constrained */}
            <div
              className="shrink-0 overflow-hidden relative bg-gray-100 rounded-xl"
              style={{
                width: '160px',
                minWidth: '160px',
                height: '220px',
                borderRadius: '0.75rem',
                overflow: 'hidden',
                backgroundColor: '#f3f4f6',
                flexShrink: 0
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={book.image}
                alt={book.title}
                className="w-full h-full object-cover"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block'
                }}
              />
            </div>

            {/* Content */}
            <div
              className="flex flex-col gap-3 w-full justify-between"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
                width: '100%',
                minWidth: 0
              }}
            >
              {/* Badge */}
              <span
                style={{
                  display: 'inline-block',
                  width: 'fit-content',
                  backgroundColor: '#FFF8E1',
                  color: '#D49A00',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  padding: '0.25rem 0.75rem',
                  borderRadius: '9999px'
                }}
              >
                {book.category}
              </span>

              {/* Title */}
              <h3
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  color: '#102A43',
                  lineHeight: 1.3,
                  margin: 0
                }}
              >
                {book.title}
              </h3>

              {/* Description */}
              <p style={{ color: '#6b7280', fontSize: '0.875rem', margin: 0 }}>
                {book.description}
              </p>

              {/* Features */}
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, borderTop: '1px solid #f3f4f6', paddingTop: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
                {book.features.map((feat, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: '#486581' }}>
                    <span style={{ color: '#FFB800', fontSize: '0.875rem', flexShrink: 0 }}>✓</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <a
                href={book.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-2.5 bg-blue-900 text-white rounded-full text-sm font-semibold whitespace-nowrap"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  padding: '0.625rem 1.5rem',
                  backgroundColor: '#0B2545',
                  color: '#ffffff',
                  borderRadius: '9999px',
                  width: 'fit-content',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  border: 'none',
                  textDecoration: 'none',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  marginTop: '0.25rem'
                }}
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
