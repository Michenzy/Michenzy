import type { Metadata } from 'next';
import { buildAboutJsonLd, buildPageMetadata, safeJsonLd } from '@/lib/seo';
import AboutSection from '@/components/about-section';
import ExperienceTimelineSection from '@/components/experience-timeline-section';
import PhilosophySection from '@/components/philosophy-section';
import ResultsHighlightsSection from '@/components/results-highlights-section';
import NextStepsSection from '@/components/next-steps-section';

export const metadata: Metadata = buildPageMetadata({
  title: 'About & Career Timeline',
  description:
    'From BSc Accounting and MSc Marketing (in view) to shipping 4,000+ Webflow SEO pages, cutting Pan-African fintech CPL by 33.3%, and leading marketing teams.',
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
      <NextStepsSection />
    </>
  );
}
