import Link from 'next/link';
import { Mail } from 'lucide-react';

const Linkedin = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);
import { Button } from '@/components/ui/button';

export default function Footer() {
  return (
    <footer className="w-full bg-muted border-t border-border/40">
      <div className="container mx-auto py-8 px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} Micheal Joseph. All rights reserved.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Button asChild variant="ghost" size="icon">
              <a href="mailto:hello@michealj.com" aria-label="Email">
                <Mail className="h-5 w-5 text-muted-foreground" />
              </a>
            </Button>
            <Button asChild variant="ghost" size="icon">
              <a href="https://www.linkedin.com/in/kayodej245" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5 text-muted-foreground" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
