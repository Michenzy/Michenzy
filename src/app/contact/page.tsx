import type { Metadata } from 'next';
import { buildContactJsonLd, buildPageMetadata, safeJsonLd } from '@/lib/seo';
import ContactSection from '@/components/contact-section';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact',
  description:
    'Get in touch with me to discuss a Growth & Funnel Audit, paid acquisition, SEO operations, full-funnel marketing, or leadership roles.',
  pathname: '/contact',
  keywords: [
    'Contact Micheal Joseph',
    'Hire Marketing Strategist',
    'Marketing Collaboration',
    'Marketing Projects',
    'Connect with Micheal Joseph',
  ],
});

export default function ContactPage() {
  const contactJsonLd = buildContactJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(contactJsonLd) }}
      />
      <ContactSection />
    </>
  );
}
