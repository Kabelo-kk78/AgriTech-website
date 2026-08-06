import HeroSlider from '@/components/HeroSlider';
import ServicesSection from '@/components/ServicesSection';
import AnimatedSection from '@/components/AnimatedSection';
import { services, stats } from '@/data/mock';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <HeroSlider />

      {/* Stats Strip */}
      <AnimatedSection>
        <div className="stats-strip">
          {stats.map((s) => (
            <div className="stat-item" key={s.id}>
              <i className={`fas ${s.icon}`}></i>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </AnimatedSection>

      <ServicesSection />

      {/* Services Quick Links */}
      <AnimatedSection>
        <section className="section-padded bg-accent">
          <div className="services-quick-links">
            <h2>Explore Our <span>Services</span></h2>
            <div className="quick-link-grid">
              {services.map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`} className="quick-link-card">
                  <i className={`fas ${s.icon}`}></i>
                  <span>{s.title}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* CTA */}
      <div className="footer-cta">
        <a href="/contact">
          <i className="fas fa-leaf"></i> GET STARTED &nbsp;|&nbsp;{' '}
          <i className="fas fa-arrow-right"></i> CONTACT US
        </a>
        <p style={{ marginTop: '1.2rem', fontSize: '0.95rem', color: '#2b4d37' }}>
          AgriSeta — dedicated to farmers, agribusiness, and communities
        </p>
      </div>
    </>
  );
}
