import { OG_SIZE, renderOgCard } from '@/lib/og-card';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'Micheal Joseph | Growth, SEO & Paid Acquisition Operator';

export default function OpenGraphImage() {
  return renderOgCard({
    eyebrow: 'Digital Marketing & Growth',
    title: 'Micheal Joseph',
    subtitle:
      'I help ambitious brands scale paid acquisition, organic search, and full-funnel marketing tied to real revenue.',
    pills: ['Paid Acquisition', 'SEO Systems', 'Marketing Ops'],
    footerPath: 'michealj.com',
    accent: 'emerald',
  });
}
