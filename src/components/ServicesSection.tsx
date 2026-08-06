'use client';

import { services } from '@/data/mock';

export default function ServicesSection() {
  return (
    <section className="services-section" id="services">
      <div className="services-header">
        <h2>
          our <span>services</span>
        </h2>
        <p>
          Empowering agribusiness and communities with innovative farming solutions
        </p>
      </div>
      <div className="services-grid">
        {services.map((s) => (
          <div className="service-card" key={s.slug}>
            <i className={`fas ${s.icon}`}></i>
            <h3>{s.title}</h3>
            <p>{s.shortDesc}</p>
            <a href="#" className="learn-more">
              Explore <i className="fas fa-arrow-right"></i>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
