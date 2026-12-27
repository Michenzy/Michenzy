'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { ArrowUpRight, FileDown, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { ThemeToggle } from '@/components/theme-toggle';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/results', label: 'Results' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/certificates', label: 'Certificates' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const isLandingPage = pathname.startsWith('/lp');

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  if (isLandingPage) {
    return (
      <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/85 backdrop-blur-xl">
        <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="group flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-primary/30 bg-primary/15 font-mono text-xs font-bold tracking-tight text-primary">
              MJ
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-headline text-base font-extrabold tracking-tight text-foreground sm:text-lg">
                Micheal Joseph
              </span>
              <span className="font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                Growth &amp; Marketing Ops
              </span>
            </div>
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button
              asChild
              size="sm"
              className="rounded-full px-4 font-semibold shadow-sm"
            >
              <a href="#audit-form">
                Book Audit
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </Button>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/65">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-primary/30 bg-primary/15 font-mono text-xs font-bold tracking-tight text-primary shadow-sm transition-all group-hover:scale-105 group-hover:bg-primary group-hover:text-primary-foreground">
            MJ
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-headline text-base font-extrabold tracking-tight text-foreground sm:text-lg">
              Micheal Joseph
            </span>
            <span className="font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
              Growth &amp; Marketing Ops
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-border/60 bg-card/70 p-1 backdrop-blur lg:flex"
        >
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'rounded-full px-3.5 py-1.5 text-sm font-medium transition-all',
                  active
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:bg-muted/80 hover:text-foreground'
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <Button
            asChild
            size="sm"
            variant="outline"
            className="rounded-full border-border/70 bg-card/60 px-3.5 font-medium"
          >
            <a
              href="/assets/Micheal-Joseph-Resume.pdf"
              download="Micheal-Joseph-Resume.pdf"
            >
              <FileDown className="h-3.5 w-3.5 text-primary" />
              Resume
            </a>
          </Button>
          <Button
            asChild
            size="sm"
            className="rounded-full px-4 font-semibold shadow-sm"
          >
            <Link href="/contact">
              Let&apos;s Talk
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="h-9 w-9 rounded-full"
                aria-label="Open navigation menu"
              >
                <Menu className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[290px] sm:w-[320px]">
              <SheetHeader className="text-left">
                <SheetTitle className="flex items-center gap-2.5 font-headline">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary/30 bg-primary/15 font-mono text-xs font-bold text-primary">
                    MJ
                  </span>
                  Micheal Joseph
                </SheetTitle>
                <SheetDescription className="sr-only">
                  Navigate through my portfolio and service pages.
                </SheetDescription>
              </SheetHeader>
              <nav
                aria-label="Mobile navigation"
                className="mt-8 flex flex-col gap-1.5"
              >
                {navLinks.map((link) => {
                  const active = isActive(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        'rounded-lg px-4 py-2.5 text-base font-medium transition-colors',
                        active
                          ? 'bg-primary/15 text-primary'
                          : 'text-foreground/80 hover:bg-muted hover:text-foreground'
                      )}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>
              <div className="mt-8 flex flex-col gap-2.5 border-t border-border/60 pt-6">
                <Button asChild variant="outline" className="w-full rounded-full">
                  <a
                    href="/assets/Micheal-Joseph-Resume.pdf"
                    download="Micheal-Joseph-Resume.pdf"
                    onClick={() => setIsOpen(false)}
                  >
                    <FileDown className="h-4 w-4 text-primary" />
                    Download Resume PDF
                  </a>
                </Button>
                <Button
                  asChild
                  className="w-full rounded-full font-semibold"
                  onClick={() => setIsOpen(false)}
                >
                  <Link href="/contact">
                    Let&apos;s Talk
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
