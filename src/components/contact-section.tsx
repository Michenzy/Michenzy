import { Button } from '@/components/ui/button';
import { Mail } from 'lucide-react';

const Linkedin = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function ContactSection() {
  return (
    <section id="contact" className="w-full py-12 md:py-16 lg:py-20 flex-grow flex items-center">
      <div className="container mx-auto px-4 md:px-6 flex flex-col items-center text-center">
        <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-medium text-white">Get in Touch</div>
        <h2 className="mt-4 font-headline text-3xl font-bold tracking-tighter sm:text-5xl">Let's Build Something Great</h2>
        <p className="mx-auto mt-4 max-w-[600px] text-foreground/80 md:text-xl/relaxed">
          Have a project in mind or just want to connect? I'm always open to discussing new opportunities and collaborations.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <Button asChild size="lg" variant="default">
            <a href="mailto:hello@michealj.com">
              <Mail className="mr-2 h-5 w-5" />
              Email Me
            </a>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <a href="https://www.linkedin.com/in/kayodej245" target="_blank" rel="noopener noreferrer">
              <Linkedin className="mr-2 h-5 w-5" />
              Connect on LinkedIn
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
