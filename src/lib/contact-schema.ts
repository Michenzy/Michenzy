import { z } from 'zod';

export const engagementFocusOptions = [
  'Growth & Funnel Audit (₦150k)',
  'Paid Acquisition (₦350k+/mo)',
  'SEO & Organic Growth (₦400k+/mo)',
  'Full-Funnel Management (₦750k+/mo)',
  'Custom Proposal / Advisory',
  'Growth / Marketing Role',
] as const;

export const budgetTierOptions = [
  'Under ₦500k / mo',
  '₦500k - ₦1.5M / mo',
  '₦1.5M - ₦5M / mo',
  '₦5M+ / mo',
  'International / USD Budget',
  'Not sure yet',
] as const;

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your name.')
    .max(120, 'Name is too long.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .max(254, 'Email address is too long.'),
  company: z.string().trim().max(120, 'Company name is too long.').optional(),
  businessUrl: z
    .string()
    .trim()
    .max(240, 'Website URL is too long.')
    .optional(),
  focus: z.enum(engagementFocusOptions),
  budget: z.string().trim().max(80).optional(),
  message: z
    .string()
    .trim()
    .min(15, 'Please share a brief overview (at least 15 characters).')
    .max(2000, 'Please keep your message under 2,000 characters.'),
  sourcePage: z.string().trim().max(120).optional(),
  utmSource: z.string().trim().max(160).optional(),
  utmMedium: z.string().trim().max(160).optional(),
  utmCampaign: z.string().trim().max(160).optional(),
  utmContent: z.string().trim().max(160).optional(),
  utmTerm: z.string().trim().max(160).optional(),
  website: z.string().optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
