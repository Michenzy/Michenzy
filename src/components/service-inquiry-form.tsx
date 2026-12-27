'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import {
  budgetTierOptions,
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

interface ServiceInquiryFormProps {
  selectedFocus?: ContactFormValues['focus'];
  sourcePage: string;
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  showFocusSelector?: boolean;
  messagePlaceholder?: string;
}

export default function ServiceInquiryForm({
  selectedFocus = 'Growth & Funnel Audit (₦150k)',
  sourcePage,
  title = 'Tell Me About Your Goals',
  subtitle = 'Share a quick snapshot below. I reply within 1 business day with availability and next steps.',
  ctaLabel = 'Send Inquiry',
  showFocusSelector = true,
  messagePlaceholder = 'What are you trying to fix or grow over the next 90 days? Share any current ad spend, channels, or targets...',
}: ServiceInquiryFormProps) {
  const { toast } = useToast();
  const searchParams = useSearchParams();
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
      focus: selectedFocus,
      budget: 'Not sure yet',
      message: '',
      sourcePage,
      utmSource: searchParams.get('utm_source') ?? '',
      utmMedium: searchParams.get('utm_medium') ?? '',
      utmCampaign: searchParams.get('utm_campaign') ?? '',
      utmContent: searchParams.get('utm_content') ?? '',
      utmTerm: searchParams.get('utm_term') ?? '',
      website: '',
    },
  });

  useEffect(() => {
    form.setValue('focus', selectedFocus, { shouldDirty: false });
  }, [selectedFocus, form]);

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitStatus('idle');
    setSubmitError(null);

    const payload: ContactFormValues = {
      ...values,
      sourcePage,
      utmSource: searchParams.get('utm_source') ?? values.utmSource ?? '',
      utmMedium: searchParams.get('utm_medium') ?? values.utmMedium ?? '',
      utmCampaign: searchParams.get('utm_campaign') ?? values.utmCampaign ?? '',
      utmContent: searchParams.get('utm_content') ?? values.utmContent ?? '',
      utmTerm: searchParams.get('utm_term') ?? values.utmTerm ?? '',
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!response.ok) {
        const message =
          data?.error ||
          'Could not send your inquiry right now. Please try again or email hello@michealj.com directly.';
        setSubmitStatus('error');
        setSubmitError(message);
        toast({
          title: 'Inquiry not sent',
          description: message,
          variant: 'destructive',
        });
        return;
      }

      await trackLeadConversion({
        focus: payload.focus,
        budget: payload.budget,
        sourcePage,
      });

      setSubmitStatus('success');
      setSubmitError(null);
      form.reset({
        name: '',
        email: '',
        company: '',
        businessUrl: '',
        focus: selectedFocus,
        budget: 'Not sure yet',
        message: '',
        sourcePage,
        utmSource: searchParams.get('utm_source') ?? '',
        utmMedium: searchParams.get('utm_medium') ?? '',
        utmCampaign: searchParams.get('utm_campaign') ?? '',
        utmContent: searchParams.get('utm_content') ?? '',
        utmTerm: searchParams.get('utm_term') ?? '',
        website: '',
      });
      toast({
        title: 'Inquiry received',
        description:
          'Your details are in my inbox. I will get back to you within 1 business day.',
      });
    } catch {
      const message =
        'Network error while sending your inquiry. Please try again or email hello@michealj.com directly.';
      setSubmitStatus('error');
      setSubmitError(message);
      toast({
        title: 'Inquiry not sent',
        description: message,
        variant: 'destructive',
      });
    }
  };

  return (
    <Card className="border-border/80 bg-card/95 shadow-2xl backdrop-blur">
      <CardHeader className="border-b border-border/60 pb-5">
        <CardTitle className="font-headline text-2xl font-bold">
          {title}
        </CardTitle>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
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
                      <Input placeholder="Tunde Adebayo" {...field} />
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
                    <FormLabel>Work Email</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="you@company.com"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="company"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Company / Brand{' '}
                      <span className="font-normal text-muted-foreground">
                        (optional)
                      </span>
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="Acme Nigeria" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="businessUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Website or Instagram URL{' '}
                      <span className="font-normal text-muted-foreground">
                        (optional)
                      </span>
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="https://yourbrand.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {showFocusSelector && (
              <FormField
                control={form.control}
                name="focus"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>What Do You Need Help With?</FormLabel>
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
            )}

            <FormField
              control={form.control}
              name="budget"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Estimated Monthly Marketing / Ad Budget{' '}
                    <span className="font-normal text-muted-foreground">
                      (optional)
                    </span>
                  </FormLabel>
                  <FormControl>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {budgetTierOptions.map((tier) => {
                        const selected = field.value === tier;
                        return (
                          <button
                            key={tier}
                            type="button"
                            onClick={() => field.onChange(tier)}
                            className={cn(
                              'rounded-full border px-3 py-1.5 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                              selected
                                ? 'border-gold/70 bg-gold/15 text-foreground shadow-sm'
                                : 'border-border/70 bg-muted/40 text-muted-foreground hover:border-gold/40 hover:text-foreground'
                            )}
                          >
                            {tier}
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
                  <FormLabel>Brief Overview</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder={messagePlaceholder}
                      rows={4}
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
                  Got it. Your inquiry is delivered and I will reply within 1
                  business day with next steps.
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

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <Button
                type="submit"
                size="lg"
                disabled={form.formState.isSubmitting}
                className="rounded-full px-7 font-semibold shadow-lg shadow-primary/20"
              >
                {form.formState.isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    {ctaLabel}
                  </>
                )}
              </Button>
              <span className="font-mono text-[11px] text-muted-foreground">
                No spam &middot; Direct reply from hello@michealj.com
              </span>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
