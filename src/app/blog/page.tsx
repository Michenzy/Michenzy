import type { Metadata } from 'next';
import Link from 'next/link';
import { Rss } from 'lucide-react';
import { getAllPosts } from '@/lib/blog';
import { buildBlogIndexJsonLd, buildPageMetadata, safeJsonLd } from '@/lib/seo';
import BlogListClient from '@/components/blog-list-client';
import NextStepsSection from '@/components/next-steps-section';

export const metadata: Metadata = buildPageMetadata({
  title: 'Blog & Growth Playbooks',
  description:
    'Actionable playbooks and teardowns from Micheal Joseph on scaling Webflow SEO engines, cutting Meta Ads CPL, Google Search & PMax allocation, and marketing ROI.',
  pathname: '/blog',
  keywords: [
    'SEO Playbooks',
    'Webflow CMS SEO',
    'Meta Ads CPL Optimization',
    'Google Search vs PMax',
    'Marketing ROI Framework',
    'Micheal Joseph Blog',
  ],
});

export default function BlogPage() {
  const posts = getAllPosts();
  const blogJsonLd = buildBlogIndexJsonLd(posts);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(blogJsonLd) }}
      />
      <section className="relative overflow-hidden border-b border-border/60 pb-14 pt-14 md:pb-16 md:pt-20">
        <div className="bg-tech-glow pointer-events-none absolute inset-0" />
        <div className="tech-grid pointer-events-none absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_20%,black,transparent)]" />
        <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
                Blog &amp; Teardowns
              </span>
              <Link
                href="/rss.xml"
                className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-card/80 px-3 py-1 font-mono text-[11px] font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
              >
                <Rss className="h-3 w-3 text-gold" />
                RSS Feed
              </Link>
            </div>
            <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Practical Playbooks on{' '}
              <span className="text-primary">SEO, Paid Media &amp; ROI</span>
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Field notes straight from building 4,000+ SEO pages on Webflow,
              cutting Pan-African fintech CPL by 33.3%, and running lean paid
              search budgets.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full py-14 md:py-20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BlogListClient posts={posts} />
        </div>
      </section>

      <NextStepsSection />
    </>
  );
}
