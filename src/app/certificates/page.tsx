import type { Metadata } from 'next';
import CertificatesSection from '@/components/certificates-section';
import NextStepsSection from '@/components/next-steps-section';

export const metadata: Metadata = {
  title: 'Professional Certifications',
  description:
    "A collection of Micheal Joseph's professional certifications in digital marketing, Google Ads, product management, and more.",
  keywords: [
    'Micheal Joseph Certifications',
    'Google Digital Marketing',
    'Facebook Ads Mastery',
    'Product Management Certificate',
    'Professional Marketing Credentials',
  ],
  alternates: {
    canonical: '/certificates',
  },
};

export default function CertificatesPage() {
  return (
    <>
      <CertificatesSection />
      <NextStepsSection />
    </>
  );
}
