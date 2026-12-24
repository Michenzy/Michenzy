'use client';

import { useState } from 'react';
import { Award, ExternalLink, Eye, GraduationCap } from 'lucide-react';
import { education } from '@/lib/portfolio-data';
import {
  certificates,
  cn,
  type CertificateCategory,
  type CertificateItem,
} from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

type FilterCategory = 'All' | CertificateCategory;

const categories: FilterCategory[] = [
  'All',
  'Marketing & Ads',
  'Strategy & Product',
  'Tech & AI',
  'Leadership & Business',
];

export default function CertificatesSection() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('All');
  const [previewCert, setPreviewCert] = useState<CertificateItem | null>(null);

  const filteredCertificates =
    activeCategory === 'All'
      ? certificates
      : certificates.filter((cert) => cert.category === activeCategory);

  return (
    <section
      id="certificates"
      className="relative w-full overflow-hidden py-14 md:py-20"
    >
      <div className="bg-tech-glow pointer-events-none absolute inset-x-0 top-0 h-[440px] opacity-80" />
      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl space-y-3 text-center">
          <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
            Credentials &amp; Education
          </span>
          <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl">
            Qualifications &amp; Certifications
          </h1>
          <p className="text-base text-muted-foreground sm:text-lg">
            Academic foundation plus verified credentials in digital marketing,
            paid media, strategy, product management, and applied AI.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2">
          {education.map((edu) => (
            <Card
              key={edu.degree}
              className="border-border/70 border-l-2 border-l-primary bg-card/90 backdrop-blur"
            >
              <CardContent className="flex items-start gap-3.5 p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 text-gold">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-headline text-base font-bold text-foreground">
                      {edu.degree}
                    </p>
                    <Badge variant="secondary" className="font-mono text-[10px]">
                      {edu.status}
                    </Badge>
                  </div>
                  <p className="text-xs font-medium text-primary">
                    {edu.school}
                  </p>
                  <p className="text-xs text-muted-foreground">{edu.note}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div
          role="tablist"
          aria-label="Filter certifications by category"
          className="mt-12 flex flex-wrap items-center justify-center gap-2"
        >
          {categories.map((category) => {
            const count =
              category === 'All'
                ? certificates.length
                : certificates.filter((c) => c.category === category).length;
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  'inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                  active
                    ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                    : 'border-border/70 bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground'
                )}
              >
                <span>{category}</span>
                <span
                  className={cn(
                    'rounded-full px-1.5 py-0.5 font-mono text-[10px]',
                    active
                      ? 'bg-black/20 text-primary-foreground'
                      : 'bg-muted text-muted-foreground'
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCertificates.map((cert) => (
            <Card
              key={cert.title}
              className="group flex flex-col border-border/70 bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-lg"
            >
              <CardHeader className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Award className="h-5 w-5" />
                  </div>
                  <Badge variant="secondary" className="font-mono text-[10.5px]">
                    {cert.category}
                  </Badge>
                </div>
                <CardTitle className="font-headline text-lg font-bold leading-snug">
                  {cert.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-xs text-muted-foreground">
                  Issued by{' '}
                  <span className="font-medium text-foreground/90">
                    {cert.issuer}
                  </span>
                </p>
              </CardContent>
              <CardFooter className="mt-auto flex flex-wrap items-center gap-2 border-t border-border/50 pt-4">
                <Button
                  type="button"
                  size="sm"
                  className="flex-1 rounded-full font-medium"
                  onClick={() => setPreviewCert(cert)}
                >
                  <Eye className="h-3.5 w-3.5" />
                  Preview Certificate
                </Button>
                <Button
                  asChild
                  size="sm"
                  variant="outline"
                  className="rounded-full"
                >
                  <a
                    href={cert.viewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${cert.title} in Google Drive`}
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span className="sr-only sm:not-sr-only">Drive</span>
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>

      <Dialog
        open={previewCert !== null}
        onOpenChange={(open) => !open && setPreviewCert(null)}
      >
        <DialogContent className="max-w-4xl gap-0 overflow-hidden p-0">
          {previewCert && (
            <>
              <DialogHeader className="border-b border-border/70 px-6 py-4 pr-12">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <DialogTitle className="font-headline text-xl">
                      {previewCert.title}
                    </DialogTitle>
                    <DialogDescription className="mt-0.5 text-xs">
                      {previewCert.issuer} &middot; {previewCert.category}
                    </DialogDescription>
                  </div>
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="rounded-full"
                  >
                    <a
                      href={previewCert.viewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open in Drive
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </Button>
                </div>
              </DialogHeader>
              <div className="aspect-[16/10] w-full bg-muted">
                <iframe
                  src={previewCert.embedUrl}
                  title={previewCert.title}
                  className="h-full w-full border-0"
                  sandbox="allow-scripts allow-same-origin allow-popups"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
