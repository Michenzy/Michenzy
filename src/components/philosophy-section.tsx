import { BarChart3, PiggyBank, Route } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const philosophyPoints = [
  {
    number: '01',
    icon: PiggyBank,
    title: 'Your Budget is an Investment Portfolio.',
    description:
      'Every dollar goes to core high-intent capture, controlled creative tests, or compounding evergreen assets. Budgets stay flexible and move toward measurable return.',
  },
  {
    number: '02',
    icon: BarChart3,
    title: 'Systems Beat Heroics.',
    description:
      'Pairing Webflow CMS taxonomy, Search Console sprint loops, and Apps Script + GitHub automation lets lean teams out-ship competitors ten times their size.',
  },
  {
    number: '03',
    icon: Route,
    title: 'Data Bridges Executive & Creative Teams.',
    description:
      'I translate revenue objectives into concrete channel targets, working smoothly with founders, finance, product, and creative teams.',
  },
];

export default function PhilosophySection() {
  return (
    <section
      id="philosophy"
      className="w-full border-b border-border/60 bg-background py-20 md:py-24"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3">
          <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
            Operating Principles
          </span>
          <h2 className="font-headline text-3xl font-extrabold tracking-tight sm:text-4xl">
            Marketing Is a Profit Center
          </h2>
          <p className="text-base text-muted-foreground">
            Three principles that guide every CMS build, ad account audit, and
            team roadmap I own.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {philosophyPoints.map((point) => {
            const Icon = point.icon;
            return (
              <Card
                key={point.title}
                className="flex flex-col border-border/70 bg-card transition-all hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-lg"
              >
                <CardHeader className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-2xl font-bold text-primary/30">
                      {point.number}
                    </span>
                  </div>
                  <CardTitle className="font-headline text-xl font-bold leading-snug">
                    {point.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {point.description}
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
