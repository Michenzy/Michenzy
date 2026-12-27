import Link from 'next/link';
import { ArrowUpRight, FileDown, Mail } from 'lucide-react';

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const footerLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services & Pricing' },
  { href: '/results', label: 'Results & Dossiers' },
  { href: '/about', label: 'About & Timeline' },
  { href: '/blog', label: 'Blog & Teardowns' },
  { href: '/certificates', label: 'Credentials' },
  { href: '/contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className="w-full border-t border-border/70 bg-card/50">
      <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-primary/30 bg-primary/15 font-mono text-xs font-bold text-primary">
                MJ
              </span>
              <span className="font-headline text-xl font-extrabold text-foreground">
                Micheal Joseph
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              I help businesses grow through paid acquisition, scalable SEO
              systems, and accounting-trained marketing operations tied to real
              revenue.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 font-mono text-[11px] font-medium text-primary">
              <span className="h-1.5 w-1.5 animate-pulse-subtle rounded-full bg-primary" />
              Lagos, NG &middot; Remote / Global Roles
            </div>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Explore
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-foreground/80 transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Connect
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href="mailto:hello@michealj.com"
                  className="inline-flex items-center gap-2 text-foreground/80 transition-colors hover:text-primary"
                >
                  <Mail className="h-4 w-4 text-primary" />
                  hello@michealj.com
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/kayodej245"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-foreground/80 transition-colors hover:text-primary"
                >
                  <LinkedinIcon className="h-4 w-4 text-primary" />
                  LinkedIn Profile
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href="/assets/Micheal-Joseph-Resume.pdf"
                  download="Micheal-Joseph-Resume.pdf"
                  className="inline-flex items-center gap-2 text-foreground/80 transition-colors hover:text-primary"
                >
                  <FileDown className="h-4 w-4 text-gold" />
                  Download Resume (PDF)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-6 font-mono text-xs text-muted-foreground sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} Micheal Joseph. All rights
            reserved.
          </p>
          <p>Built for speed, SEO clarity &amp; measurable growth.</p>
        </div>
      </div>
    </footer>
  );
}
