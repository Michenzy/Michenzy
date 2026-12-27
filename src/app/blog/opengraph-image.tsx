import { OG_SIZE, renderOgCard } from '@/lib/og-card';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'Blog & Growth Playbooks | Micheal Joseph';

export default function BlogOpenGraphImage() {
  return renderOgCard({
    eyebrow: 'Blog & Teardowns',
    title: 'Practical Playbooks on Growth, SEO & Paid Media',
    subtitle:
      'First-hand lessons from building scalable content systems, optimizing acquisition funnels, and running disciplined budgets.',
    pills: ['SEO & Content Ops', 'Paid Acquisition', 'Strategy & ROI'],
    footerPath: 'michealj.com/blog',
    accent: 'emerald',
  });
}
