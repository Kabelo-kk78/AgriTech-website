import type { Metadata } from 'next';
import Link from 'next/link';
import AnimatedSection from '@/components/AnimatedSection';
import { services } from '@/data/mock';

export const metadata: Metadata = {
  title: 'Our Services',
  description: 'Explore AgriSeta\'s comprehensive range of agricultural services — from smart farming and water management to agri-finance and farm marketplaces.',
};

export default function ServicesPage() {
  return (
    <>
      <section
        className="page-hero"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=1400&q=80&auto=format&fit=crop)' }}
      >
        <div className="page-hero-overlay">
          <h1>Our Services</h1>
          <p>Comprehensive solutions for every step of the agricultural journey</p>
        </div>
      </section>

      <AnimatedSection>
        <section className="section-padded">
          <div className="services-detail-grid">
            {services.map((s, i) => (
              <div
                key={s.slug}
                className={`service-detail-card${i % 2 === 1 ? ' reverse' : ''}`}
              >
                <div
                  className="service-detail-image"
                  style={{ backgroundImage: `url(${s.image})` }}
                ></div>
                <div className="service-detail-content">
                  <div className="service-detail-icon">
                    <i className={`fas ${s.icon}`}></i>
                  </div>
                  <h2>{s.title}</h2>
                  <p>{s.shortDesc}</p>
                  <ul className="benefit-list">
                    {s.benefits.slice(0, 3).map((b, idx) => (
                      <li key={idx}><i className="fas fa-check-circle"></i> {b}</li>
                    ))}
                  </ul>
                  <Link href={`/services/${s.slug}`} className="btn btn-primary">
                    <i className="fas fa-info-circle"></i> Learn More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </AnimatedSection>
    </>
  );
}
