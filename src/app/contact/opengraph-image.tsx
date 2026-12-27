import { OG_SIZE, renderOgCard } from '@/lib/og-card';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'Contact | Micheal Joseph';

export default function ContactOpenGraphImage() {
  return renderOgCard({
    eyebrow: 'Get in Touch',
    title: "Let's Build Something Measurable",
    subtitle:
      'Reach out about a marketing engagement, Growth & Funnel Audit, advisory scope, or senior growth leadership role.',
    pills: ['hello@michealj.com', '1-Day Reply'],
    footerPath: 'michealj.com/contact',
    accent: 'gold',
  });
}
