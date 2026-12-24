import Link from 'next/link';
import { ArrowRight, FileDown, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NextStepsSection() {
  return (
    <section id="next-steps" className="w-full py-16 md:py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-primary/25 bg-gradient-to-br from-[#0d1421] via-[#0f1c1d] to-[#0b1019] px-6 py-14 text-center text-slate-100 shadow-2xl sm:px-12 md:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-emerald-500/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-amber-400/15 blur-3xl"
          />

          <div className="relative mx-auto max-w-2xl space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-300">
              <span className="h-1.5 w-1.5 animate-pulse-subtle rounded-full bg-emerald-400" />
              Ready to Build
            </span>
            <h2 className="font-headline text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Let&apos;s Ship Measurable Growth Together.
            </h2>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              Open to growth, content &amp; SEO systems, paid acquisition, and
              senior marketing leadership roles, along with selective ROI audits.
            </p>
            <div className="flex flex-col justify-center gap-3 pt-3 sm:flex-row sm:flex-wrap">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-emerald-400 px-7 font-semibold text-[#06110e] hover:bg-emerald-300"
              >
                <Link href="/contact">
                  Start a Conversation
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-white/20 bg-white/5 px-6 text-white hover:bg-white/15 hover:text-white"
              >
                <a
                  href="/assets/Micheal-Joseph-Resume.pdf"
                  download="Micheal-Joseph-Resume.pdf"
                >
                  <FileDown className="h-4 w-4 text-emerald-300" />
                  Download Resume PDF
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="ghost"
                className="rounded-full px-6 text-slate-200 hover:bg-white/10 hover:text-white"
              >
                <a href="mailto:hello@michealj.com">
                  <Mail className="h-4 w-4" />
                  hello@michealj.com
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
