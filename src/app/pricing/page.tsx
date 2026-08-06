import type { Metadata } from 'next';
import Link from 'next/link';
import AnimatedSection from '@/components/AnimatedSection';
import SectionTitle from '@/components/SectionTitle';
import { pricingPlans } from '@/data/pricing';

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Choose the right AgriSeta plan for your farm. Transparent pricing in ZAR with no hidden fees.',
};

function formatPrice(price: number) {
  return price.toLocaleString('en-ZA', { style: 'currency', currency: 'ZAR', minimumFractionDigits: 0 });
}

export default function PricingPage() {
  return (
    <>
      <section
        className="page-hero"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1400&q=80&auto=format&fit=crop)' }}
      >
        <div className="page-hero-overlay">
          <h1>Pricing</h1>
          <p>Transparent plans in ZAR — no hidden fees, cancel anytime</p>
        </div>
      </section>

      <AnimatedSection>
        <section className="section-padded">
          <SectionTitle
            subtitle="Plans & Pricing"
            title="Choose Your"
            highlight="Plan"
            description="Pick the service that fits your farm's needs. All prices in South African Rand (ZAR)."
          />

          <div className="pricing-grid">
            {pricingPlans.map((plan) => (
              <div
                key={plan.slug}
                className={`pricing-card${plan.popular ? ' popular' : ''}`}
                style={{ '--accent': plan.color } as React.CSSProperties}
              >
                {plan.popular && <span className="pricing-badge">Most Popular</span>}
                <div className="pricing-icon">
                  <i className={`fas ${plan.icon}`}></i>
                </div>
                <h3 className="pricing-title">{plan.title}</h3>
                <div className="pricing-amount">
                  <span className="pricing-price">{formatPrice(plan.price)}</span>
                  <span className="pricing-period">{plan.period}</span>
                </div>
                <p className="pricing-desc">{plan.description}</p>
                <ul className="pricing-features">
                  {plan.features.map((f, i) => (
                    <li key={i}><i className="fas fa-check"></i> {f}</li>
                  ))}
                </ul>
                <Link
                  href={`/checkout?service=${plan.slug}`}
                  className={`btn ${plan.slug === 'complete-package' ? 'btn-primary' : 'btn-outline-green'}`}
                >
                  <i className="fas fa-arrow-right"></i> Get Started
                </Link>
              </div>
            ))}
          </div>
        </section>
      </AnimatedSection>
    </>
  );
}
