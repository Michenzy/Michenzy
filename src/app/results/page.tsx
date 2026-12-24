import type { Metadata } from 'next';
import { FileDown } from 'lucide-react';
import { verifiedMetrics } from '@/lib/portfolio-data';
import { buildPageMetadata, buildResultsJsonLd, safeJsonLd } from '@/lib/seo';
import { Button } from '@/components/ui/button';
import CaseStudiesSection from '@/components/case-studies-section';
import ProofVaultSection from '@/components/proof-vault-section';
import BrandsSection from '@/components/brands-section';
import NextStepsSection from '@/components/next-steps-section';

export const metadata: Metadata = buildPageMetadata({
  title: 'Results & Case Study Dossiers',
  description:
    'Case studies and verified commercial outcomes across Glep (4,000+ Webflow SEO pages), Lenco (-33.3% Meta Ads CPL and 4,400+ signups), Osten Laboratory (Page-1 SEO and sub-$15 PMax conversions), and ShipPack Logistics (+20% ROI).',
  pathname: '/results',
});

const jumpLinks = [
  { href: '#dossiers', label: 'Flagship Dossiers' },
  { href: '#career-wins', label: 'Career Wins' },
  { href: '#proof-vault', label: 'Visual Proof Vault' },
  { href: '#brands', label: 'Brands' },
];

export default function ResultsPage() {
  const resultsJsonLd = buildResultsJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(resultsJsonLd) }}
      />
      <section className="relative overflow-hidden border-b border-border/60 pb-14 pt-14 md:pb-16 md:pt-20">
        <div className="bg-tech-glow pointer-events-none absolute inset-0" />
        <div className="tech-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_20%,black,transparent)]" />

        <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-4">
              <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
                Proven Outcomes &middot; 2022 - 2026
              </span>
              <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                Work That{' '}
                <span className="text-primary">Moves the Bottom Line</span>
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Real campaigns and systems across US real estate, Pan-African
                fintech, paid search, and logistics leadership, laid out clearly
                from problem to execution to outcome.
              </p>
            </div>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full bg-card/80 backdrop-blur"
            >
              <a
                href="/assets/Micheal-Joseph-Resume.pdf"
                download="Micheal-Joseph-Resume.pdf"
              >
                <FileDown className="h-4 w-4 text-primary" />
                Download Resume PDF
              </a>
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {verifiedMetrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-border/70 bg-card/85 p-4 backdrop-blur"
              >
                <p
                  className={`font-mono text-2xl font-bold tabular-nums sm:text-3xl ${
                    metric.accent === 'gold' ? 'text-gold' : 'text-primary'
                  }`}
                >
                  {metric.value}
                </p>
                <p className="mt-1 text-xs font-semibold text-foreground">
                  {metric.label}
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
                  {metric.context}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            {jumpLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full border border-border/70 bg-card/80 px-4 py-1.5 font-mono text-[11px] font-medium text-foreground/85 transition-colors hover:border-primary/50 hover:text-primary"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <CaseStudiesSection />
      <ProofVaultSection />
      <BrandsSection />
      <NextStepsSection />
    </>
  );
}
