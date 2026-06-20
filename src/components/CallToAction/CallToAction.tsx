'use client';

import React, { useState } from 'react';
import styles from './CallToAction.module.css';

export default function CallToAction() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [status, setStatus] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    setStatus('Thank you! Your message has been sent. Hon. George Mentz or his team will reach out to you shortly.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <section id="contact" className={styles.ctaSection}>
      <div className={styles.ctaWrapper}>
        
        {/* Abstract bg shapes */}
        <div className={styles.ctaBlob1}></div>
        <div className={styles.ctaBlob2}></div>
        
        <div className={styles.ctaContent}>
          <h2 className={styles.ctaTitle}>Ready to Engage Hon. George Mentz?</h2>
          <p className={styles.ctaText}>
            Fill out the form below for a confidential consultation.
          </p>

          <form className={styles.ctaForm} onSubmit={handleSubmit}>
            <div className={styles.formRow}>
              <div className={styles.inputGroup}>
                <input 
                  type="text" 
                  name="name"
                  placeholder="Full Name" 
                  className={styles.formInput} 
                  value={formData.name}
                  onChange={handleChange}
                  required 
                />
              </div>
              <div className={styles.inputGroup}>
                <input 
                  type="email" 
                  name="email"
                  placeholder="Email Address" 
                  className={styles.formInput} 
                  value={formData.email}
                  onChange={handleChange}
                  required 
                />
              </div>
            </div>
            
            <div className={styles.inputGroup}>
              <input 
                type="tel" 
                name="phone"
                placeholder="Phone Number" 
                className={styles.formInput} 
                value={formData.phone}
                onChange={handleChange}
                required 
              />
            </div>

            <div className={styles.inputGroup}>
              <textarea 
                name="message"
                placeholder="Brief Description of Legal Issue" 
                className={styles.formTextarea} 
                rows={4} 
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className={styles.btnPrimary}>
              Send Message
            </button>
          </form>

          {status && <p className={styles.statusMessage}>{status}</p>}
        </div>
        
      </div>
    </section>
  );
}
