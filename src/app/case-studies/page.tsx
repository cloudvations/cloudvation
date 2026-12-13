import Link from 'next/link';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { caseStudies } from '@/content/site';
export const metadata = { title: 'Case Studies' };
export default function CaseStudiesPage() {
  return (
    <>
      <Header />
      <main>
        <section className="page-hero case-listing-hero">
          <div className="container">
            <p className="eyebrow">Case studies</p>
            <h1>Proven delivery, partner-ready.</h1>
            <p>
              A selection of engagements our team has delivered. Client details
              are anonymized to protect confidentiality.
            </p>
          </div>
        </section>
        <section className="section case-listing">
          <div className="container">
            <div className="case-grid">
              {caseStudies.map((study) => (
                <article className="case-card" key={study.title}>
                  <div className="case-card-art" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="case-card-body">
                    <div className="case-tags">
                      {study.tags.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                    <h2>{study.title}</h2>
                    <p>{study.challenge}</p>
                    <Link className="text-link" href={`/case-studies/${study.slug}`}>
                      Read the case study <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
            <div className="center-cta">
              <h2>Working on a similar challenge?</h2>
              <Link className="button" href="/contact">
                Talk to Cloudvation <span>→</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
