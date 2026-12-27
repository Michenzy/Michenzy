import type { Metadata } from 'next';
import ServicesPageClient from '@/components/services-page-client';
import {
  buildPageMetadata,
  buildServicesJsonLd,
  safeJsonLd,
} from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Services & Packages',
  description:
    'Work with me on Paid Acquisition, SEO & Organic Growth, Full-Funnel Digital Marketing Management, or start with a fixed-fee ₦150,000 Growth & Funnel Audit.',
  pathname: '/services',
  keywords: [
    'Digital Marketing Services Nigeria',
    'Paid Acquisition Management',
    'SEO Services Lagos',
    'Growth Marketing Consultant',
    'Marketing Audit Nigeria',
  ],
});

export default function ServicesPage() {
  const servicesJsonLd = buildServicesJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(servicesJsonLd) }}
      />
      <ServicesPageClient />
    </>
  );
}
