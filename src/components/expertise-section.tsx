import {
  BarChart3,
  Cpu,
  Globe,
  Megaphone,
  Users,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const bentoCapabilities = [
  {
    icon: Globe,
    span: 'lg:col-span-7',
    tag: 'CORE SPECIALTY · 01',
    title: 'Programmatic SEO & Content Systems',
    summary:
      'Architecting structured Webflow and WordPress content engines with automated internal linking, search-gap mapping, and Search Console sprint loops.',
    skills: [
      '4,000+ Webflow Pages',
      'Internal Linking Graphs',
      'Technical & On-Page SEO',
      'Search Intent Clustering',
      'Editorial QA Workflows',
    ],
    accent: 'emerald',
  },
  {
    icon: Megaphone,
    span: 'lg:col-span-5',
    tag: 'CORE SPECIALTY · 02',
    title: 'Full-Funnel Paid Acquisition',
    summary:
      'Scaling Meta Ads, Google Search, and Performance Max across US and Pan-African markets, measured on cost per qualified signup and pipeline return.',
    skills: [
      'Meta Creative Testing',
      'Google Search & PMax',
      'LinkedIn B2B Ads',
      'CPL & CPA Discipline',
    ],
    accent: 'gold',
  },
  {
    icon: Cpu,
    span: 'lg:col-span-4',
    tag: 'OPS · 03',
    title: 'Marketing Ops & Automation',
    summary:
      'Replacing repetitive manual checks with Google Apps Script workflows, GitHub-versioned playbooks, and clean CMS pipelines.',
    skills: ['Google Apps Script', 'GitHub Ops', 'Bulk CMS QA'],
    accent: 'emerald',
  },
  {
    icon: BarChart3,
    span: 'lg:col-span-4',
    tag: 'ROI · 04',
    title: 'Analytics, CRO & Budgeting',
    summary:
      'Accounting-trained financial discipline connecting GA4, ad dashboards, and CRM pipeline data straight to budget allocation decisions.',
    skills: ['GA4 & CRM Attribution', 'ROI Audits', 'A/B Testing'],
    accent: 'gold',
  },
  {
    icon: Users,
    span: 'lg:col-span-4',
    tag: 'LIFECYCLE · 05',
    title: 'Social, Community & Leadership',
    summary:
      'Building multi-platform brand authority, Intercom lifecycle flows, and focused teams grounded in clear weekly outcome scorecards.',
    skills: ['Team Leadership', 'Intercom Lifecycle', 'Multi-Market Growth'],
    accent: 'emerald',
  },
];

export default function ExpertiseSection() {
  return (
    <section
      id="expertise"
      className="w-full border-y border-border/60 bg-card/30 py-20 md:py-24"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3">
          <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
            Capabilities
          </span>
          <h2 className="font-headline text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            How I Drive Compounding Growth
          </h2>
          <p className="text-base text-muted-foreground sm:text-lg">
            A modern operator stack built for teams that want both strategic
            rigor and fast hands-on execution.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {bentoCapabilities.map((item) => {
            const Icon = item.icon;
            const isGold = item.accent === 'gold';
            return (
              <Card
                key={item.title}
                className={`group flex flex-col border-border/70 bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-xl ${item.span}`}
              >
                <CardHeader className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                        isGold
                          ? 'border-gold/30 bg-gold/10 text-gold'
                          : 'border-primary/30 bg-primary/10 text-primary'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      {item.tag}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <CardTitle className="font-headline text-xl font-bold sm:text-2xl">
                      {item.title}
                    </CardTitle>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.summary}
                    </p>
                  </div>
                </CardHeader>
                <CardContent className="mt-auto pt-0">
                  <div className="flex flex-wrap gap-2">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-border/70 bg-muted/60 px-2.5 py-1 font-mono text-[11px] font-medium text-foreground/85"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
