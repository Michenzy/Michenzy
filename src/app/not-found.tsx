import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <section className="relative flex flex-1 items-center justify-center overflow-hidden py-24 md:py-32">
      <div className="bg-tech-glow pointer-events-none absolute inset-0" />
      <div className="tech-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black,transparent)]" />
      <div className="container relative mx-auto max-w-2xl px-4 text-center md:px-6">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 text-primary">
          <Compass className="h-7 w-7" />
        </div>
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-primary">
          ERROR_404
        </p>
        <h1 className="mt-3 font-headline text-4xl font-bold tracking-tight sm:text-5xl">
          This page could not be found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-muted-foreground">
          The page you are looking for may have moved or no longer exists. Head
          back home or explore verified campaign results and blog teardowns.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild size="lg" className="rounded-full">
            <Link href="/">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-full">
            <Link href="/results">View Results</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
