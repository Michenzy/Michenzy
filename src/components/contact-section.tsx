'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  FileDown,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import {
  contactFormSchema,
  engagementFocusOptions,
  type ContactFormValues,
} from '@/lib/contact-schema';
import { trackLeadConversion } from '@/lib/tracking';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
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

const engagementPoints = [
  'Full-time or contract growth, SEO & marketing leadership roles',
  'Webflow / WordPress programmatic SEO & content ops builds',
  'Meta & Google Ads CPL audits and attribution reviews',
];

const EMAIL_ADDRESS = 'hello@michealj.com';
const LINKEDIN_URL = 'https://www.linkedin.com/in/kayodej245';

export default function ContactSection() {
  const { toast } = useToast();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'success' | 'error'
  >('idle');
  const [submitError, setSubmitError] = useState<string | null>(null);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      company: '',
      businessUrl: '',
      focus: 'Growth & Funnel Audit (₦150k)',
      budget: 'Not sure yet',
      message: '',
      sourcePage: '/contact',
      website: '',
    },
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopiedEmail(true);
      toast({
        title: 'Email copied',
        description: `${EMAIL_ADDRESS} has been copied to your clipboard.`,
      });
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      toast({
        title: 'Copy failed',
        description: `Please email me directly at ${EMAIL_ADDRESS}.`,
        variant: 'destructive',
      });
    }
  };

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitStatus('idle');
    setSubmitError(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!response.ok) {
        const message =
          data?.error ||
          `Could not send your message right now. Please try again or email ${EMAIL_ADDRESS} directly.`;
        setSubmitStatus('error');
        setSubmitError(message);
        toast({
          title: 'Message not sent',
          description: message,
          variant: 'destructive',
        });
        return;
      }

      await trackLeadConversion({
        focus: values.focus,
        budget: values.budget,
        sourcePage: '/contact',
      });

      setSubmitStatus('success');
      setSubmitError(null);
      form.reset();
      toast({
        title: 'Message sent',
        description: `Your details have been sent to ${EMAIL_ADDRESS}.`,
      });
    } catch {
      const message = `Network error while sending your message. Please try again or email ${EMAIL_ADDRESS} directly.`;
      setSubmitStatus('error');
      setSubmitError(message);
      toast({
        title: 'Message not sent',
        description: message,
        variant: 'destructive',
      });
    }
  };

  return (
    <section
      id="contact"
      className="relative flex w-full flex-1 items-center overflow-hidden py-14 md:py-20"
    >
      <div className="bg-tech-glow pointer-events-none absolute inset-0" />
      <div className="tech-grid pointer-events-none absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,black,transparent)]" />

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-8 lg:col-span-5">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-card/85 px-3.5 py-1.5 font-mono text-[11px] font-medium text-primary backdrop-blur">
                <span className="h-1.5 w-1.5 animate-pulse-subtle rounded-full bg-primary" />
                <span>Lagos, NG &middot; Remote / Global</span>
              </div>
              <h1 className="font-headline text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                Let&apos;s Build Something{' '}
                <span className="bg-gradient-to-r from-primary to-gold bg-clip-text text-transparent">
                  Measurable
                </span>
              </h1>
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                Looking for senior growth, SEO, or marketing ops leadership, or
                want a focused review of your paid acquisition funnel? Send a
                message below or reach out directly.
              </p>
            </div>

            <div className="space-y-3 rounded-2xl border border-border/70 bg-card/90 p-5 shadow-lg backdrop-blur">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Direct Contact
              </p>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="inline-flex items-center gap-2.5 font-headline text-lg font-bold text-foreground transition-colors hover:text-primary"
                >
                  <Mail className="h-5 w-5 text-primary" />
                  {EMAIL_ADDRESS}
                </a>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="rounded-full"
                  onClick={handleCopyEmail}
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-primary" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </Button>
              </div>
              <div className="flex flex-col gap-2 border-t border-border/60 pt-3">
                <Button
                  asChild
                  variant="secondary"
                  className="w-full justify-between rounded-full"
                >
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="inline-flex items-center gap-2">
                      <LinkedinIcon className="h-4 w-4 text-primary" />
                      Connect on LinkedIn
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="w-full justify-between rounded-full"
                >
                  <a
                    href="/assets/Micheal-Joseph-Resume.pdf"
                    download="Micheal-Joseph-Resume.pdf"
                  >
                    <span className="inline-flex items-center gap-2">
                      <FileDown className="h-4 w-4 text-gold" />
                      Download Resume PDF
                    </span>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      2 PAGES
                    </span>
                  </a>
                </Button>
              </div>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                How We Can Work Together
              </p>
              <ul className="space-y-2.5">
                {engagementPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-foreground/85"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Card className="border-border/80 bg-card/95 shadow-2xl backdrop-blur">
              <CardHeader className="border-b border-border/60 pb-5">
                <CardTitle className="font-headline text-2xl font-bold">
                  Send a Project Brief
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Fill in the details below and your message will be delivered
                  straight to {EMAIL_ADDRESS}.
                </p>
              </CardHeader>
              <CardContent className="pt-6">
                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-5"
                    noValidate
                  >
                    <input
                      type="text"
                      className="hidden"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      {...form.register('website')}
                    />
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Your Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Jane Doe" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Address</FormLabel>
                            <FormControl>
                              <Input
                                type="email"
                                placeholder="jane@company.com"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="company"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            Company{' '}
                            <span className="font-normal text-muted-foreground">
                              (optional)
                            </span>
                          </FormLabel>
                          <FormControl>
                            <Input placeholder="Acme Corp" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="focus"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Engagement Focus</FormLabel>
                          <FormControl>
                            <div className="flex flex-wrap gap-2 pt-1">
                              {engagementFocusOptions.map((option) => {
                                const selected = field.value === option;
                                return (
                                  <button
                                    key={option}
                                    type="button"
                                    onClick={() => field.onChange(option)}
                                    className={cn(
                                      'rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                                      selected
                                        ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                                        : 'border-border/70 bg-muted/50 text-foreground/80 hover:border-primary/40 hover:bg-muted'
                                    )}
                                  >
                                    {option}
                                  </button>
                                );
                              })}
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Project Overview</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Tell me about the role, goals, timeline, and the metrics you want to move..."
                              rows={5}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {submitStatus === 'success' && (
                      <div
                        role="status"
                        className="flex items-start gap-2.5 rounded-xl border border-primary/35 bg-primary/10 px-4 py-3 text-sm text-foreground"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>
                          Your message has been delivered to {EMAIL_ADDRESS}. I
                          will get back to you shortly.
                        </span>
                      </div>
                    )}

                    {submitStatus === 'error' && submitError && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <Button
                        type="submit"
                        size="lg"
                        disabled={form.formState.isSubmitting}
                        className="rounded-full px-7 font-semibold"
                      >
                        {form.formState.isSubmitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="h-4 w-4" />
                            Send Message
                          </>
                        )}
                      </Button>
                    </div>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
