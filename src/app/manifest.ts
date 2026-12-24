import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Micheal Joseph | Growth, SEO & Paid Acquisition Operator',
    short_name: 'Micheal Joseph',
    description:
      'Case studies, growth playbooks, and verified commercial outcomes across SEO operations, paid acquisition, and marketing leadership.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0b0e14',
    theme_color: '#0b0e14',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  };
}
