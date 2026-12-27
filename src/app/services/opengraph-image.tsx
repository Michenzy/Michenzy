import { OG_SIZE, renderOgCard } from '@/lib/og-card';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'Services & Packages | Micheal Joseph';

export default function ServicesOpenGraphImage() {
  return renderOgCard({
    eyebrow: 'Services & Packages',
    title: 'Full-Service Digital Marketing & Growth',
    subtitle:
      'Paid media, SEO & organic growth, full-funnel management, and custom proposals built around measurable commercial outcomes.',
    pills: ['Audit: NGN 150k', 'Paid Ads: NGN 350k+', 'Full-Funnel: NGN 750k+'],
    footerPath: 'michealj.com/services',
    accent: 'gold',
  });
}
