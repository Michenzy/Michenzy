import { Briefcase, CheckCircle2, GraduationCap } from 'lucide-react';
import { careerTimeline, education } from '@/lib/portfolio-data';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function ExperienceTimelineSection() {
  return (
    <section
      id="timeline"
      className="w-full overflow-x-clip border-b border-border/60 bg-card/25 py-20 md:py-24"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-10 space-y-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
                <Briefcase className="h-3 w-3" />
                2022 – 2026 Career Timeline
              </span>
              <h2 className="font-headline text-3xl font-extrabold tracking-tight sm:text-4xl">
                Roles &amp; Impact History
              </h2>
            </div>

            <div className="relative space-y-5 border-l border-border/80 pl-6 sm:pl-8">
              {careerTimeline.map((item) => (
                <div
                  key={`${item.company}-${item.period}`}
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-background bg-primary sm:-left-[39px]"
                  />
                  <Card className="border-border/70 bg-card transition-colors hover:border-primary/45">
                    <CardHeader className="space-y-2 pb-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-primary">
                          {item.period} &middot; {item.type}
                        </span>
                        <Badge
                          variant="outline"
                          className="border-gold/35 bg-gold/10 font-mono text-[10.5px] text-gold"
                        >
                          {item.highlightBadge}
                        </Badge>
                      </div>
                      <CardTitle className="font-headline text-xl font-bold text-foreground">
                        {item.role}{' '}
                        <span className="font-semibold text-muted-foreground">
                          at {item.company}
                        </span>
                      </CardTitle>
                      <p className="font-mono text-[11px] text-muted-foreground">
                        {item.location}
                      </p>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <ul className="space-y-1.5">
                        {item.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground"
                          >
                            <CheckCircle2 className="mt-1 h-3.5 w-3.5 shrink-0 text-primary" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="sticky top-24 space-y-5">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-gold/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                  <GraduationCap className="h-3.5 w-3.5" />
                  Education
                </span>
                <h3 className="font-headline text-2xl font-bold text-foreground">
                  Academic Foundation
                </h3>
              </div>

              {education.map((edu) => (
                <Card
                  key={edu.degree}
                  className="border-border/70 border-l-2 border-l-primary bg-card"
                >
                  <CardContent className="space-y-2 p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-headline text-lg font-bold text-foreground">
                        {edu.degree}
                      </span>
                      <Badge
                        variant="secondary"
                        className="font-mono text-[10.5px]"
                      >
                        {edu.status}
                      </Badge>
                    </div>
                    <p className="text-sm font-medium text-primary">
                      {edu.school}
                    </p>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {edu.note}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
