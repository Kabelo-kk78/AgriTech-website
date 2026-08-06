'use client';

import { useState } from 'react';
import AnimatedSection from '@/components/AnimatedSection';
import SectionTitle from '@/components/SectionTitle';

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <section
        className="page-hero"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=1400&q=80&auto=format&fit=crop)' }}
      >
        <div className="page-hero-overlay">
          <h1>Contact Us</h1>
          <p>We&rsquo;d love to hear from you. Get in touch with the AgriSeta team.</p>
        </div>
      </section>

      <AnimatedSection>
        <section className="section-padded">
          <div className="contact-grid">
            <div className="contact-info">
              <SectionTitle
                subtitle="Get in Touch"
                title="Let&rsquo;s"
                highlight="Connect"
                center={false}
              />
              <p>Have a question about our services, want to partner with us, or ready to start your AgriSeta journey? Reach out — we&rsquo;re here to help.</p>

              <div className="contact-details">
                <div className="contact-detail-item">
                  <i className="fas fa-map-marker-alt"></i>
                  <div>
                    <strong>Head Office</strong>
                    <span>2696 James Watt Crescent, Industrial Site, Mafikeng, 2745</span>
                  </div>
                </div>
                <div className="contact-detail-item">
                  <i className="fas fa-phone-alt"></i>
                  <div>
                    <strong>Phone</strong>
                    <span>+27 81 579 7317</span>
                  </div>
                </div>
                <div className="contact-detail-item">
                  <i className="fas fa-envelope"></i>
                  <div>
                    <strong>Email</strong>
                    <span>info@mafihub.co.za</span>
                  </div>
                </div>
                <div className="contact-detail-item">
                  <i className="fas fa-clock"></i>
                  <div>
                    <strong>Office Hours</strong>
                    <span>Mon – Fri: 8:00 AM – 6:00 PM (EAT)</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-form-wrapper">
              {sent ? (
                <div className="contact-success">
                  <i className="fas fa-check-circle"></i>
                  <h3>Message Sent!</h3>
                  <p>Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                  <button className="btn btn-primary" onClick={() => setSent(false)}>
                    <i className="fas fa-redo"></i> Send Another
                  </button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Full Name</label>
                      <input type="text" id="name" required placeholder="Your full name" />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email Address</label>
                      <input type="email" id="email" required placeholder="your@email.com" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="phone">Phone Number</label>
                      <input type="tel" id="phone" placeholder="+27 81 579 7317" />
                    </div>
                    <div className="form-group">
                      <label htmlFor="service">Service Interest</label>
                      <select id="service">
                        <option value="">Select a service...</option>
                        <option value="smart-farming">Smart Farming</option>
                        <option value="water-management">Water Management</option>
                        <option value="community-hubs">Community Hubs</option>
                        <option value="agri-finance">Agri-Finance</option>
                        <option value="soil-health">Soil Health</option>
                        <option value="marketplace">Farm Marketplace</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="message">Message</label>
                    <textarea id="message" rows={5} required placeholder="Tell us about your project or question..."></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary">
                    <i className="fas fa-paper-plane"></i> Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </AnimatedSection>
    </>
  );
}
