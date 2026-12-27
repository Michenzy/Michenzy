import { OG_SIZE, renderOgCard } from '@/lib/og-card';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'Growth & Funnel Audit | Micheal Joseph';

export default function GrowthAuditOpenGraphImage() {
  return renderOgCard({
    eyebrow: 'Fixed-Fee Diagnostic · NGN 150,000',
    title: 'Find Where Your Marketing Budget Is Leaking',
    subtitle:
      'Ads teardown, landing page conversion review, tracking check, and a prioritized 90-day roadmap delivered in 7 to 10 days.',
    pills: ['Ads & Funnel', 'Tracking Check', 'Credited to Month 1'],
    footerPath: 'michealj.com',
    accent: 'gold',
  });
}
