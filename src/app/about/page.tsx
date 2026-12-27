import type { Metadata } from 'next';
import { aboutFaqs } from '@/lib/portfolio-data';
import { buildAboutJsonLd, buildPageMetadata, safeJsonLd } from '@/lib/seo';
import AboutSection from '@/components/about-section';
import ExperienceTimelineSection from '@/components/experience-timeline-section';
import PhilosophySection from '@/components/philosophy-section';
import ResultsHighlightsSection from '@/components/results-highlights-section';
import NextStepsSection from '@/components/next-steps-section';

export const metadata: Metadata = buildPageMetadata({
  title: 'About & Career Timeline',
  description:
    'My path from a BSc in Accounting and MSc in Marketing (in view) into leading SEO systems, paid acquisition, and marketing teams across US and African markets.',
  pathname: '/about',
});

export default function AboutPage() {
  const aboutJsonLd = buildAboutJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(aboutJsonLd) }}
      />
      <AboutSection />
      <ExperienceTimelineSection />
      <PhilosophySection />
      <ResultsHighlightsSection />
      <section className="w-full border-t border-border/60 bg-background py-16 md:py-20">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-2 text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Quick Answers
            </p>
            <h2 className="font-headline text-3xl font-extrabold tracking-tight">
              About My Background &amp; Approach
            </h2>
          </div>
          <div className="mt-8 space-y-4">
            {aboutFaqs.map((faq) => (
              <div
                key={faq.question}
                className="aeo-answer rounded-2xl border border-border/70 bg-card p-6"
              >
                <h3 className="font-headline text-lg font-bold text-foreground">
                  {faq.question}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <NextStepsSection />
    </>
  );
}
