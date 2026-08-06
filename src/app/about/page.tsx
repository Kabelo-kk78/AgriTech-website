import type { Metadata } from 'next';
import AnimatedSection from '@/components/AnimatedSection';
import SectionTitle from '@/components/SectionTitle';
import { team, stats } from '@/data/mock';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about AgriSeta\'s mission to empower farmers and communities through sustainable agriculture and agri-tech innovation.',
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1400&q=80&auto=format&fit=crop)' }}>
        <div className="page-hero-overlay">
          <h1>About Us</h1>
          <p>Empowering farmers, enriching communities, sustaining the planet</p>
        </div>
      </section>

      {/* Mission */}
      <AnimatedSection>
        <section className="section-padded">
          <div className="about-story">
            <div className="about-story-text">
              <SectionTitle
                subtitle="Our Mission"
                title="Growing a"
                highlight="Better Future"
                center={false}
              />
              <p>
                AgriSeta was born from a simple belief: that modern technology and traditional farming
                knowledge together can create a food system that is productive, sustainable, and fair.
              </p>
              <p>
                Since our founding, we have worked with over 12,000 farmers across 15 countries,
                deploying smart farming solutions, building community hubs, and opening access to
                markets and finance. Our team of agronomists, engineers, and community development
                specialists brings together decades of on-the-ground experience.
              </p>
              <p>
                We measure our success not just in yield increases, but in the number of farming
                families who have achieved greater food security, higher incomes, and a stronger
                voice in the agricultural value chain.
              </p>
            </div>
            <div
              className="about-story-image"
              style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&q=80&auto=format&fit=crop)' }}
            ></div>
          </div>
        </section>
      </AnimatedSection>

      {/* Stats */}
      <AnimatedSection>
        <div className="stats-strip alt-bg">
          {stats.map((s) => (
            <div className="stat-item" key={s.id}>
              <i className={`fas ${s.icon}`}></i>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </AnimatedSection>

      {/* Team */}
      <AnimatedSection>
        <section className="section-padded">
          <SectionTitle
            subtitle="Our Team"
            title="Meet the"
            highlight="People"
            description="A passionate team dedicated to transforming agriculture."
          />
          <div className="team-grid">
            {team.map((m) => (
              <div className="team-card" key={m.id}>
                <div className="team-card-image" style={{ backgroundImage: `url(${m.image})` }}></div>
                <h3>{m.name}</h3>
                <span className="team-role">{m.role}</span>
                <p>{m.bio}</p>
              </div>
            ))}
          </div>
        </section>
      </AnimatedSection>
    </>
  );
}
