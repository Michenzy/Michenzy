import { BadgePercent, TrendingUp, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const results = [
  {
    icon: TrendingUp,
    metric: '105%',
    label: 'Organic Audience Growth',
    description:
      'Compounded organic reach across campaigns by restructuring formats around verified engagement telemetry.',
  },
  {
    icon: Users,
    metric: '40%',
    label: 'Qualified Lead Lift',
    description:
      'Increased qualified fintech leads in 6 months via integrated social funnels and sharper audience segmentation.',
  },
  {
    icon: BadgePercent,
    metric: '20%',
    label: 'Marketing ROI Improvement',
    description:
      'Improved overall ROI on a $25K annual team budget through disciplined allocation and monthly channel audits.',
  },
];

export default function ResultsHighlightsSection() {
  return (
    <section
      id="results-highlights"
      className="w-full bg-card/25 py-20 md:py-24"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl space-y-3 text-center">
          <span className="inline-flex items-center rounded-full border border-gold/35 bg-gold/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
            Career Benchmarks
          </span>
          <h2 className="font-headline text-3xl font-extrabold tracking-tight sm:text-4xl">
            Predictable, Measurable Growth
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {results.map((result) => {
            const Icon = result.icon;
            return (
              <Card
                key={result.metric}
                className="overflow-hidden border-border/70 bg-card text-center transition-all hover:border-primary/45 hover:shadow-lg"
              >
                <div className="h-1 w-full bg-gradient-to-r from-primary to-gold" />
                <CardContent className="flex flex-col items-center space-y-3 p-8">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/25 bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="font-mono text-5xl font-bold tabular-nums text-primary">
                    {result.metric}
                  </p>
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
                    {result.label}
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {result.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
