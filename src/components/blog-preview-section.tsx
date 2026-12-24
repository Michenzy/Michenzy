import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Clock } from 'lucide-react';
import { getAllPosts } from '@/lib/blog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';

export default function BlogPreviewSection() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <section
      id="blog-preview"
      className="w-full border-t border-border/60 bg-background py-20 md:py-24"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
              Playbooks &amp; SEO Insights
            </span>
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              From the Operator&apos;s Notebook
            </h2>
            <p className="text-base text-muted-foreground">
              Practical teardowns on scaling Webflow SEO engines, cutting paid
              CPL across markets, and managing marketing budgets like a profit
              center.
            </p>
          </div>
          <Button asChild variant="outline" className="rounded-full bg-card">
            <Link href="/blog">
              View All Articles
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex"
            >
              <Card className="flex h-full w-full flex-col border-border/70 bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg">
                <CardHeader className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="secondary" className="text-[11px]">
                      {post.category}
                    </Badge>
                    <span className="font-mono text-xs font-bold text-gold">
                      {post.featuredMetric}
                    </span>
                  </div>
                  <h3 className="font-headline text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
                    {post.title}
                  </h3>
                </CardHeader>
                <CardContent className="flex-grow pt-0">
                  <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                    {post.description}
                  </p>
                </CardContent>
                <CardFooter className="mt-auto flex items-center justify-between border-t border-border/50 pt-4 text-xs">
                  <span className="inline-flex items-center gap-1 font-mono text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {post.readingTimeMinutes} min read
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-primary">
                    Read
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </CardFooter>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
