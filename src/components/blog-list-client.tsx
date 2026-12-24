'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowUpRight, Clock, Search } from 'lucide-react';
import type { BlogPostMeta } from '@/lib/blog';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

interface BlogListClientProps {
  posts: BlogPostMeta[];
}

export default function BlogListClient({ posts }: BlogListClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [query, setQuery] = useState('');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(posts.map((post) => post.category)));
    return ['All', ...unique];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === 'All' || post.category === selectedCategory;
      const matchesQuery =
        !normalized ||
        post.title.toLowerCase().includes(normalized) ||
        post.description.toLowerCase().includes(normalized) ||
        post.tags.some((tag) => tag.toLowerCase().includes(normalized));
      return matchesCategory && matchesQuery;
    });
  }, [posts, selectedCategory, query]);

  const showFeatured =
    selectedCategory === 'All' && !query.trim() && filteredPosts.length > 0;
  const featured = showFeatured ? filteredPosts[0] : null;
  const gridPosts = showFeatured ? filteredPosts.slice(1) : filteredPosts;

  return (
    <div className="space-y-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div
          role="tablist"
          aria-label="Filter articles by category"
          className="flex flex-wrap items-center gap-2"
        >
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  'rounded-full border px-4 py-1.5 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                  active
                    ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                    : 'border-border/70 bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground'
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search playbooks & topics..."
            className="rounded-full bg-card pl-9"
            aria-label="Search blog articles"
          />
        </div>
      </div>

      {featured && (
        <Link href={`/blog/${featured.slug}`} className="group block">
          <Card className="relative overflow-hidden border-primary/30 bg-gradient-to-br from-card via-card to-primary/5 transition-all duration-300 hover:border-primary/60 hover:shadow-xl">
            <div className="h-1 w-full bg-gradient-to-r from-primary via-gold to-primary/40" />
            <CardContent className="grid gap-6 p-7 md:grid-cols-12 md:items-center md:p-9">
              <div className="space-y-4 md:col-span-8">
                <div className="flex flex-wrap items-center gap-2.5">
                  <Badge className="bg-primary/15 text-primary hover:bg-primary/20">
                    Featured Playbook
                  </Badge>
                  <Badge variant="outline">{featured.category}</Badge>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground">
                    <Clock className="h-3.5 w-3.5" />
                    {featured.readingTimeMinutes} min read
                  </span>
                </div>
                <h2 className="font-headline text-2xl font-bold leading-snug tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-3xl">
                  {featured.title}
                </h2>
                <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {featured.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {featured.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border/60 bg-muted/60 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col items-start justify-between gap-4 border-t border-border/60 pt-5 md:col-span-4 md:items-end md:border-l md:border-t-0 md:pl-8 md:pt-0">
                {featured.featuredMetric && (
                  <div className="md:text-right">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                      Core Proof Point
                    </p>
                    <p className="mt-1 font-mono text-3xl font-bold text-primary">
                      {featured.featuredMetric}
                    </p>
                  </div>
                )}
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary transition-all group-hover:bg-primary group-hover:text-primary-foreground">
                  Read Teardown
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </CardContent>
          </Card>
        </Link>
      )}

      {gridPosts.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {gridPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex"
            >
              <Card className="flex h-full w-full flex-col border-border/70 bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg">
                <CardHeader className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant="secondary" className="font-medium">
                      {post.category}
                    </Badge>
                    {post.featuredMetric && (
                      <span className="font-mono text-xs font-bold text-gold">
                        {post.featuredMetric}
                      </span>
                    )}
                  </div>
                  <h2 className="font-headline text-xl font-bold leading-snug text-foreground transition-colors group-hover:text-primary sm:text-2xl">
                    {post.title}
                  </h2>
                </CardHeader>
                <CardContent className="flex-grow pt-0">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {post.description}
                  </p>
                </CardContent>
                <CardFooter className="mt-auto flex items-center justify-between border-t border-border/50 pt-4 text-xs">
                  <span className="font-mono text-muted-foreground">
                    {new Date(post.date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}{' '}
                    &middot; {post.readingTimeMinutes} min read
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
      ) : (
        !featured && (
          <div className="rounded-2xl border border-dashed border-border/80 bg-card/50 p-12 text-center">
            <p className="font-headline text-lg font-semibold">
              No articles match your filter
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Try clearing your search or choosing another category.
            </p>
          </div>
        )
      )}
    </div>
  );
}
