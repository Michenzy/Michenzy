'use client';

import { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Target,
} from 'lucide-react';
import {
  additionalCaseStudies,
  flagshipCaseStudies,
  type DossierDiscipline,
} from '@/lib/portfolio-data';
import CaseStudyChart from '@/components/case-study-chart';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

const careerWinDisciplines: DossierDiscipline[] = [
  'All',
  'SEO & Content Ops',
  'Leadership & Launches',
];

export default function CaseStudiesSection() {
  const [activeId, setActiveId] = useState<'lenco' | 'glep' | 'osten'>('lenco');
  const [disciplineFilter, setDisciplineFilter] =
    useState<DossierDiscipline>('All');

  const activeDossier =
    flagshipCaseStudies.find((s) => s.id === activeId) ??
    flagshipCaseStudies[0];

  const filteredAdditional =
    disciplineFilter === 'All'
      ? additionalCaseStudies
      : additionalCaseStudies.filter((c) => c.discipline === disciplineFilter);

  return (
    <>
      <section
        id="dossiers"
        className="w-full scroll-mt-20 border-b border-border/60 bg-card/25 py-16 md:py-24"
      >
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-2.5">
              <span className="inline-flex items-center rounded-full border border-gold/35 bg-gold/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                Flagship 2025 – 2026 Dossiers
              </span>
              <h2 className="font-headline text-3xl font-extrabold tracking-tight sm:text-4xl">
                Recent Campaigns &amp; Systems
              </h2>
              <p className="text-sm text-muted-foreground sm:text-base">
                Select any company to inspect the full problem, execution stack,
                and indexed performance breakdown.
              </p>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Select flagship case study"
            className="mt-10 grid grid-cols-1 gap-3.5 md:grid-cols-3"
          >
            {flagshipCaseStudies.map((study) => {
              const selected = study.id === activeId;
              return (
                <button
                  key={study.id}
                  id={`dossier-${study.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(study.id)}
                  className={cn(
                    'flex scroll-mt-28 flex-col gap-2 rounded-2xl border p-5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                    selected
                      ? 'border-primary bg-primary/12 shadow-lg shadow-primary/10'
                      : 'border-border/70 bg-card hover:border-primary/40'
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                      {study.period} &middot; {study.market}
                    </span>
                    <ArrowUpRight
                      className={cn(
                        'h-4 w-4',
                        selected ? 'text-primary' : 'text-muted-foreground'
                      )}
                    />
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-headline text-xl font-bold text-foreground">
                      {study.company}
                    </span>
                    <span className="font-mono text-xl font-bold text-primary">
                      {study.headlineMetric}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {study.headlineLabel}
                  </p>
                </button>
              );
            })}
          </div>

          <Card className="mt-6 overflow-hidden border-border/80 bg-card shadow-xl">
            <div className="h-1 w-full bg-gradient-to-r from-primary via-emerald-300 to-gold" />
            <CardHeader className="border-b border-border/60 pb-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge className="bg-primary/15 text-primary hover:bg-primary/20">
                      {activeDossier.discipline}
                    </Badge>
                    <Badge variant="outline" className="font-mono text-[11px]">
                      {activeDossier.period}
                    </Badge>
                  </div>
                  <CardTitle className="font-headline text-2xl font-extrabold sm:text-3xl">
                    {activeDossier.company}: {activeDossier.headlineLabel}
                  </CardTitle>
                  <p className="text-sm font-medium text-muted-foreground">
                    {activeDossier.role} &middot; {activeDossier.market}
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {activeDossier.outcomes.map((outcome) => (
                  <div
                    key={outcome.label}
                    className="rounded-xl border border-border/60 bg-background/70 px-4 py-3"
                  >
                    <p className="font-mono text-xl font-bold tabular-nums text-primary sm:text-2xl">
                      {outcome.value}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-muted-foreground">
                      {outcome.label}
                    </p>
                  </div>
                ))}
              </div>
            </CardHeader>

            <CardContent className="grid grid-cols-1 gap-8 p-6 lg:grid-cols-12 lg:p-8">
              <div className="space-y-6 lg:col-span-5">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                    <Target className="h-4 w-4" />
                    The Challenge
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {activeDossier.challenge}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                    What I Executed
                  </p>
                  <ul className="space-y-2">
                    {activeDossier.execution.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/85"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Tools &amp; Channels
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeDossier.stack.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md border border-border/70 bg-muted/60 px-2.5 py-1 font-mono text-[11px] font-medium text-foreground/85"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-start gap-4 rounded-2xl border border-border/70 bg-background/60 p-5 lg:col-span-7">
                <div>
                  <h3 className="font-headline text-lg font-bold text-foreground">
                    {activeDossier.chartTitle}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {activeDossier.chartSubtitle}
                  </p>
                </div>

                <div className="h-[290px] w-full sm:h-[320px]">
                  <CaseStudyChart
                    data={activeDossier.chartData}
                    primaryLabel={activeDossier.chartPrimaryLabel}
                    secondaryLabel={activeDossier.chartSecondaryLabel}
                    secondaryUnit={activeDossier.chartSecondaryUnit}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section
        id="career-wins"
        className="w-full scroll-mt-20 border-b border-border/60 bg-background py-16 md:py-24"
      >
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-2.5">
              <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
                2022 – 2025 Track Record
              </span>
              <h2 className="font-headline text-3xl font-extrabold tracking-tight sm:text-4xl">
                Earlier Career Wins &amp; Launches
              </h2>
              <p className="text-sm text-muted-foreground sm:text-base">
                Filter by discipline to scan leadership roles, agency ROI
                audits, product launches, and media growth.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter career wins by discipline"
              className="flex flex-wrap gap-2"
            >
              {careerWinDisciplines.map((item) => {
                const active = disciplineFilter === item;
                return (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setDisciplineFilter(item)}
                    className={cn(
                      'rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all',
                      active
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border/70 bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground'
                    )}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredAdditional.map((item) => (
              <Card
                key={item.company}
                className="flex flex-col border-border/70 bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-lg"
              >
                <CardHeader className="space-y-3 pb-4">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="secondary" className="font-mono text-[10.5px]">
                      {item.period} &middot; {item.discipline}
                    </Badge>
                  </div>
                  <div>
                    <p className="font-mono text-3xl font-bold text-primary">
                      {item.metric}
                    </p>
                    <p className="text-xs font-medium text-gold">
                      {item.metricLabel}
                    </p>
                  </div>
                  <div>
                    <CardTitle className="font-headline text-xl font-bold">
                      {item.company}
                    </CardTitle>
                    <p className="text-xs text-muted-foreground">
                      {item.role} &middot; {item.market}
                    </p>
                  </div>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col gap-4 pt-0">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.summary}
                  </p>
                  <ul className="space-y-1.5">
                    {item.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-xs leading-relaxed text-foreground/85"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                    {item.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded border border-border/60 bg-muted/50 px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
