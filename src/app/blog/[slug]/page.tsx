import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Fragment } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
  Lightbulb,
} from 'lucide-react';
import { getAllPosts, getAllPostSlugs, getPostBySlug, type BlogBlock } from '@/lib/blog';
import {
  buildAlternates,
  buildArticleJsonLd,
  safeJsonLd,
  SITE_NAME,
  SITE_URL,
  toIsoDateTime,
} from '@/lib/seo';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return { title: 'Article Not Found' };
  }

  const ogImageUrl = `/blog/${post.slug}/opengraph-image`;

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    authors: [{ name: 'Micheal Joseph', url: `${SITE_URL}/about` }],
    alternates: buildAlternates(`/blog/${post.slug}`),
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      siteName: SITE_NAME,
      locale: 'en_US',
      publishedTime: toIsoDateTime(post.date),
      modifiedTime: toIsoDateTime(post.updated || post.date),
      section: post.category,
      authors: ['Micheal Joseph'],
      tags: post.tags,
      url: `${SITE_URL}/blog/${post.slug}`,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [ogImageUrl],
    },
  };
}

function renderInlineMarkdown(text: string) {
  const pattern = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  const parts = text.split(pattern);

  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className="rounded border border-border/70 bg-muted px-1.5 py-0.5 font-mono text-[0.88em] text-primary"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      const isInternal = href.startsWith('/');
      if (isInternal) {
        return (
          <Link
            key={idx}
            href={href}
            className="font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary"
          >
            {label}
          </Link>
        );
      }
      return (
        <a
          key={idx}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary"
        >
          {label}
        </a>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

function renderBlock(block: BlogBlock, index: number) {
  switch (block.type) {
    case 'h2':
      return (
        <h2
          key={index}
          id={block.id}
          className="scroll-mt-24 pt-6 font-headline text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
        >
          {block.text}
        </h2>
      );
    case 'h3':
      return (
        <h3
          key={index}
          id={block.id}
          className="scroll-mt-24 pt-4 font-headline text-xl font-bold text-foreground"
        >
          {block.text}
        </h3>
      );
    case 'p':
      return (
        <p
          key={index}
          className="text-base leading-[1.8] text-muted-foreground sm:text-[1.06rem]"
        >
          {renderInlineMarkdown(block.text)}
        </p>
      );
    case 'ul':
      return (
        <ul key={index} className="space-y-2.5 pl-5 text-base text-muted-foreground">
          {block.items.map((item, itemIdx) => (
            <li
              key={itemIdx}
              className="list-disc leading-[1.7] marker:text-primary"
            >
              {renderInlineMarkdown(item)}
            </li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol key={index} className="space-y-2.5 pl-5 text-base text-muted-foreground">
          {block.items.map((item, itemIdx) => (
            <li
              key={itemIdx}
              className="list-decimal leading-[1.7] marker:font-mono marker:font-semibold marker:text-primary"
            >
              {renderInlineMarkdown(item)}
            </li>
          ))}
        </ol>
      );
    case 'blockquote':
      return (
        <blockquote
          key={index}
          className="border-l-2 border-primary bg-primary/5 py-3 pl-5 pr-4 italic text-foreground/90"
        >
          {renderInlineMarkdown(block.text)}
        </blockquote>
      );
    case 'callout':
      return (
        <div
          key={index}
          className="rounded-2xl border border-primary/30 bg-primary/10 p-5"
        >
          <div className="mb-1.5 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary">
            <Lightbulb className="h-4 w-4" />
            {block.title}
          </div>
          <p className="text-sm leading-relaxed text-foreground/90 sm:text-base">
            {renderInlineMarkdown(block.text)}
          </p>
        </div>
      );
    case 'code':
      return (
        <pre
          key={index}
          className="overflow-x-auto rounded-2xl border border-border/80 bg-[#070a10] p-5 font-mono text-xs leading-relaxed text-emerald-300 shadow-inner sm:text-sm"
        >
          <code>{block.code}</code>
        </pre>
      );
    case 'table':
      return (
        <div
          key={index}
          className="overflow-x-auto rounded-2xl border border-border/75 bg-card"
        >
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border/70 bg-muted/50">
                {block.headers.map((header, hIdx) => (
                  <th
                    key={hIdx}
                    className="px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-foreground"
                  >
                    {renderInlineMarkdown(header)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className="border-b border-border/50 last:border-b-0"
                >
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className="px-4 py-3 leading-relaxed text-muted-foreground"
                    >
                      {renderInlineMarkdown(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const relatedPosts = getAllPosts()
    .filter((item) => item.slug !== post.slug)
    .slice(0, 2);

  const articleJsonLd = buildArticleJsonLd(post);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(articleJsonLd) }}
      />

      <article className="relative w-full overflow-x-clip pb-20 pt-12 md:pt-16">
        <div className="bg-tech-glow pointer-events-none absolute inset-x-0 top-0 h-[440px] opacity-80" />
        <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground"
            >
              <Link href="/" className="transition-colors hover:text-primary">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                href="/blog"
                className="transition-colors hover:text-primary"
              >
                Blog
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-foreground/85">{post.category}</span>
            </nav>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to all playbooks
            </Link>
          </div>

          <header className="max-w-4xl space-y-5 border-b border-border/60 pb-10">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge className="bg-primary/15 text-primary hover:bg-primary/20">
                {post.category}
              </Badge>
              {post.featuredMetric && (
                <Badge
                  variant="outline"
                  className="border-gold/40 bg-gold/10 font-mono text-gold"
                >
                  {post.featuredMetric}
                </Badge>
              )}
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                <Calendar className="h-3.5 w-3.5" />
                <time dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </time>
              </span>
              {post.updated && post.updated !== post.date && (
                <span className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground">
                  Updated{' '}
                  <time dateTime={post.updated}>
                    {new Date(post.updated).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </time>
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                <Clock className="h-3.5 w-3.5" />
                {post.readingTimeMinutes} min read
              </span>
            </div>

            <h1 className="font-headline text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>

            <p className="text-base leading-relaxed text-muted-foreground sm:text-xl">
              {post.description}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-border/60 bg-card px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </header>

          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              {post.tldr && (
                <div className="article-tldr rounded-2xl border border-primary/30 bg-primary/10 p-5 sm:p-6">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
                    Key Takeaway (TL;DR)
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/90 sm:text-base">
                    {post.tldr}
                  </p>
                </div>
              )}
              {post.blocks.map((block, index) => renderBlock(block, index))}

              <div className="mt-12 rounded-2xl border border-primary/30 bg-gradient-to-br from-card to-primary/10 p-7 sm:p-8">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  Next Step
                </p>
                <h2 className="mt-2 font-headline text-2xl font-bold text-foreground">
                  Want to see these playbooks in action?
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Review verified outcomes across Glep (USA), Lenco, and
                  Osten Laboratory, or reach out to talk through your growth roadmap.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Button asChild className="rounded-full font-semibold">
                    <Link href="/results">
                      View Results &amp; Dossiers
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="rounded-full bg-card/80"
                  >
                    <Link href="/contact">Get in Touch</Link>
                  </Button>
                </div>
              </div>
            </div>

            <aside className="hidden lg:col-span-4 lg:block">
              <div className="sticky top-28 space-y-6">
                {post.headings.length > 0 && (
                  <div className="rounded-2xl border border-border/70 bg-card/80 p-5 backdrop-blur">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                      On this page
                    </p>
                    <nav aria-label="Table of contents" className="mt-4">
                      <ul className="space-y-2.5 text-sm">
                        {post.headings.map((heading) => (
                          <li
                            key={heading.id}
                            className={heading.level === 3 ? 'pl-3' : ''}
                          >
                            <a
                              href={`#${heading.id}`}
                              className="block leading-snug text-muted-foreground transition-colors hover:text-primary"
                            >
                              {heading.text}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </nav>
                  </div>
                )}

                <div className="rounded-2xl border border-border/70 bg-card/80 p-5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    Author
                  </p>
                  <p className="mt-2 font-headline text-base font-bold text-foreground">
                    Micheal Joseph
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Growth, SEO &amp; paid acquisition operator. 4,000+ Webflow
                    SEO pages, -33.3% CPL, 4,400+ qualified signups, MSc
                    Marketing (in view), BSc Accounting.
                  </p>
                  <Link
                    href="/about"
                    className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                  >
                    Read full bio &amp; timeline
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>

          {relatedPosts.length > 0 && (
            <section className="mt-16 border-t border-border/60 pt-12">
              <h2 className="font-headline text-2xl font-bold text-foreground">
                More Operator Playbooks
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                {relatedPosts.map((related) => (
                  <Link
                    key={related.slug}
                    href={`/blog/${related.slug}`}
                    className="group"
                  >
                    <Card className="h-full border-border/70 bg-card transition-all hover:border-primary/50 hover:shadow-md">
                      <CardHeader className="space-y-2 pb-2">
                        <div className="flex items-center justify-between">
                          <Badge variant="secondary">{related.category}</Badge>
                          <span className="font-mono text-xs font-bold text-gold">
                            {related.featuredMetric}
                          </span>
                        </div>
                        <h3 className="font-headline text-lg font-bold transition-colors group-hover:text-primary">
                          {related.title}
                        </h3>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <p className="text-sm text-muted-foreground">
                          {related.description}
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    </>
  );
}
