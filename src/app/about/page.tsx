import type { Metadata } from 'next';
import AboutSection from '@/components/about-section';
import ExperienceTimelineSection from '@/components/experience-timeline-section';
import PhilosophySection from '@/components/philosophy-section';
import ResultsHighlightsSection from '@/components/results-highlights-section';
import NextStepsSection from '@/components/next-steps-section';

export const metadata: Metadata = {
  title: 'About Micheal Joseph | Career Timeline & Philosophy',
  description:
    "From BSc Accounting and MSc Marketing (in view) to shipping 4,000+ Webflow SEO pages, cutting Pan-African fintech CPL by 33.3%, and leading marketing teams.",
  alternates: {
    canonical: '/about',
  },
};

export default function AboutPage() {
  return (
    <>
      <AboutSection />
      <ExperienceTimelineSection />
      <PhilosophySection />
      <ResultsHighlightsSection />
      <NextStepsSection />
    </>
  );
}
