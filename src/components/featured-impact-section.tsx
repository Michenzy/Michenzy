import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { flagshipCaseStudies } from '@/lib/portfolio-data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function FeaturedImpactSection() {
  return (
    <section id="featured-impact" className="w-full py-20 md:py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center rounded-full border border-gold/35 bg-gold/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
              2025 – 2026 Highlights
            </span>
            <h2 className="font-headline text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Recent Verified Outcomes
            </h2>
            <p className="text-base text-muted-foreground sm:text-lg">
              Recent work across fintech, real estate, and diagnostics, measured
              by pipeline contribution and return on spend.
            </p>
          </div>
          <Button asChild variant="outline" className="rounded-full bg-card">
            <Link href="/results">
              Inspect All Dossiers
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {flagshipCaseStudies.map((study, index) => {
            const isHeroCard = index === 0;
            return (
              <Link
                key={study.id}
                href={`/results#dossier-${study.id}`}
                className={`group flex ${isHeroCard ? 'lg:col-span-6' : 'lg:col-span-3'}`}
              >
                <Card className="relative flex h-full w-full flex-col overflow-hidden border-border/70 bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl">
                  <div
                    className={`h-1 w-full ${
                      index === 0
                        ? 'bg-gradient-to-r from-primary via-emerald-300 to-gold'
                        : index === 1
                          ? 'bg-gradient-to-r from-gold to-amber-300'
                          : 'bg-gradient-to-r from-sky-400 to-primary'
                    }`}
                  />
                  <CardContent className="flex h-full flex-col justify-between gap-6 p-6 sm:p-7">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Badge variant="secondary" className="font-mono text-[11px]">
                          {study.company} &middot; {study.period}
                        </Badge>
                        <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                      </div>

                      <div>
                        <p className="font-mono text-4xl font-bold tabular-nums text-primary sm:text-5xl">
                          {study.headlineMetric}
                        </p>
                        <p className="mt-1 font-headline text-lg font-bold text-foreground">
                          {study.headlineLabel}
                        </p>
                      </div>

                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {study.summary}
                      </p>
                    </div>

                    <div className="space-y-3 border-t border-border/60 pt-4">
                      <div
                        className={`grid gap-2 ${isHeroCard ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-2'}`}
                      >
                        {study.outcomes.slice(0, isHeroCard ? 4 : 2).map((o) => (
                          <div key={o.label}>
                            <p className="font-mono text-sm font-bold text-foreground">
                              {o.value}
                            </p>
                            <p className="text-[10.5px] text-muted-foreground">
                              {o.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
