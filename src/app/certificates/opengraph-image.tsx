import { OG_SIZE, renderOgCard } from '@/lib/og-card';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'Qualifications & Certifications | Micheal Joseph';

export default function CertificatesOpenGraphImage() {
  return renderOgCard({
    eyebrow: 'Credentials',
    title: 'Qualifications & Certifications',
    subtitle:
      'My academic foundation and verified training across digital marketing, paid advertising, strategy, product, and applied AI.',
    pills: ['Google', 'Meta Ads', 'Product Strategy'],
    footerPath: 'michealj.com/certificates',
    accent: 'emerald',
  });
}
