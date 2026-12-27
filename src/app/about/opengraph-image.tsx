import { OG_SIZE, renderOgCard } from '@/lib/og-card';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'About & Career Timeline | Micheal Joseph';

export default function AboutOpenGraphImage() {
  return renderOgCard({
    eyebrow: 'About & Timeline',
    title: 'Operator Background & Career Journey',
    subtitle:
      'Accounting-trained marketer combining financial rigor, hands-on execution, and remote leadership across US and African markets.',
    pills: ['BSc Accounting', 'MSc Marketing (In view)', 'Lagos · Remote'],
    footerPath: 'michealj.com/about',
    accent: 'gold',
  });
}
