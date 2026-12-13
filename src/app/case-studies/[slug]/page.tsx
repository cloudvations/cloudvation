import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { caseStudies } from '@/content/site';

type CaseStudyPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);

  return { title: study ? study.title : 'Case Study' };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);

  if (!study) notFound();

  return (
    <>
      <Header />
      <main>
        <section className="case-detail-hero">
          <div className="container">
            <Link className="text-link back-link" href="/case-studies">
              <span aria-hidden="true">←</span> All case studies
            </Link>
            <p className="eyebrow">Case study · {study.industry}</p>
            <h1>{study.title}</h1>
            <p>{study.objective}</p>
          </div>
        </section>
        <section className="case-study-detail">
          <div className="container case-detail-layout">
            <article className="case-detail-content">
              <section><h2>The challenge</h2><p>{study.challenge}</p></section>
              <section><h2>The objective</h2><p>{study.objective}</p></section>
              <section><h2>Our approach</h2><p>{study.action}</p></section>
            </article>
            <aside className="case-at-a-glance">
              <h2>At a glance</h2>
              <dl>
                <div><dt>Sector</dt><dd>{study.industry}</dd></div>
                <div><dt>Engagement</dt><dd>Cloud delivery engagement</dd></div>
                <div>
                  <dt>Focus areas</dt>
                  <dd><div className="case-tags">{study.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>
        <section className="case-results">
          <div className="container">
            <p className="eyebrow">Outcome</p>
            <div className="case-result-card">
              <h2>What changed</h2>
              <p>{study.outcome}</p>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <div className="center-cta">
              <h2>Working on a similar challenge?</h2>
              <Link className="button" href="/contact">
                Talk to Cloudvation <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
