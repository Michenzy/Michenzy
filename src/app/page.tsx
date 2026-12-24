import type { Metadata } from 'next';
import HeroSection from '@/components/hero-section';
import HomeBrandsSection from '@/components/home-brands-section';
import ExpertiseSection from '@/components/expertise-section';
import FeaturedImpactSection from '@/components/featured-impact-section';
import ToolsSection from '@/components/tools-section';
import BlogPreviewSection from '@/components/blog-preview-section';
import TestimonialsSection from '@/components/testimonials-section';
import NextStepsSection from '@/components/next-steps-section';

import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Micheal Joseph | Growth, SEO & Paid Acquisition Operator',
  absoluteTitle: true,
  description:
    'Built 4,000+ SEO pages on Webflow, cut paid CPL by 33.3% across Pan-African fintech, and generated 4,400+ qualified signups and leads. Explore verified case studies and playbooks.',
  pathname: '/',
});

export default function Home() {
  return (
    <>
      <HeroSection />
      <HomeBrandsSection />
      <FeaturedImpactSection />
      <ExpertiseSection />
      <ToolsSection />
      <BlogPreviewSection />
      <TestimonialsSection />
      <NextStepsSection />
    </>
  );
}
