import { Code2, LineChart, Megaphone, Workflow } from 'lucide-react';
import { operatorToolClusters } from '@/lib/portfolio-data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const clusterIcons = [Code2, LineChart, Megaphone, Workflow];

export default function ToolsSection() {
  return (
    <section id="tools" className="w-full py-20 md:py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
              2026 Operator Stack
            </span>
            <h2 className="font-headline text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Tools I Ship &amp; Scale With
            </h2>
            <p className="text-base text-muted-foreground sm:text-lg">
              Updated to reflect my daily production stack across CMS ops,
              search analytics, paid acquisition, and lightweight automation.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {operatorToolClusters.map((cluster, idx) => {
            const Icon = clusterIcons[idx] ?? Code2;
            return (
              <Card
                key={cluster.title}
                className="flex flex-col border-border/70 bg-card transition-all duration-300 hover:border-primary/45 hover:shadow-lg"
              >
                <CardHeader className="space-y-3 pb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <CardTitle className="font-headline text-lg font-bold">
                      {cluster.title}
                    </CardTitle>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {cluster.subtitle}
                    </p>
                  </div>
                </CardHeader>
                <CardContent className="mt-auto space-y-2 pt-0">
                  {cluster.tools.map((tool) => (
                    <div
                      key={tool.name}
                      className="flex items-center justify-between gap-2 rounded-lg border border-border/60 bg-background/70 px-3 py-2"
                    >
                      <span className="text-xs font-semibold text-foreground">
                        {tool.name}
                      </span>
                      <span className="font-mono text-[10px] text-primary">
                        {tool.tag}
                      </span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
