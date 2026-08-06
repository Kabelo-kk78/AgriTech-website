import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { utilities } from '@/data/mock';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return utilities.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = utilities.find((u) => u.slug === slug);
  if (!page) return {};
  return {
    title: page.title,
    description: `AgriSeta ${page.title.toLowerCase()} — learn about our policies and commitments.`,
  };
}

export default async function UtilityPage({ params }: Props) {
  const { slug } = await params;
  const page = utilities.find((u) => u.slug === slug);
  if (!page) notFound();

  return (
    <>
      <section className="page-hero page-hero--sm" style={{ background: '#1e2f23' }}>
        <div className="page-hero-overlay">
          <h1>{page.title}</h1>
          <p>Last updated: {page.updatedAt}</p>
        </div>
      </section>

      <section className="section-padded">
        <article className="utility-article">
          {page.content.map((para, i) => (
            <p key={i}>{para}</p>
          ))}

          <div className="blog-nav" style={{ marginTop: '3rem' }}>
            <Link href="/contact" className="btn btn-primary">
              <i className="fas fa-envelope"></i> Questions? Contact Us
            </Link>
          </div>
        </article>
      </section>
    </>
  );
}
