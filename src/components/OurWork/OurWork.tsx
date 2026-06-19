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
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 px-4 sm:px-6 md:px-8 mt-12">
        {booksData.map((book, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl flex flex-col md:flex-row shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition"
          >

            {/* Image - stack on top for mobile, left for desktop */}
            <div className="w-full md:w-[200px] h-[250px] md:h-auto shrink-0 bg-gray-50 relative p-6 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={book.image}
                alt={book.title}
                className="w-full h-full object-contain rounded-md shadow-md"
              />
            </div>

            {/* Content */}
            <div className="flex flex-col gap-3 p-6 sm:p-8 w-full justify-between">
              
              {/* Badge */}
              <span className="inline-block w-fit bg-yellow-100 text-yellow-700 text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full">
                {book.category}
              </span>

              {/* Title */}
              <h3 className="font-outfit text-xl sm:text-2xl font-bold text-blue-950 leading-tight m-0">
                {book.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-sm sm:text-base m-0">
                {book.description}
              </p>

              {/* Features */}
              <ul className="list-none p-0 m-0 border-t border-gray-100 pt-4 mt-2 flex flex-col gap-2">
                {book.features.map((feat, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="text-yellow-500 shrink-0 text-lg">✓</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <a
                href={book.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 md:py-4 bg-blue-900 text-white rounded-full text-sm font-semibold whitespace-nowrap mt-4 w-full md:w-fit min-h-[48px] hover:bg-blue-800 transition text-decoration-none"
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
