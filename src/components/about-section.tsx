import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calculator, Code2, FileDown, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';

const credentials = [
  { icon: Calculator, label: 'BSc Accounting (2022)' },
  { icon: GraduationCap, label: 'MSc Marketing (In view)' },
  { icon: Code2, label: 'Webflow · Apps Script · GitHub' },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative w-full overflow-hidden border-b border-border/60 py-16 md:py-24"
    >
      <div className="bg-tech-glow pointer-events-none absolute inset-0" />
      <div className="tech-grid pointer-events-none absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,black,transparent)]" />

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="flex justify-center lg:col-span-4 lg:justify-start">
            <div className="relative w-full max-w-[360px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-br from-primary/25 via-gold/15 to-transparent blur-2xl"
              />
              <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-card p-2.5 shadow-2xl">
                <div className="overflow-hidden rounded-2xl bg-muted">
                  <Image
                    src="/assets/me/micheal-joseph-portrait.jpg"
                    alt="Micheal Joseph Portrait"
                    width={450}
                    height={600}
                    priority
                    sizes="(max-width: 1024px) 90vw, 360px"
                    className="aspect-[3/4] w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-8">
            <div className="space-y-3">
              <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
                Operator Story
              </span>
              <h1 className="font-headline text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                My Marketing Career Began on a{' '}
                <span className="bg-gradient-to-r from-primary to-gold bg-clip-text text-transparent">
                  Balance Sheet.
                </span>
              </h1>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {credentials.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/90 px-3.5 py-1.5 font-mono text-[11px] font-medium text-foreground/90"
                  >
                    <Icon className="h-3.5 w-3.5 text-primary" />
                    {item.label}
                  </div>
                );
              })}
            </div>

            <div className="space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p className="font-medium text-foreground">
                Most marketing leaders do not start with ledgers, P&amp;L
                statements, and capital allocation. I did, and it shapes how I
                prioritize every budget and campaign.
              </p>
              <p>
                Trained with a <strong className="text-foreground">BSc in Accounting</strong> and
                currently pursuing an <strong className="text-foreground">MSc in Marketing</strong>{' '}
                at Lagos State University, I treat every ad dollar, CMS page, and
                team sprint as an investment that must earn measurable return.
              </p>
              <p>
                Today, I operate at the intersection of{' '}
                <strong className="text-foreground">content scale, paid acquisition, and lightweight automation</strong>.
                At Glep (USA), I managed 4,000+ SEO pages on Webflow CMS alongside
                US Meta Ads testing ($40K+ spend tier). At Lenco, I cut paid CPL
                by 33.3% across Pan-African fintech campaigns while delivering
                4,400+ qualified signups and 2,000+ content assets. Earlier, I
                earned Page-1 commercial SEO rankings and sub-$15 PMax
                conversions for Osten Laboratory, and led a 5-person team at
                ShipPack Logistics that lifted marketing ROI by 20%.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button asChild size="lg" className="rounded-full font-semibold">
                <Link href="/results">
                  Explore Verified Dossiers
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full bg-card/80"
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
          </div>
        </div>
      </div>
    </section>
  );
}
