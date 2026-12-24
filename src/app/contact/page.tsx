import type { Metadata } from 'next';
import { buildContactJsonLd, buildPageMetadata, safeJsonLd } from '@/lib/seo';
import ContactSection from '@/components/contact-section';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact',
  description:
    'Get in touch with Micheal Joseph to discuss growth leadership, SEO operations, paid acquisition, or marketing collaborations.',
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
