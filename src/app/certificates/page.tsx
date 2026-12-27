import type { Metadata } from 'next';
import {
  buildCertificatesJsonLd,
  buildPageMetadata,
  safeJsonLd,
} from '@/lib/seo';
import CertificatesSection from '@/components/certificates-section';
import NextStepsSection from '@/components/next-steps-section';

export const metadata: Metadata = buildPageMetadata({
  title: 'Qualifications & Certifications',
  description:
    'My academic background and professional certifications in digital marketing, Google Ads, paid social, product management, and applied AI.',
  pathname: '/certificates',
  keywords: [
    'Micheal Joseph Certifications',
    'Google Digital Marketing',
    'Facebook Ads Mastery',
    'Product Management Certificate',
    'Professional Marketing Credentials',
  ],
});

export default function CertificatesPage() {
  const certificatesJsonLd = buildCertificatesJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(certificatesJsonLd) }}
      />
      <CertificatesSection />
      <NextStepsSection />
    </>
  );
}
