import type { ContactFormValues } from '@/lib/contact-schema';

export interface EntryAuditOffer {
  eyebrow: string;
  title: string;
  price: string;
  numericPrice: number;
  billing: string;
  turnaround: string;
  creditNote: string;
  summary: string;
  deliverables: string[];
  focusKey: ContactFormValues['focus'];
}

export interface ServicePackage {
  id: string;
  name: string;
  price: string;
  numericPrice: number;
  billingNote: string;
  bestFor: string;
  summary: string;
  deliverables: string[];
  featured?: boolean;
  focusKey: ContactFormValues['focus'];
}

export interface EngagementStep {
  step: string;
  title: string;
  detail: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export const entryAuditOffer: EntryAuditOffer = {
  eyebrow: 'Start Here · Fixed-Scope Diagnostic',
  title: 'Growth & Funnel Audit',
  price: '₦150,000',
  numericPrice: 150000,
  billing: 'One-time fixed fee',
  turnaround: '7 to 10 business days',
  creditNote:
    'Credited in full toward Month 1 if we move into a monthly retainer.',
  summary:
    'Before scaling ad spend or committing to a monthly retainer, I audit where money is leaking across your campaigns, landing pages, tracking, and search footprint so every next move is grounded in evidence.',
  deliverables: [
    'Meta & Google Ads account teardown (structure, creative fatigue, bidding, audience overlap, and wasted spend)',
    'Landing page, offer clarity, and lead/checkout conversion review',
    'Tracking & attribution check covering Meta Pixel, CAPI, GA4, and CRM handoff',
    'Technical SEO and commercial search quick-win scan',
    'Prioritized 90-day action roadmap plus a 45-minute walkthrough call',
  ],
  focusKey: 'Growth & Funnel Audit (₦150k)',
};

export const servicePackages: ServicePackage[] = [
  {
    id: 'paid-acquisition',
    name: 'Paid Acquisition & Performance Marketing',
    price: 'Starting at ₦350,000',
    numericPrice: 350000,
    billingNote: 'per month · excludes ad spend',
    bestFor:
      'Businesses ready to turn Meta Ads, Google Search, or Performance Max into a reliable source of qualified leads or sales.',
    summary:
      'Full management of paid acquisition campaigns focused on cost per qualified result, conversion rate, and real revenue contribution rather than surface engagement.',
    deliverables: [
      'Campaign architecture across Meta Ads and/or Google Search & Performance Max',
      'Weekly creative testing roadmap, ad copy angles, and funnel format selection',
      'Audience segmentation, retargeting sequences, and budget pacing',
      'Dedicated conversion tracking checks and landing page recommendations',
      'Weekly commercial scorecard covering cost per qualified lead, completion rate, and next actions',
    ],
    focusKey: 'Paid Acquisition (₦350k+/mo)',
  },
  {
    id: 'seo-organic-growth',
    name: 'SEO, Content & Organic Growth',
    price: 'Starting at ₦400,000',
    numericPrice: 400000,
    billingNote: 'per month · 3-month minimum recommended',
    bestFor:
      'Brands that want compounding inbound traffic from high-intent search queries instead of renting every click forever.',
    summary:
      'End-to-end organic growth covering technical SEO health, keyword architecture, commercial content production, internal linking, and Search Console optimization.',
    deliverables: [
      'Keyword research, competitor gap audits, and commercial topic clustering',
      'Technical SEO fixes, on-page optimization, canonicals, and schema markup',
      'Structured CMS publishing workflows across Webflow, WordPress, or custom stacks',
      'Editorial content production, briefs, and internal linking maintenance',
      'Monthly refresh sprints targeting page-two rankings and decaying high-value URLs',
    ],
    focusKey: 'SEO & Organic Growth (₦400k+/mo)',
  },
  {
    id: 'full-funnel-management',
    name: 'Full-Funnel Digital Marketing Management',
    price: 'Starting at ₦750,000',
    numericPrice: 750000,
    billingNote: 'per month · end-to-end execution',
    bestFor:
      'Growing companies that want one senior operator running paid media, organic search, lifecycle messaging, and reporting together.',
    summary:
      'A unified growth engagement aligning acquisition, conversion, email/CRM nurturing, and content execution under one weekly scorecard tied to pipeline and ROI.',
    deliverables: [
      'Combined Paid Acquisition (Meta & Google Ads) plus SEO & Content Ops',
      'Email and lifecycle sequences to convert, nurture, and retain leads',
      'Conversion-focused landing page briefs, copy, and funnel optimization',
      'Unified GA4, ad platform, and CRM attribution reporting',
      'Bi-weekly strategy calls, channel budgeting, and priority testing roadmap',
    ],
    featured: true,
    focusKey: 'Full-Funnel Management (₦750k+/mo)',
  },
];

export const customAdvisoryOffer = {
  eyebrow: 'Proposal-Based · Custom Scope',
  title: 'Custom Engagements & Fractional Growth Leadership',
  summary:
    'Need multi-market expansion, high-spend media buying, a product launch sprint, marketing ops automation, or hands-on leadership for your internal team? I scope custom proposals around your exact targets and team structure. USD and international billing are available on request.',
  highlights: [
    'Fractional Head of Growth / Marketing leadership',
    'Multi-channel product launches and market entry',
    'High-volume CMS and Google Apps Script / GitHub automation builds',
    'Training, audits, and weekly scorecards for in-house teams',
  ],
  focusKey: 'Custom Proposal / Advisory' as ContactFormValues['focus'],
};

export const fitCriteria = {
  goodFit: [
    'You already have a working offer, product, or service and want predictable inbound demand.',
    'You care about qualified leads, sales, and return on spend rather than likes or impressions.',
    'You are ready to fund a real testing budget (separate from management fees) and fix landing leaks.',
    'You want honest weekly reporting and direct communication with the operator doing the work.',
  ],
  notFit: [
    'You are looking for overnight viral tricks, guaranteed ad results, or bought followers.',
    'You want high-volume social posts with no tracking, offer clarity, or sales follow-up.',
    'You are unwilling to share access to analytics, ad accounts, or basic lead quality feedback.',
    'You want the cheapest possible vendor rather than disciplined commercial execution.',
  ],
};

export const engagementSteps: EngagementStep[] = [
  {
    step: '01',
    title: 'Baseline & Discovery',
    detail:
      'We align on commercial targets, margins, current lead flow, and tracking gaps. If you start with the Growth & Funnel Audit, you leave with a clear 90-day roadmap before committing to ongoing delivery.',
  },
  {
    step: '02',
    title: 'Build & Launch',
    detail:
      'I fix high-priority leaks first (tracking, message match, landing friction), then roll out structured paid campaigns, SEO workflows, or full-funnel sequences built to convert cleanly.',
  },
  {
    step: '03',
    title: 'Measure & Compound',
    detail:
      'Every week we track qualified results, completion rates, and cost efficiency. Weak angles get cut quickly, winning cohorts scale, and evergreen assets keep lowering blended acquisition cost.',
  },
];

export const servicesFaqs: ServiceFaq[] = [
  {
    question: 'Does the monthly fee include my Meta or Google ad spend?',
    answer:
      'No. Retainer fees cover strategy, campaign setup, optimization, creative direction, and reporting. Your ad spend is billed directly to your own Meta or Google Ads account so you keep full ownership and transparency.',
  },
  {
    question: 'How does the ₦150,000 Growth & Funnel Audit credit work?',
    answer:
      'You pay ₦150,000 once and receive the full teardown plus a 90-day roadmap within 7 to 10 business days. If you decide to proceed with any monthly retainer within 30 days of delivery, the full ₦150,000 is deducted from your first month.',
  },
  {
    question: 'Do you bill in NGN only, or can international teams pay in USD?',
    answer:
      'Listed starting tiers are in Nigerian Naira (₦) for local and regional teams. For US, UK, or remote global companies, I prepare custom proposals billed in USD based on scope and market complexity.',
  },
  {
    question: 'What is the typical minimum commitment?',
    answer:
      'The Growth & Funnel Audit is a one-time project with no ongoing lock-in. Monthly paid acquisition engagements run on a rolling 30-day cycle after setup, while SEO and full-funnel engagements perform best with at least a 3-month runway.',
  },
  {
    question: 'How soon after inquiring can we get started?',
    answer:
      'I take on a limited number of active client engagements at a time so strategy and execution stay hands-on. After you submit the form, I reply within 1 business day with availability and next steps.',
  },
];
