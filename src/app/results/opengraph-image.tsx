import { OG_SIZE, renderOgCard } from '@/lib/og-card';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'Results & Case Studies | Micheal Joseph';

export default function ResultsOpenGraphImage() {
  return renderOgCard({
    eyebrow: 'Case Studies',
    title: 'Work That Moves the Bottom Line',
    subtitle:
      'Detailed breakdowns of campaigns, SEO systems, and team launches across fintech, real estate, diagnostics, and logistics.',
    pills: ['Lenco', 'Glep (USA)', 'Osten Laboratory', 'ShipPack'],
    footerPath: 'michealj.com/results',
    accent: 'emerald',
  });
}
