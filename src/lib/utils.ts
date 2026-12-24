import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const associatedBrands = [
  {
    name: 'CoinNewsExtraTV',
    logo: '/assets/brands/coinnewsextratv.jpg',
    dataAiHint: 'CoinNewsExtraTV logo',
  },
  {
    name: 'ShipPack',
    logo: '/assets/brands/theshippack.png',
    dataAiHint: 'ShipPack logo',
  },
  {
    name: 'roPay',
    logo: '/assets/brands/ropay.png',
    dataAiHint: 'roPay logo',
  },
  {
    name: 'SoleFitness Nigeria',
    logo: '/assets/brands/sole-fitness-ng.jpg',
    dataAiHint: 'SoleFitness Nigeria logo',
  },
  {
    name: 'Digitalents Hub Nigeria',
    logo: '/assets/brands/digitalents-hub-limited.jpg',
    dataAiHint: 'Digitalents Hub Limited logo',
  },
  {
    name: 'Aforjarik HR Partners',
    logo: '/assets/brands/aforjarik-hr-partners.jpg',
    dataAiHint: 'Aforjarik HR Partners logo',
  },
  {
    name: 'Digital AD Planet',
    logo: '/assets/brands/digital-ad-planet.jpg',
    dataAiHint: 'Digital AD Planet logo',
  },
  {
    name: 'Enterprise Digests',
    logo: '/assets/brands/enterprise-digests.jpg',
    dataAiHint: 'Enterprise Digests logo',
  },
  {
    name: 'SDGC',
    logo: '/assets/brands/success-drives-global-consult.jpg',
    dataAiHint: 'SDGC logo',
  },
  {
    name: 'Voucher Africa',
    logo: '/assets/brands/voucher-africa.jpg',
    dataAiHint: 'Voucher Africa logo',
  },
] as const;

export type CertificateCategory =
  | 'Marketing & Ads'
  | 'Strategy & Product'
  | 'Tech & AI'
  | 'Leadership & Business';

export interface CertificateItem {
  title: string;
  issuer: string;
  category: CertificateCategory;
  embedUrl: string;
  viewUrl: string;
}

export const certificates: CertificateItem[] = [
  {
    title: 'Google Digital Marketing Certificate',
    issuer: 'Google',
    category: 'Marketing & Ads',
    embedUrl:
      'https://drive.google.com/file/d/1QOhppZfb3q1_8apzkepI0TqU14QgOpsm/preview',
    viewUrl:
      'https://drive.google.com/file/d/1QOhppZfb3q1_8apzkepI0TqU14QgOpsm/view',
  },
  {
    title: 'Facebook AD Mastery',
    issuer: 'Meta & Advertising Training',
    category: 'Marketing & Ads',
    embedUrl:
      'https://drive.google.com/file/d/1PYqHMv9MM6Bancuk3vjRTZy30nUbqa3V/preview',
    viewUrl:
      'https://drive.google.com/file/d/1PYqHMv9MM6Bancuk3vjRTZy30nUbqa3V/view',
  },
  {
    title: 'Strategic Marketing Plan',
    issuer: 'Strategic Marketing Credential',
    category: 'Strategy & Product',
    embedUrl:
      'https://drive.google.com/file/d/1AR4QekiYb8h9LhiwGZ0vxmViSW1T9RQf/preview',
    viewUrl:
      'https://drive.google.com/file/d/1AR4QekiYb8h9LhiwGZ0vxmViSW1T9RQf/view',
  },
  {
    title: 'Product Management',
    issuer: 'Product Management Certification',
    category: 'Strategy & Product',
    embedUrl:
      'https://drive.google.com/file/d/1rci85Y7YkKLkBw3fNrLmsBKRfA3_DJRV/preview',
    viewUrl:
      'https://drive.google.com/file/d/1rci85Y7YkKLkBw3fNrLmsBKRfA3_DJRV/view',
  },
  {
    title: 'Professional Soft Skills',
    issuer: 'Leadership & Career Development',
    category: 'Leadership & Business',
    embedUrl:
      'https://drive.google.com/file/d/1_K4aRYjZikKCPY0Rbp6hdOm6U43GrlTb/preview',
    viewUrl:
      'https://drive.google.com/file/d/1_K4aRYjZikKCPY0Rbp6hdOm6U43GrlTb/view',
  },
  {
    title: 'Employability Skill Training',
    issuer: 'Workplace Readiness Program',
    category: 'Leadership & Business',
    embedUrl:
      'https://drive.google.com/file/d/1laTJGnfuj00iwR9YTJKOximR5eL8tigg/preview',
    viewUrl:
      'https://drive.google.com/file/d/1laTJGnfuj00iwR9YTJKOximR5eL8tigg/view',
  },
  {
    title: 'AI Career Essentials',
    issuer: 'Applied AI Training',
    category: 'Tech & AI',
    embedUrl:
      'https://drive.google.com/file/d/1bQMr1xNKYJ2TkIAqPgWzrIwwc76onJpd/preview',
    viewUrl:
      'https://drive.google.com/file/d/1bQMr1xNKYJ2TkIAqPgWzrIwwc76onJpd/view',
  },
  {
    title: 'Grant Writing',
    issuer: 'Funding & Proposal Strategy',
    category: 'Leadership & Business',
    embedUrl:
      'https://drive.google.com/file/d/15BRHEbrEZf5dVrw8BImlWO1kiVqL5Yky/preview',
    viewUrl:
      'https://drive.google.com/file/d/15BRHEbrEZf5dVrw8BImlWO1kiVqL5Yky/view',
  },
  {
    title: 'Blockchain',
    issuer: 'Web3 & Digital Ecosystems',
    category: 'Tech & AI',
    embedUrl:
      'https://drive.google.com/file/d/1jIOpyDnI6RFuHeG0bTieV6Ay-mj3aD61/preview',
    viewUrl:
      'https://drive.google.com/file/d/1jIOpyDnI6RFuHeG0bTieV6Ay-mj3aD61/view',
  },
  {
    title: 'Google Developer Certificate',
    issuer: 'Google',
    category: 'Tech & AI',
    embedUrl:
      'https://drive.google.com/file/d/1G_77UaxNbo8JB1ttLEvGABDCXplHNhUG/preview',
    viewUrl:
      'https://drive.google.com/file/d/1G_77UaxNbo8JB1ttLEvGABDCXplHNhUG/view',
  },
];
