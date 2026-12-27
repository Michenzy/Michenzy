import { Suspense } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import {
  AlertTriangle,
  ArrowUp,
  CheckCircle2,
  Clock,
  Quote,
  ShieldCheck,
  Star,
  XCircle,
} from 'lucide-react';
import { brandShowcase } from '@/lib/portfolio-data';
import {
  engagementSteps,
  entryAuditOffer,
  fitCriteria,
} from '@/lib/services-data';
import { SITE_NAME } from '@/lib/seo';
import ServiceInquiryForm from '@/components/service-inquiry-form';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'Growth & Funnel Audit (₦150,000)',
  description:
    'Find exactly where your ad spend, landing pages, SEO, and tracking are leaking paying customers. One-time ₦150,000 diagnostic delivered in 7 to 10 business days, credited in full toward Month 1.',
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: 'Growth & Funnel Audit (₦150,000)',
    description:
      'One-time ₦150,000 diagnostic covering Meta Ads, Google Ads, landing pages, tracking, and SEO quick wins.',
    siteName: SITE_NAME,
    type: 'website',
    images: [
      {
        url: '/lp/growth-audit/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Growth & Funnel Audit',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Growth & Funnel Audit (₦150,000)',
    description:
      'Find exactly where your marketing budget is leaking leads in 7 to 10 business days.',
    images: ['/lp/growth-audit/opengraph-image'],
  },
};

const painPoints = [
  {
    title: 'Ad spend goes out, tire-kickers come in',
    detail:
      'You put ₦300k to ₦2M+ into Meta or Google every month, get DMs or form fills, and still wonder why barely any turn into real paying customers.',
  },
  {
    title: 'Zero clarity on what actually drives revenue',
    detail:
      'Platform dashboards show clicks, reach, and cheap engagement, yet nobody can tell you which specific creative, audience, or keyword produced actual sales.',
  },
  {
    title: 'The same generic excuses when numbers drop',
    detail:
      'You hear "the algorithm is unstable" or "let us boost budget to exit learning" while broken offers, slow pages, and weak follow-up stay untouched.',
  },
  {
    title: 'Leaky WhatsApp and landing page handoffs',
    detail:
      'Warm prospects click your ad, hit a confusing page or wait hours for a reply, and quietly buy from a competitor who made the next step effortless.',
  },
  {
    title: 'Renting every customer forever',
    detail:
      'Because your site barely ranks for high-intent search queries, the moment you pause ad spend, inbound inquiries drop straight to zero.',
  },
];

const beforeAfter = {
  before: [
    'Boosting spend on campaigns with broken or unverified tracking',
    'Optimizing for clicks, likes, and low-intent messages instead of sales',
    'Testing random ad creatives without a clear offer or audience hypothesis',
    'Leaving obvious conversion leaks on landing pages and WhatsApp flows',
    'Guessing which channel deserves next month’s budget',
  ],
  after: [
    'Clean Pixel, CAPI, GA4, and UTM tracking tied to completed inquiries',
    'Every ad set and channel judged by cost per qualified result and ROI',
    'Structured creative and funnel tests built around real buyer objections',
    'Frictionless message-to-page alignment that lifts lead quality',
    'A prioritized 90-day roadmap ranked by fastest revenue impact',
  ],
};

const expandedDeliverables = [
  {
    number: '01',
    title: 'Paid Ads Waste & Creative Teardown',
    inspect:
      'I inspect your Meta and Google Ads structure, bidding objectives, audience overlap, frequency/fatigue, and creative angles line by line.',
    outcome:
      'You immediately see which campaigns are quietly burning budget and what to pause, restructure, or test first.',
  },
  {
    number: '02',
    title: 'Landing Page & Inquiry Funnel Audit',
    inspect:
      'I walk through your mobile and desktop buyer journey from ad click to landing page, form, checkout, or WhatsApp DM handoff.',
    outcome:
      'You get concrete headline, offer, layout, and CTA fixes that turn existing traffic into more qualified buyers without increasing spend.',
  },
  {
    number: '03',
    title: 'Tracking & Attribution Repair Plan',
    inspect:
      'I check Meta Pixel firing, Conversion API readiness, GA4 events, UTM naming, and CRM/lead handoff hygiene.',
    outcome:
      'Your ad platforms stop training on junk signals and start finding people who actually finish inquiries and buy.',
  },
  {
    number: '04',
    title: 'Commercial SEO & Search Quick-Win Scan',
    inspect:
      'I review crawl/indexing basics, page titles, high-intent commercial keywords, and quick internal-link or content gaps your competitors capture.',
    outcome:
      'You uncover compounding organic demand you can win without paying for every single click.',
  },
  {
    number: '05',
    title: '90-Day Prioritized Roadmap + Walkthrough Call',
    inspect:
      'Everything gets distilled into a plain-English PDF ranked by Impact vs. Effort, plus a recorded 45-minute live walkthrough where you can ask anything.',
    outcome:
      'You leave knowing exactly what to fix in Week 1, Month 1, and Quarter 1, with zero fluff or agency jargon.',
  },
];

const salesTestimonials = [
  {
    name: 'Ayodeji',
    company: 'SoleFitness Nigeria',
    quote:
      "The ROI on our ad spend has never been better. Micheal's analytical skills helped us cut waste and focus on channels that actually deliver results.",
  },
  {
    name: 'Abin',
    company: 'roPay Africa',
    quote:
      "Working with Micheal was a game-changer. He didn't just give us data; he gave us a clear, actionable strategy that aligned perfectly with our business goals.",
  },
  {
    name: 'Neriah',
    company: 'Success Drives Global Consult',
    quote:
      "We've worked with many marketers, but Micheal's dedication to data and clear communication sets him apart. Our user acquisition costs have dropped by 30% since he came on board.",
  },
];

const auditFaqs = [
  {
    question: 'My ad budget is still modest. Is the audit worth it right now?',
    answer:
      'Yes, that is actually the best time to do it. When budgets are tight, every misallocated campaign hurts twice as much. Fixing tracking, targeting, and landing-page friction once ensures your next ₦300k or ₦1M works dramatically harder.',
  },
  {
    question: 'Do I have to hand over my private passwords?',
    answer:
      'No. You simply invite my email as a read-only / analyst partner in Meta Business Manager, Google Ads, GA4, or Search Console. You stay in complete control and can remove access anytime after delivery.',
  },
  {
    question: 'Can my own in-house team implement the roadmap instead of hiring you?',
    answer:
      'Completely. The PDF roadmap and recorded 45-minute walkthrough are built to be practical enough for you, a designer, or your internal marketer to execute directly. There is zero obligation to buy a retainer.',
  },
  {
    question: 'How does the ₦150,000 credit toward Month 1 work?',
    answer:
      'If you decide you want me to handle implementation and move into any monthly retainer within 30 days of receiving the audit, I deduct the full ₦150,000 from your first month invoice. Effectively, the diagnostic pays for itself.',
  },
  {
    question: 'We sell mostly through Instagram and WhatsApp. Will this still help?',
    answer:
      'Yes. I audit the full buyer journey even without a complex website, including your Meta ad setup, creative angles, DM/WhatsApp response flow, offer framing, and conversion tracking so fewer warm leads slip through the cracks.',
  },
  {
    question: 'How does payment work and when do we start?',
    answer:
      'Submit the form above first. I review your business details, reply within 1 business day to confirm we are a strong fit, and send the invoice plus a short read-only access checklist. Once confirmed, delivery takes 7 to 10 business days.',
  },
];

export default function GrowthAuditLandingPage() {
  const trustBrands = brandShowcase.slice(0, 6);

  return (
    <>
      <section className="relative overflow-hidden border-b border-border/60 pb-14 pt-10 md:pb-20 md:pt-14">
        <div className="bg-tech-glow pointer-events-none absolute inset-0" />
        <div className="tech-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,black,transparent)]" />

        <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-6 lg:col-span-6 lg:pt-2">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
                <span>Fixed-Fee Diagnostic &middot; {entryAuditOffer.price}</span>
              </div>

              <h1 className="font-headline text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl lg:text-[2.95rem]">
                Spending Money on Ads and Content Without Knowing What Actually
                Brings{' '}
                <span className="text-primary">Paying Customers?</span>
              </h1>

              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                In 7 to 10 business days, I will tear down your ads, landing
                pages, tracking, and organic search footprint, show you every
                leak costing you sales, and hand you a plain-English 90-day fix
                plan you own for life.
              </p>

              <div className="grid grid-cols-1 gap-3 rounded-2xl border border-primary/30 bg-card/80 p-4 backdrop-blur sm:grid-cols-3">
                <div>
                  <p className="font-mono text-xl font-bold text-primary">
                    {entryAuditOffer.price}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    One-time fixed fee
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xl font-bold text-gold">100%</p>
                  <p className="text-xs text-muted-foreground">
                    Credited to Month 1
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xl font-bold text-foreground">
                    0 Lock-In
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Keep the full roadmap
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1 font-mono text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-primary" />
                  {entryAuditOffer.turnaround} turnaround
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-gold" />
                  Read-only access only
                </span>
              </div>
            </div>

            <div id="audit-form" className="scroll-mt-24 lg:col-span-6">
              <Suspense
                fallback={
                  <div className="h-[460px] rounded-2xl border border-border/70 bg-card/60" />
                }
              >
                <ServiceInquiryForm
                  selectedFocus={entryAuditOffer.focusKey}
                  showFocusSelector={false}
                  sourcePage="/lp/growth-audit"
                  title="Request My Growth & Funnel Audit"
                  subtitle="No payment collected on this page. I review your business first and reply within 1 business day."
                  ctaLabel="Claim My Audit Slot"
                  messagePlaceholder="Share what you sell, which platforms you currently run (Meta, Google, SEO, Instagram/WhatsApp), and what feels stuck right now..."
                />
              </Suspense>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full border-b border-border/60 bg-card/25 py-10">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            Brands &amp; Teams I Have Worked With
          </p>
          <div className="mt-6 grid grid-cols-2 items-center gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {trustBrands.map((brand) => (
              <div
                key={brand.name}
                className="flex h-16 items-center justify-center rounded-xl border border-border/60 bg-white px-4 py-2.5"
              >
                <Image
                  src={brand.logo}
                  alt={`${brand.name} logo`}
                  width={130}
                  height={40}
                  className="max-h-9 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full border-b border-border/60 py-16 md:py-20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              Sound Familiar?
            </p>
            <h2 className="font-headline text-3xl font-extrabold tracking-tight sm:text-4xl">
              Why Most Growing Brands Quietly Bleed Ad Budget
            </h2>
            <p className="text-sm text-muted-foreground sm:text-base">
              If even two of these hit close to home, pouring more money into
              ads right now will only amplify the leak.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {painPoints.map((pain) => (
              <Card key={pain.title} className="border-border/70 bg-card">
                <CardContent className="space-y-2 p-6">
                  <AlertTriangle className="h-5 w-5 text-gold" />
                  <h3 className="font-headline text-lg font-bold text-foreground">
                    {pain.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {pain.detail}
                  </p>
                </CardContent>
              </Card>
            ))}

            <Card className="border-primary/40 bg-gradient-to-br from-primary/15 via-card to-card">
              <CardContent className="flex h-full flex-col justify-between gap-4 p-6">
                <div className="space-y-2">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
                    The Real Cost of Waiting
                  </p>
                  <p className="font-headline text-xl font-bold text-foreground">
                    One wasted month of ad spend usually costs 3x to 10x more
                    than fixing the funnel once.
                  </p>
                  <p className="text-sm text-muted-foreground">
                    A single ₦150,000 diagnostic exposes wasted spend before next
                    month&apos;s budget leaves your account.
                  </p>
                </div>
                <Button asChild size="sm" className="w-fit rounded-full font-semibold">
                  <a href="#audit-form">Fix My Leaks First</a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="w-full border-b border-border/60 bg-card/25 py-16 md:py-20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              The Shift
            </p>
            <h2 className="font-headline text-3xl font-extrabold tracking-tight sm:text-4xl">
              From Guessing Blindly to Knowing Every Number
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <Card className="border-border/75 bg-card">
              <CardHeader className="pb-3">
                <CardTitle className="font-headline text-xl font-bold text-muted-foreground">
                  Before: Running Campaigns Blind
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {beforeAfter.before.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                  >
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/80" />
                    <span>{item}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-primary/40 bg-card shadow-lg shadow-primary/5">
              <CardHeader className="pb-3">
                <CardTitle className="font-headline text-xl font-bold text-primary">
                  After: Operating With a Clear Funnel Map
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {beforeAfter.after.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/90"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="mt-8 flex flex-col items-start gap-5 rounded-2xl border border-border/70 bg-background/80 p-6 sm:flex-row sm:items-center">
            <Image
              src="/assets/me/micheal-joseph-headshot.jpg"
              alt="Micheal Joseph"
              width={72}
              height={72}
              className="h-16 w-16 shrink-0 rounded-2xl border border-primary/30 object-cover object-top"
            />
            <div className="space-y-1">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
                Why Work Directly With Me
              </p>
              <p className="text-sm leading-relaxed text-foreground/90 sm:text-base">
                No junior account manager learning on your budget. I have spent
                years leading paid acquisition, SEO systems, conversion funnels,
                and full-funnel marketing teams across Nigerian, Pan-African,
                and US markets, so I review your accounts like a commercial
                operator: where budget leaks, why leads stall, and which lever
                moves revenue fastest.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full border-b border-border/60 py-16 md:py-20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Full Value Breakdown
            </p>
            <h2 className="font-headline text-3xl font-extrabold tracking-tight sm:text-4xl">
              Exactly What You Receive for {entryAuditOffer.price}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {expandedDeliverables.map((item) => (
              <Card
                key={item.number}
                className="flex flex-col border-border/75 bg-card"
              >
                <CardContent className="flex flex-1 flex-col gap-3 p-6">
                  <span className="font-mono text-2xl font-bold text-primary">
                    {item.number}
                  </span>
                  <h3 className="font-headline text-xl font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.inspect}
                  </p>
                  <p className="mt-auto border-t border-border/60 pt-3 text-sm font-medium text-foreground/90">
                    {item.outcome}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-10 rounded-3xl border border-gold/40 bg-gradient-to-br from-card via-card to-gold/10 p-7 sm:p-10">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="space-y-3 lg:col-span-8">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/45 bg-gold/15 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Zero Risk Guarantee
                </span>
                <h3 className="font-headline text-2xl font-extrabold sm:text-3xl">
                  Zero Retainer Lock-In. 100% Credited Toward Month 1.
                </h3>
                <p className="text-sm leading-relaxed text-foreground/85 sm:text-base">
                  Two simple promises: first, you keep the full PDF roadmap and
                  recorded walkthrough call even if you hand it straight to your
                  own team. Second, if we move into any monthly retainer within
                  30 days, every single naira of your ₦150,000 fee is deducted
                  from Month 1.
                </p>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <Button
                  asChild
                  size="lg"
                  className="w-full rounded-full px-7 font-semibold shadow-lg shadow-primary/20 lg:w-auto"
                >
                  <a href="#audit-form">Request My Audit Now</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full border-b border-border/60 bg-card/25 py-16 md:py-20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              Client Proof
            </p>
            <h2 className="font-headline text-3xl font-extrabold tracking-tight">
              What Business Leaders Say
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {salesTestimonials.map((item) => (
              <Card
                key={item.name}
                className="flex flex-col border-border/70 bg-card"
              >
                <CardContent className="flex flex-1 flex-col gap-4 p-6">
                  <div className="flex items-center justify-between">
                    <div
                      className="flex items-center gap-0.5"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }, (_, idx) => (
                        <Star
                          key={idx}
                          className="h-4 w-4 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                    <Quote className="h-4 w-4 text-primary/40" />
                  </div>
                  <blockquote className="flex-1 text-sm leading-relaxed text-foreground/90">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                  <div className="border-t border-border/50 pt-3">
                    <p className="text-sm font-semibold text-foreground">
                      {item.name}
                    </p>
                    <p className="font-mono text-[11px] text-muted-foreground">
                      {item.company}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
            {engagementSteps.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-border/70 bg-background/80 p-6"
              >
                <p className="font-mono text-2xl font-bold text-primary">
                  {step.step}
                </p>
                <h3 className="mt-2 font-headline text-lg font-bold">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-primary/25 bg-primary/5 p-6 sm:p-8">
            <h3 className="font-headline text-xl font-bold">
              This Audit Is Built For You If:
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {fitCriteria.goodFit.map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-foreground/90"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-16 md:py-20">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-headline text-3xl font-extrabold tracking-tight">
            Honest Answers Before You Commit
          </h2>
          <div className="mt-8 space-y-4">
            {auditFaqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-border/70 bg-card p-6"
              >
                <h3 className="font-headline text-base font-bold text-foreground sm:text-lg">
                  {faq.question}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-3xl border border-primary/35 bg-gradient-to-br from-card to-primary/15 p-8 text-center sm:p-10">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              Limited Monthly Audit Slots
            </p>
            <h2 className="mt-2 font-headline text-2xl font-extrabold tracking-tight sm:text-4xl">
              Stop Paying to Guess. Get Your 90-Day Blueprint.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              I review every account personally, so I keep audit capacity tight
              each month. Submit your details and I will reply within 1 business
              day.
            </p>
            <div className="mt-6">
              <Button
                asChild
                size="lg"
                className="rounded-full px-8 font-semibold shadow-lg shadow-primary/20"
              >
                <a href="#audit-form">
                  <ArrowUp className="h-4 w-4" />
                  Claim My {entryAuditOffer.price} Audit Slot
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
