import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  FileDown,
  TrendingUp,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const telemetry = [
  { value: '-33.3%', label: 'Paid CPL Cut', accent: 'text-primary' },
  { value: '4,400+', label: 'Qualified Signups', accent: 'text-gold' },
  { value: '4,000+', label: 'SEO Pages (Webflow)', accent: 'text-primary' },
  { value: '+20%', label: 'Marketing ROI Lift', accent: 'text-gold' },
];

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden border-b border-border/60 pb-16 pt-12 md:pb-24 md:pt-20 lg:pb-28 lg:pt-20"
    >
      <div className="bg-tech-glow pointer-events-none absolute inset-0" />
      <div className="tech-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,black,transparent)]" />

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-primary/30 bg-card/85 px-3.5 py-1.5 font-mono text-[11px] font-medium text-primary shadow-sm backdrop-blur">
              <span className="h-2 w-2 animate-pulse-subtle rounded-full bg-primary" />
              <span>AVAILABLE FOR GROWTH, SEO &amp; MARKETING LEADERSHIP</span>
            </div>

            <div className="space-y-3">
              <h1 className="font-headline text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-[3.75rem]">
                Scaling{' '}
                <span className="bg-gradient-to-r from-primary via-emerald-400 to-gold bg-clip-text text-transparent">
                  SEO, Paid Media
                </span>{' '}
                &amp; Marketing Ops for High-Growth Brands.
              </h1>
            </div>

            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              I&apos;m <strong className="font-semibold text-foreground">Micheal Joseph</strong>,
              an accounting-trained marketing operator. I build scalable Webflow
              SEO systems, cut paid acquisition cost, and tie every channel back
              to real signups, leads, and revenue.
            </p>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                asChild
                size="lg"
                className="rounded-full px-7 font-semibold shadow-lg shadow-primary/20"
              >
                <Link href="/results">
                  View Verified Results
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-border/80 bg-card/75 px-6 font-medium backdrop-blur"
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

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border/60 pt-6 font-mono text-xs text-muted-foreground">
              <span>Webflow CMS</span>
              <span className="text-primary/60">&bull;</span>
              <span>Meta &amp; Google Ads</span>
              <span className="text-primary/60">&bull;</span>
              <span>Apps Script + GitHub</span>
              <span className="text-primary/60">&bull;</span>
              <span>MSc Marketing (In view)</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="mx-auto max-w-[440px] space-y-4">
              <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-card/90 p-3 shadow-2xl backdrop-blur">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-primary/20 blur-3xl"
                />
                <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-muted">
                  <Image
                    src="/assets/me/micheal-joseph-headshot.jpg"
                    alt="Micheal Joseph, Growth, SEO and Paid Acquisition Operator"
                    width={450}
                    height={450}
                    priority
                    sizes="(max-width: 640px) 92vw, 420px"
                    className="aspect-[5/4] w-full object-cover object-top"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#070a10]/90 via-[#070a10]/45 to-transparent px-4 pb-3 pt-7">
                    <div>
                      <p className="font-headline text-sm font-bold text-white">
                        Micheal Joseph
                      </p>
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-300">
                        Lagos, NG &middot; Remote / Global
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-300 backdrop-blur">
                      <TrendingUp className="h-3 w-3" />
                      2026 Ready
                    </span>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  {telemetry.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-border/70 bg-background/70 px-3.5 py-3"
                    >
                      <p
                        className={`font-mono text-xl font-bold tabular-nums sm:text-2xl ${item.accent}`}
                      >
                        {item.value}
                      </p>
                      <p className="mt-0.5 text-[11px] font-medium text-muted-foreground">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
