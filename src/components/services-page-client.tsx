'use client';

import { Suspense, useState } from 'react';
import Link from 'next/link';
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  Compass,
  Mail,
  XCircle,
} from 'lucide-react';
import type { ContactFormValues } from '@/lib/contact-schema';
import {
  customAdvisoryOffer,
  engagementSteps,
  entryAuditOffer,
  fitCriteria,
  servicePackages,
  servicesFaqs,
} from '@/lib/services-data';
import ServiceInquiryForm from '@/components/service-inquiry-form';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';

export default function ServicesPageClient() {
  const [selectedFocus, setSelectedFocus] = useState<
    ContactFormValues['focus']
  >(entryAuditOffer.focusKey);

  const selectAndScroll = (focus: ContactFormValues['focus']) => {
    setSelectedFocus(focus);
    const target = document.getElementById('inquire');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <section className="relative overflow-hidden border-b border-border/60 pb-16 pt-14 md:pb-20 md:pt-20">
        <div className="bg-tech-glow pointer-events-none absolute inset-0" />
        <div className="tech-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_20%,black,transparent)]" />

        <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
              Digital Marketing Services
            </span>
            <h1 className="font-headline text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Clear Marketing Execution,{' '}
              <span className="text-primary">Tied to Revenue</span>
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              I work directly with founders and growth teams to run paid
              acquisition, build compounding SEO systems, and manage full-funnel
              digital marketing without agency bloat or vanity reporting.
            </p>
            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                size="lg"
                className="rounded-full px-7 font-semibold shadow-lg shadow-primary/20"
                onClick={() => selectAndScroll(entryAuditOffer.focusKey)}
              >
                Start with the {entryAuditOffer.price} Audit
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full bg-card/80 px-6 backdrop-blur"
              >
                <a href="#packages">
                  Compare Packages
                  <ArrowDown className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full border-b border-border/60 bg-card/25 py-14 md:py-18">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-primary/35 bg-gradient-to-br from-card via-card to-primary/10 shadow-xl">
            <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:items-center">
              <div className="space-y-4 lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
                  <Compass className="h-3.5 w-3.5" />
                  {entryAuditOffer.eyebrow}
                </span>
                <h2 className="font-headline text-3xl font-extrabold tracking-tight sm:text-4xl">
                  {entryAuditOffer.title}
                </h2>
                <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {entryAuditOffer.summary}
                </p>
                <ul className="space-y-2 pt-1">
                  {entryAuditOffer.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-foreground/90"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-between gap-5 rounded-2xl border border-border/70 bg-background/80 p-6 lg:col-span-5">
                <div className="space-y-2">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                    {entryAuditOffer.billing} &middot;{' '}
                    {entryAuditOffer.turnaround}
                  </p>
                  <p className="font-mono text-4xl font-bold tabular-nums text-primary sm:text-5xl">
                    {entryAuditOffer.price}
                  </p>
                  <p className="text-sm font-medium text-foreground/90">
                    {entryAuditOffer.creditNote}
                  </p>
                </div>
                <Button
                  size="lg"
                  className="w-full rounded-full font-semibold"
                  onClick={() => selectAndScroll(entryAuditOffer.focusKey)}
                >
                  Request the Growth Audit
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <p className="text-center font-mono text-[11px] text-muted-foreground">
                  Zero long-term lock-in &middot; Actionable PDF + 45-min call
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="packages"
        className="w-full scroll-mt-20 border-b border-border/60 py-16 md:py-24"
      >
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
              Monthly Retainers
            </span>
            <h2 className="font-headline text-3xl font-extrabold tracking-tight sm:text-4xl">
              Packages Built Around Outcomes
            </h2>
            <p className="text-sm text-muted-foreground sm:text-base">
              Transparent starting rates in NGN so you know the investment range
              upfront. Final scope is tailored after we review your goals,
              channels, and current bottlenecks.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {servicePackages.map((pkg) => (
              <Card
                key={pkg.id}
                className={cn(
                  'relative flex flex-col border-border/75 bg-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl',
                  pkg.featured &&
                    'border-primary/60 bg-gradient-to-b from-card to-primary/5 shadow-lg shadow-primary/10'
                )}
              >
                {pkg.featured && (
                  <div className="absolute -top-3 left-6">
                    <Badge className="bg-primary px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-primary-foreground">
                      Most Comprehensive
                    </Badge>
                  </div>
                )}
                <CardHeader className="space-y-3 pb-5">
                  <CardTitle className="font-headline text-2xl font-bold leading-snug">
                    {pkg.name}
                  </CardTitle>
                  <div className="border-y border-border/60 py-3">
                    <p className="font-mono text-2xl font-bold tabular-nums text-primary sm:text-3xl">
                      {pkg.price}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                      {pkg.billingNote}
                    </p>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {pkg.summary}
                  </p>
                </CardHeader>
                <CardContent className="flex-1 space-y-4 pt-0">
                  <div className="rounded-xl border border-border/60 bg-background/60 p-3.5">
                    <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-gold">
                      Best For
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-foreground/85">
                      {pkg.bestFor}
                    </p>
                  </div>
                  <ul className="space-y-2.5">
                    {pkg.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-snug text-foreground/85"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="pt-4">
                  <Button
                    size="lg"
                    variant={pkg.featured ? 'default' : 'outline'}
                    className="w-full rounded-full font-semibold"
                    onClick={() => selectAndScroll(pkg.focusKey)}
                  >
                    Inquire About This Package
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-border/75 bg-card">
            <div className="border-b border-border/60 bg-muted/40 px-6 py-4">
              <h3 className="font-headline text-lg font-bold text-foreground">
                At-a-Glance Package Comparison
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border/70 bg-muted/25">
                    <th className="px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-foreground">
                      Engagement
                    </th>
                    <th className="px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-foreground">
                      Starting Price
                    </th>
                    <th className="px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-foreground">
                      Best For
                    </th>
                    <th className="px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-foreground">
                      Core Channels
                    </th>
                    <th className="px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-foreground">
                      Cadence
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border/50">
                    <td className="px-6 py-4 font-semibold text-foreground">
                      Growth &amp; Funnel Audit
                    </td>
                    <td className="px-6 py-4 font-mono font-semibold text-gold">
                      ₦150,000 one-time
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">
                      Spotting waste before scaling spend
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">
                      Ads, Funnel, Tracking, SEO
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">
                      7 to 10 business days
                    </td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="px-6 py-4 font-semibold text-foreground">
                      Paid Acquisition
                    </td>
                    <td className="px-6 py-4 font-mono font-semibold text-primary">
                      ₦350,000+ / mo
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">
                      Predictable paid lead generation
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">
                      Meta Ads, Google Search &amp; PMax
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">
                      Rolling 30-day cycle
                    </td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="px-6 py-4 font-semibold text-foreground">
                      SEO &amp; Organic Growth
                    </td>
                    <td className="px-6 py-4 font-mono font-semibold text-primary">
                      ₦400,000+ / mo
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">
                      Compounding inbound search traffic
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">
                      Technical SEO, CMS, Content Ops
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">
                      3-month min recommended
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-semibold text-foreground">
                      Full-Funnel Management
                    </td>
                    <td className="px-6 py-4 font-mono font-semibold text-primary">
                      ₦750,000+ / mo
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">
                      One senior operator across channels
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">
                      Paid, SEO, Email, CRO, Analytics
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">
                      End-to-end monthly retainer
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-border/80 bg-card/80 p-6 sm:p-8">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="space-y-3 lg:col-span-8">
                <span className="inline-flex items-center rounded-full border border-gold/35 bg-gold/10 px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-gold">
                  {customAdvisoryOffer.eyebrow}
                </span>
                <h3 className="font-headline text-2xl font-bold">
                  {customAdvisoryOffer.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {customAdvisoryOffer.summary}
                </p>
                <div className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2">
                  {customAdvisoryOffer.highlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2 text-xs font-medium text-foreground/85 sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full rounded-full border-gold/50 bg-gold/10 font-semibold text-foreground hover:bg-gold/20 lg:w-auto lg:px-7"
                  onClick={() => selectAndScroll(customAdvisoryOffer.focusKey)}
                >
                  Request a Custom Proposal
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Link
                  href="/results"
                  className="font-mono text-xs text-muted-foreground underline underline-offset-4 transition-colors hover:text-primary"
                >
                  Browse my past case studies
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full border-b border-border/60 bg-card/25 py-16 md:py-20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="border-primary/30 bg-card">
              <CardHeader className="pb-3">
                <CardTitle className="font-headline text-xl font-bold text-primary">
                  A Strong Fit If...
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {fitCriteria.goodFit.map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/85"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{point}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
            <Card className="border-border/75 bg-card">
              <CardHeader className="pb-3">
                <CardTitle className="font-headline text-xl font-bold text-foreground">
                  Probably Not a Fit If...
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {fitCriteria.notFit.map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                  >
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/80" />
                    <span>{point}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="mt-14">
            <div className="max-w-xl space-y-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                How We Work
              </p>
              <h2 className="font-headline text-3xl font-extrabold tracking-tight">
                Simple 3-Step Cadence
              </h2>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {engagementSteps.map((step) => (
                <div
                  key={step.step}
                  className="rounded-2xl border border-border/70 bg-card p-6"
                >
                  <p className="font-mono text-2xl font-bold text-primary">
                    {step.step}
                  </p>
                  <h3 className="mt-2 font-headline text-xl font-bold">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="inquire"
        className="w-full scroll-mt-20 border-b border-border/60 py-16 md:py-24"
      >
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-5">
              <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
                Start a Conversation
              </span>
              <h2 className="font-headline text-3xl font-extrabold tracking-tight sm:text-4xl">
                Ready to Build Predictable Inbound Growth?
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Pick the package or audit that matches where your business is
                right now. I will review your details personally and follow up
                within 1 business day.
              </p>
              <div className="rounded-2xl border border-border/70 bg-card/80 p-5 space-y-2">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Prefer direct email?
                </p>
                <a
                  href="mailto:hello@michealj.com"
                  className="inline-flex items-center gap-2 font-headline text-lg font-bold text-foreground transition-colors hover:text-primary"
                >
                  <Mail className="h-4 w-4 text-primary" />
                  hello@michealj.com
                </a>
              </div>
            </div>
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="h-[460px] rounded-2xl border border-border/70 bg-card/60" />
                }
              >
                <ServiceInquiryForm
                  selectedFocus={selectedFocus}
                  sourcePage="/services"
                  title="Request an Audit or Proposal"
                  subtitle="Share your website, focus area, and budget tier so my reply is immediately useful."
                  ctaLabel="Send Service Inquiry"
                />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-16 md:py-20">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-2 text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Common Questions
            </p>
            <h2 className="font-headline text-3xl font-extrabold tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="mt-10 space-y-4">
            {servicesFaqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-border/70 bg-card p-6"
              >
                <h3 className="font-headline text-lg font-bold text-foreground">
                  {faq.question}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
