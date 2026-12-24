import { z } from 'zod';

export const engagementFocusOptions = [
  'Growth / Marketing Role',
  'Webflow SEO Engine',
  'Paid Media & CPL Audit',
  'Full-Funnel Advisory',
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
  focus: z.enum(engagementFocusOptions),
  message: z
    .string()
    .trim()
    .min(15, 'Please share a brief overview (at least 15 characters).')
    .max(2000, 'Please keep your message under 2,000 characters.'),
  website: z.string().optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
