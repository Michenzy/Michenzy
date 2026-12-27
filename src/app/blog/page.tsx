import type { Metadata } from 'next';
import { getAllPosts } from '@/lib/blog';
import { buildBlogIndexJsonLd, buildPageMetadata, safeJsonLd } from '@/lib/seo';
import BlogListClient from '@/components/blog-list-client';
import NextStepsSection from '@/components/next-steps-section';

export const metadata: Metadata = buildPageMetadata({
  title: 'Blog & Growth Playbooks',
  description:
    'Actionable playbooks and teardowns from me on building scalable SEO systems, optimizing Meta Ads and Google Search, and running marketing with ROI discipline.',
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
            <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
              Blog &amp; Teardowns
            </span>
            <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Practical Playbooks on{' '}
              <span className="text-primary">SEO, Paid Media &amp; ROI</span>
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              First-hand field notes from building high-volume content engines,
              tightening paid acquisition funnels, and allocating lean
              marketing budgets with financial rigor.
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
