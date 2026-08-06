import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { services } from '@/data/mock';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.shortDesc,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <>
      <section
        className="page-hero"
        style={{ backgroundImage: `url(${service.image})` }}
      >
        <div className="page-hero-overlay">
          <h1>{service.title}</h1>
          <p>{service.shortDesc}</p>
        </div>
      </section>

      <section className="section-padded">
        <div className="service-full">
          <div className="service-full-content">
            {service.description.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="service-full-sidebar">
            <div className="sidebar-card">
              <h3><i className="fas fa-check-circle"></i> Key Benefits</h3>
              <ul className="benefit-list">
                {service.benefits.map((b, i) => (
                  <li key={i}><i className="fas fa-check-circle"></i> {b}</li>
                ))}
              </ul>
            </div>

            <div className="sidebar-card">
              <h3><i className="fas fa-lightbulb"></i> Get Started</h3>
              <p>Ready to transform your farming operation? Contact us to learn how we can help.</p>
              <Link href="/contact" className="btn btn-primary" style={{ marginTop: '1rem', display: 'inline-flex' }}>
                <i className="fas fa-envelope"></i> Contact Us
              </Link>
            </div>

            <div className="sidebar-card">
              <h3><i className="fas fa-arrow-left"></i> All Services</h3>
              <div className="sidebar-links">
                {services.map((s) => (
                  <Link key={s.slug} href={`/services/${s.slug}`} className={s.slug === slug ? 'active' : ''}>
                    <i className={`fas ${s.icon}`}></i> {s.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
