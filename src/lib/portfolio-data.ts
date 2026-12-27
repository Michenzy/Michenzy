export interface VerifiedMetric {
  value: string;
  label: string;
  context: string;
  accent?: 'emerald' | 'gold';
}

export const verifiedMetrics: VerifiedMetric[] = [
  {
    value: '-33.3%',
    label: 'Paid CPL Cut',
    context: 'Pan-African fintech campaigns at Lenco',
    accent: 'emerald',
  },
  {
    value: '4,400+',
    label: 'Qualified Signups & Leads',
    context: 'Paid acquisition across Nigeria & Zambia',
    accent: 'gold',
  },
  {
    value: '4,000+',
    label: 'SEO Pages Published',
    context: 'Webflow CMS engine built for Glep (USA)',
    accent: 'emerald',
  },
  {
    value: '+20%',
    label: 'Marketing ROI Lift',
    context: '5-person team & $25K budget at ShipPack',
    accent: 'gold',
  },
  {
    value: '₦25M+',
    label: 'Revenue Influenced',
    context: 'B2B partnerships & e-commerce launch',
    accent: 'emerald',
  },
];

export type DossierDiscipline =
  | 'All'
  | 'Paid Acquisition'
  | 'SEO & Content Ops'
  | 'Leadership & Launches';

export interface FlagshipChartDatum {
  name: string;
  primary: number;
  secondary: number;
}

export interface FlagshipCaseStudy {
  id: 'lenco' | 'glep' | 'osten';
  company: string;
  period: string;
  market: string;
  role: string;
  discipline: Exclude<DossierDiscipline, 'All'>;
  headlineMetric: string;
  headlineLabel: string;
  summary: string;
  challenge: string;
  execution: string[];
  outcomes: { label: string; value: string }[];
  stack: string[];
  chartTitle: string;
  chartSubtitle: string;
  chartPrimaryLabel: string;
  chartSecondaryLabel: string;
  chartSecondaryUnit?: string;
  chartData: FlagshipChartDatum[];
}

export const flagshipCaseStudies: FlagshipCaseStudy[] = [
  {
    id: 'lenco',
    company: 'Lenco',
    period: '2026',
    market: 'Nigeria & Zambia',
    role: 'Marketing & Communication Executive (Contract)',
    discipline: 'Paid Acquisition',
    headlineMetric: '-33.3%',
    headlineLabel: 'Cost Per Lead Reduction',
    summary:
      'Lowered acquisition cost across Pan-African fintech expansion campaigns while shipping 2,000+ content pieces and running cleaner marketing ops.',
    challenge:
      'Grow qualified business registrations and form leads across Nigeria, Zambia, and a new B2B API launch without letting acquisition cost creep up.',
    execution: [
      'Rebuilt Meta Ads lead campaigns around tighter creative testing, local messaging, and cleaner audience splits.',
      'Managed and published 2,000+ content pieces across blogs, newsletters, social channels, product updates, and promotions.',
      'Supported Zambia localization, community management, and event campaigns on the ground.',
      'Connected marketing and ops workflows with WordPress, Intercom, Google Apps Script, and GitHub.',
    ],
    outcomes: [
      { label: 'Paid CPL Change', value: '-33.3%' },
      { label: 'Qualified Signups & Leads', value: '4,400+' },
      { label: 'Content Published', value: '2,000+' },
      { label: 'Markets Scaled', value: 'NG & ZM' },
    ],
    stack: [
      'Meta Ads',
      'WordPress',
      'Intercom',
      'Google Apps Script',
      'GitHub',
      'GA4',
    ],
    chartTitle: 'Indexed CPL & Conversion Share',
    chartSubtitle:
      'Relative CPL index (earlier baseline = 100, lower is better) compared with share of total conversions across 2026 campaigns.',
    chartPrimaryLabel: 'Conversion Share (%)',
    chartSecondaryLabel: 'CPL Index',
    chartSecondaryUnit: '',
    chartData: [
      { name: 'Baseline', primary: 9, secondary: 100 },
      { name: 'Zambia Scale', primary: 78, secondary: 77 },
      { name: 'Scale Up 2.0', primary: 9, secondary: 67 },
      { name: 'Zambia API', primary: 4, secondary: 84 },
    ],
  },
  {
    id: 'glep',
    company: 'Glep (USA)',
    period: '2026',
    market: 'United States · Remote',
    role: 'Content Marketer',
    discipline: 'SEO & Content Ops',
    headlineMetric: '4,000+',
    headlineLabel: 'SEO Pages Managed on Webflow',
    summary:
      'Built and maintained a high-output US real estate SEO engine on Webflow CMS while running $40K+ in US paid acquisition campaigns.',
    challenge:
      'Grow organic search coverage in a crowded US real estate market while testing paid creative angles to generate qualified platform signups.',
    execution: [
      'Produced and managed 4,000+ SEO content pieces on Webflow CMS with deliberate internal linking across topic clusters.',
      'Ran competitive research and content gap audits to prioritize high-intent commercial pages.',
      'Managed US Meta Ads testing and lead generation ($40K+ spend tier) targeting real estate operators and investors.',
      'Used Google Search Console, Webflow, Google Apps Script, and GitHub to automate QA checks and track organic performance.',
    ],
    outcomes: [
      { label: 'SEO Pages Managed', value: '4,000+' },
      { label: 'Qualified US Signups & Leads', value: '440+' },
      { label: 'US Spend Tier Managed', value: '$40K+' },
      { label: 'Ops Workflow', value: 'Automated' },
    ],
    stack: [
      'Webflow CMS',
      'Meta Ads',
      'Google Search Console',
      'Google Apps Script',
      'GitHub',
    ],
    chartTitle: 'US Paid Cohort Conversion Share & Efficiency',
    chartSubtitle:
      'Share of total qualified signups and leads vs. relative cost-efficiency index (100 = strongest efficiency cohort).',
    chartPrimaryLabel: 'Conversion Share (%)',
    chartSecondaryLabel: 'Efficiency Index',
    chartSecondaryUnit: '',
    chartData: [
      { name: 'Broad Testing', primary: 74, secondary: 92 },
      { name: 'SFR Creative', primary: 14, secondary: 74 },
      { name: 'Niche Funnels', primary: 9, secondary: 62 },
      { name: 'Direct Lead Gen', primary: 3, secondary: 100 },
    ],
  },
  {
    id: 'osten',
    company: 'Osten Laboratory',
    period: '2025 - 2026',
    market: 'Lagos State · Contract',
    role: 'Content Digital Marketer',
    discipline: 'Paid Acquisition',
    headlineMetric: 'Page 1',
    headlineLabel: 'Commercial SEO Rankings & Paid Leads',
    summary:
      'Paired Page-1 commercial SEO content with lean Google Search and Performance Max campaigns to bring in steady, conversion-focused demand.',
    challenge:
      'Capture inbound buyers across Google Search, Performance Max, and organic listings without wasting limited budget.',
    execution: [
      'Managed Google Search and Performance Max campaigns focused on measurable conversions at a sub-$15 PMax cost per conversion tier.',
      'Published SEO pages, blog guides, email sequences, and social content that earned first-page rankings for priority commercial keywords.',
      'Aligned acquisition reporting with Business Development and Technical teams through GA4, ad dashboards, and CRM data.',
    ],
    outcomes: [
      { label: 'SEO Rankings', value: 'Page 1' },
      { label: 'Direct Paid Conversions', value: '24+' },
      { label: 'PMax Cost / Conv. Tier', value: 'Sub-$15' },
      { label: 'Channels Aligned', value: '3 Core' },
    ],
    stack: [
      'Google Search Ads',
      'Performance Max',
      'Google Analytics',
      'SEO Content',
      'CRM Reporting',
    ],
    chartTitle: 'Conversion Mix & Cost Efficiency',
    chartSubtitle:
      'Channel comparison across Performance Max, Google Search, and organic SEO focusing on real conversion contribution.',
    chartPrimaryLabel: 'Demand Share (%)',
    chartSecondaryLabel: 'Efficiency Index',
    chartSecondaryUnit: '',
    chartData: [
      { name: 'Performance Max', primary: 52, secondary: 100 },
      { name: 'Google Search', primary: 26, secondary: 72 },
      { name: 'Organic SEO', primary: 22, secondary: 94 },
    ],
  },
];

export interface AdditionalCaseStudy {
  company: string;
  period: string;
  role: string;
  market: string;
  discipline: Exclude<DossierDiscipline, 'All'>;
  metric: string;
  metricLabel: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export const additionalCaseStudies: AdditionalCaseStudy[] = [
  {
    company: 'ShipPack Logistics',
    period: '2024',
    role: 'Head of Marketing',
    market: 'USA · Remote',
    discipline: 'Leadership & Launches',
    metric: '+20% ROI',
    metricLabel: 'On $25K Budget · 5-Person Team',
    summary:
      'Built and mentored a 5-person marketing department from scratch, tying digital, PR, and social execution directly to pipeline targets.',
    highlights: [
      '+15% qualified leads via segmented go-to-market strategy',
      '+5% market share within two quarters',
      '+30% team productivity through hands-on coaching',
    ],
    stack: ['GTM Strategy', 'Team Leadership', 'Budget Allocation', 'Analytics'],
  },
  {
    company: 'Savvy Media Africa',
    period: '2025',
    role: 'Business Strategist',
    market: 'Lagos · Hybrid',
    discipline: 'SEO & Content Ops',
    metric: '100%',
    metricLabel: 'Active Accounts Audited & Refined',
    summary:
      'Strengthened client retention through honest ROI audits, tighter posting cadences, and thought-leadership calendars across LinkedIn and Instagram.',
    highlights: [
      '+20% engagement rate across active accounts',
      '100% of active clients received tailored strategy updates',
      'Opened upsells across influencer and event campaigns',
    ],
    stack: ['LinkedIn', 'Instagram', 'ROI Audits', 'Content Strategy'],
  },
  {
    company: 'roPay Africa',
    period: '2024',
    role: 'Digital Marketer / Social Media Manager',
    market: 'Lagos · Remote',
    discipline: 'Leadership & Launches',
    metric: '+40%',
    metricLabel: 'Qualified Leads in 6 Months',
    summary:
      'Ran an integrated social funnel across Facebook, Instagram, X, and LinkedIn that converted daily engagement into qualified fintech inquiries.',
    highlights: [
      '+25% website referral traffic inside 6 months',
      'Built consistent editorial calendars across four channels',
      'Improved inquiry handling with fast community response',
    ],
    stack: ['Social Strategy', 'Lead Generation', 'Content Calendars'],
  },
  {
    company: 'Digitalents Hub / Sole Fitness NG',
    period: '2023',
    role: 'BD / Marketing Executive',
    market: 'Lagos · Part-Time',
    discipline: 'Leadership & Launches',
    metric: '₦20M+',
    metricLabel: 'Annual Partnership Revenue',
    summary:
      'Combined B2B partnerships with hands-on product launches, including taking Sole Fitness Nigeria to commercial e-commerce sales inside 90 days.',
    highlights: [
      '15+ strategic partnerships driving ₦20M in annual SBU revenue',
      'Sole Fitness NG launch drove ₦5M in initial e-commerce sales',
      '5+ client projects delivered on time and 10% under budget',
    ],
    stack: ['Brand Launch', 'Partnerships', 'E-commerce', 'Project Mgmt'],
  },
  {
    company: 'CoinNewsExtraTV',
    period: '2022',
    role: 'Digital Marketing Strategist',
    market: 'Lagos · Contract',
    discipline: 'SEO & Content Ops',
    metric: '+20%',
    metricLabel: 'Above Lead Generation Targets',
    summary:
      'Directed 3 major multi-format campaigns across marketing, design, and influencer teams while cutting audience churn.',
    highlights: [
      'Exceeded lead generation targets by 20% across 3 campaigns',
      '-15% audience churn after diversifying content formats',
      '+45% increase in active social engagement',
    ],
    stack: ['Multi-Format Content', 'Influencer Ops', 'Campaign Strategy'],
  },
];

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  highlightBadge: string;
  bullets: string[];
}

export const careerTimeline: ExperienceItem[] = [
  {
    role: 'Content Marketer',
    company: 'Glep (USA)',
    location: 'Remote',
    period: '2026',
    type: 'Full-Time',
    highlightBadge: '4,000+ SEO Pages',
    bullets: [
      'Produced and managed 4,000+ SEO content pieces on Webflow CMS with deliberate internal linking.',
      'Managed US paid acquisition ($40K+ spend tier) driving 440+ qualified signups and leads.',
      'Used Google Search Console, Webflow, Google Apps Script, and GitHub to keep content ops clean.',
    ],
  },
  {
    role: 'Marketing & Communication Executive',
    company: 'Lenco',
    location: 'Lagos State',
    period: '2026',
    type: 'Contract',
    highlightBadge: '-33.3% Paid CPL',
    bullets: [
      'Cut cost per lead by 33.3% across Pan-African fintech campaigns, delivering 4,400+ qualified signups and leads.',
      'Managed and published 2,000 content pieces across blogs, social media, newsletters, and product updates.',
      'Ran WordPress, Intercom, email communications, Google Apps Script, and GitHub workflows.',
    ],
  },
  {
    role: 'Content Digital Marketer',
    company: 'Osten Laboratory',
    location: 'Lagos State',
    period: '2025 - 2026',
    type: 'Contract',
    highlightBadge: 'Page-1 SEO & Paid Leads',
    bullets: [
      'Managed Google Search and Performance Max campaigns delivering 24+ direct conversions at a sub-$15 PMax cost per conversion tier.',
      'Published SEO content that earned first-page rankings for priority commercial keywords.',
      'Aligned performance reporting across GA4, ad dashboards, and CRM data.',
    ],
  },
  {
    role: 'Business Strategist',
    company: 'Savvy Media Africa',
    location: 'Lagos State',
    period: '2025',
    type: 'Hybrid',
    highlightBadge: '100% Accounts Audited',
    bullets: [
      'Delivered tailored strategy refinements for 100% of active client accounts after ROI audits.',
      'Raised engagement rate by 20% by adjusting posting schedules and content formats.',
      'Built weekly LinkedIn and Instagram thought-leadership calendars.',
    ],
  },
  {
    role: 'Head of Marketing',
    company: 'ShipPack Logistics (USA)',
    location: 'Remote',
    period: '2024',
    type: 'Full-Time',
    highlightBadge: '+20% ROI · 5-Person Team',
    bullets: [
      'Built and led a 5-person marketing department, raising team productivity by 30%.',
      'Managed a $25K annual budget delivering +20% ROI and +15% qualified leads.',
      'Grew market share by 5% within two quarters using competitive and customer data.',
    ],
  },
  {
    role: 'Digital Marketer / Social Media Manager',
    company: 'roPay Africa',
    location: 'Lagos State',
    period: '2024',
    type: 'Remote',
    highlightBadge: '+40% Qualified Leads',
    bullets: [
      'Increased qualified leads by 40% and website referral traffic by 25% in 6 months.',
      'Managed editorial calendars and daily community engagement across Facebook, Instagram, X, and LinkedIn.',
    ],
  },
  {
    role: 'Business Development / Marketing Executive',
    company: 'Digitalents Hub',
    location: 'Lagos State',
    period: '2023',
    type: 'Part-Time',
    highlightBadge: '₦20M Annual Revenue',
    bullets: [
      'Closed 15+ strategic partnerships adding ₦20M in annual revenue across core business units.',
      'Led the digital launch of Sole Fitness Nigeria, generating ₦5M in initial e-commerce sales inside 90 days.',
      'Delivered 5+ client projects on time and 10% under budget on average.',
    ],
  },
  {
    role: 'Digital Marketing Strategist',
    company: 'CoinNewsExtraTV',
    location: 'Lagos State',
    period: '2022',
    type: 'Contract',
    highlightBadge: '+20% Above Lead Targets',
    bullets: [
      'Led 3 major campaigns across marketing, design, and influencer teams, beating lead targets by 20%.',
      'Increased active engagement by 45% and lowered audience churn by 15%.',
    ],
  },
];

export const education = [
  {
    degree: 'MSc Marketing',
    school: 'Lagos State University',
    status: 'In view',
    note: 'Building deeper grounding in quantitative marketing, brand strategy, and consumer analytics.',
  },
  {
    degree: 'BSc Accounting',
    school: 'Ekiti State University',
    status: '2022',
    note: 'Training in financial statements, P&L literacy, budgeting, and ROI accountability.',
  },
];

export interface ToolCluster {
  title: string;
  subtitle: string;
  tools: { name: string; tag: string }[];
}

export const operatorToolClusters: ToolCluster[] = [
  {
    title: 'CMS & Web Operations',
    subtitle: 'Shipping large SEO libraries and focused conversion pages',
    tools: [
      { name: 'Webflow CMS', tag: '4,000+ Pages' },
      { name: 'WordPress', tag: '2,000+ Assets' },
      { name: 'GitHub', tag: 'Ops & Versioning' },
      { name: 'Landing Pages', tag: 'Conversion UX' },
    ],
  },
  {
    title: 'SEO & Analytics',
    subtitle: 'Tracking rankings, pipeline truth, and return on spend',
    tools: [
      { name: 'Google Search Console', tag: 'Search Health' },
      { name: 'Google Analytics 4', tag: 'Attribution' },
      { name: 'SEO Platforms', tag: 'Gap Research' },
      { name: 'CRM Reporting', tag: 'Pipeline Truth' },
    ],
  },
  {
    title: 'Paid Acquisition',
    subtitle: 'Acquiring qualified signups across US and African markets',
    tools: [
      { name: 'Meta Ads Manager', tag: 'Creative Testing' },
      { name: 'Google Ads', tag: 'Search & PMax' },
      { name: 'LinkedIn Ads', tag: 'B2B Demand Gen' },
      { name: 'Ad Dashboards', tag: 'CPL Control' },
    ],
  },
  {
    title: 'Automation & Lifecycle',
    subtitle: 'Cutting manual work across campaigns and customer messaging',
    tools: [
      { name: 'Google Apps Script', tag: 'Workflow Ops' },
      { name: 'Intercom', tag: 'Lifecycle & Support' },
      { name: 'Email Marketing', tag: 'Lead Nurturing' },
      { name: 'Content Calendars', tag: 'Multi-Channel' },
    ],
  },
];

export interface BrandItem {
  name: string;
  logo: string;
  sector: string;
  darkSurface?: boolean;
}

export const brandShowcase: BrandItem[] = [
  {
    name: 'Glep (USA)',
    logo: '/assets/brands/glep.png',
    sector: 'US Real Estate',
  },
  {
    name: 'Lenco',
    logo: '/assets/brands/lenco.png',
    sector: 'Pan-African Fintech',
  },
  {
    name: 'Osten Laboratory',
    logo: '/assets/brands/osten-laboratory.png',
    sector: 'Diagnostics & Search',
  },
  {
    name: 'Savvy Media Africa',
    logo: '/assets/brands/savvy-media-africa.png',
    sector: 'Media Strategy',
  },
  {
    name: 'ShipPack Logistics',
    logo: '/assets/brands/theshippack.png',
    sector: 'US Logistics',
  },
  {
    name: 'roPay Africa',
    logo: '/assets/brands/ropay.png',
    sector: 'Fintech',
  },
  {
    name: 'CoinNewsExtraTV',
    logo: '/assets/brands/coinnewsextratv.jpg',
    sector: 'Media & Web3',
  },
  {
    name: 'SoleFitness Nigeria',
    logo: '/assets/brands/sole-fitness-ng.jpg',
    sector: 'E-commerce',
  },
  {
    name: 'Digitalents Hub',
    logo: '/assets/brands/digitalents-hub-limited.jpg',
    sector: 'Venture Studio',
  },
  {
    name: 'Aforjarik HR Partners',
    logo: '/assets/brands/aforjarik-hr-partners.jpg',
    sector: 'B2B HR',
  },
  {
    name: 'Digital AD Planet',
    logo: '/assets/brands/digital-ad-planet.jpg',
    sector: 'AdTech',
  },
  {
    name: 'Enterprise Digests',
    logo: '/assets/brands/enterprise-digests.jpg',
    sector: 'Business Media',
  },
  {
    name: 'SDGC',
    logo: '/assets/brands/success-drives-global-consult.jpg',
    sector: 'Consulting',
  },
  {
    name: 'Voucher Africa',
    logo: '/assets/brands/voucher-africa.jpg',
    sector: 'Fintech',
  },
];

export const aboutFaqs = [
  {
    question: 'Who is Micheal Joseph and what do I specialize in?',
    answer:
      'I am a digital marketing strategist and growth operator based in Lagos, Nigeria, working with teams globally. I specialize in paid acquisition (Meta Ads, Google Search, and Performance Max), scalable SEO and CMS content operations, full-funnel marketing management, and revenue-tied analytics reporting.',
  },
  {
    question: 'What industries and markets have I worked across?',
    answer:
      'I have led campaigns and growth systems across US real estate, Pan-African fintech, diagnostics, US logistics, B2B HR, media, and e-commerce, supporting audiences across Nigeria, Zambia, the United States, and remote global markets.',
  },
  {
    question: 'How does an accounting background change how I manage marketing?',
    answer:
      'With a BSc in Accounting and an MSc in Marketing in view, I treat marketing budgets like capital allocation. Every channel, test, and retainer is tracked against cost per qualified lead, conversion efficiency, and payback rather than clicks, views, or follower counts.',
  },
];
