import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { contactFormSchema } from '@/lib/contact-schema';

export const runtime = 'nodejs';

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const ipRequests = new Map<string, number[]>();

function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get('x-forwarded-for');
  if (forwardedFor) {
    const firstIp = forwardedFor.split(',')[0]?.trim();
    if (firstIp) return firstIp;
  }
  return request.headers.get('x-real-ip')?.trim() || 'local';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recentTimestamps = (ipRequests.get(ip) ?? []).filter(
    (timestamp) => timestamp > windowStart
  );

  if (recentTimestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRequests.set(ip, recentTimestamps);
    return true;
  }

  recentTimestamps.push(now);
  ipRequests.set(ip, recentTimestamps);
  return false;
}

function sanitizeHeader(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderRow(label: string, value: string): string {
  return `<tr>
          <td style="padding: 8px 12px; font-weight: 600; color: #475569; width: 150px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(label)}</td>
          <td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(value)}</td>
        </tr>`;
}

export async function POST(request: Request) {
  const clientIp = getClientIp(request);
  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        error:
          'Too many messages sent recently. Please wait a few minutes or email hello@michealj.com directly.',
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: 'Invalid request body. Please try again.' },
      { status: 400 }
    );
  }

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: 'Please check the form fields and try again.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const {
    name,
    email,
    company,
    businessUrl,
    focus,
    budget,
    message,
    sourcePage,
    utmSource,
    utmMedium,
    utmCampaign,
    utmContent,
    utmTerm,
    website,
  } = parsed.data;

  // Silent success for automated spam submissions filling the honeypot field.
  if (website && website.trim().length > 0) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpPort = Number(process.env.SMTP_PORT?.trim() || '587');
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS;
  const smtpFrom = sanitizeHeader(
    process.env.SMTP_FROM?.trim() || 'noreply@michealj.com'
  );
  const contactTo = sanitizeHeader(
    process.env.CONTACT_TO_EMAIL?.trim() || 'hello@michealj.com'
  );

  if (
    !smtpHost ||
    !smtpUser ||
    !smtpPass ||
    !Number.isInteger(smtpPort) ||
    smtpPort <= 0
  ) {
    console.error(
      'Contact form SMTP configuration is incomplete (check SMTP_HOST, SMTP_PORT, SMTP_USER, and SMTP_PASS).'
    );
    return NextResponse.json(
      {
        error:
          'Email delivery is not configured yet. Please email hello@michealj.com directly.',
      },
      { status: 503 }
    );
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    requireTLS: smtpPort === 587,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  const safeName = sanitizeHeader(name);
  const safeEmail = sanitizeHeader(email);
  const safeCompany = company ? sanitizeHeader(company) : '';
  const safeBusinessUrl = businessUrl ? sanitizeHeader(businessUrl) : '';
  const safeFocus = sanitizeHeader(focus);
  const safeBudget = budget ? sanitizeHeader(budget) : '';
  const safeSourcePage = sourcePage ? sanitizeHeader(sourcePage) : '';

  const utmEntries = [
    ['utm_source', utmSource],
    ['utm_medium', utmMedium],
    ['utm_campaign', utmCampaign],
    ['utm_content', utmContent],
    ['utm_term', utmTerm],
  ]
    .map(([key, value]) => [key, value ? sanitizeHeader(value) : ''] as const)
    .filter(([, value]) => value.length > 0);

  const subject = `New Inquiry: ${safeFocus} - ${safeName}`;
  const replyHref = escapeHtml(
    `mailto:${encodeURIComponent(safeEmail)}?subject=${encodeURIComponent(
      `Re: ${safeFocus}`
    )}`
  );

  const textLines = [
    `Name: ${safeName}`,
    `Email: ${safeEmail}`,
    safeCompany ? `Company: ${safeCompany}` : null,
    safeBusinessUrl ? `Website: ${safeBusinessUrl}` : null,
    `Service Focus: ${safeFocus}`,
    safeBudget ? `Budget Tier: ${safeBudget}` : null,
    safeSourcePage ? `Source Page: ${safeSourcePage}` : null,
    utmEntries.length > 0
      ? `Attribution: ${utmEntries.map(([k, v]) => `${k}=${v}`).join(', ')}`
      : null,
    '',
    'Message:',
    message,
    '',
    `Reply directly: ${safeEmail}`,
  ].filter((line): line is string => line !== null);

  const attributionSummary = utmEntries
    .map(([key, value]) => `${key}=${value}`)
    .join(' | ');

  const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>${escapeHtml(subject)}</title>
  </head>
  <body style="margin: 0; padding: 24px; background: #ffffff;">
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #111827; line-height: 1.6; max-width: 620px;">
      <h2 style="margin: 0 0 16px; font-size: 20px; color: #0f172a;">New Website Inquiry</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
        ${renderRow('Name', safeName)}
        <tr>
          <td style="padding: 8px 12px; font-weight: 600; color: #475569; width: 150px; border-bottom: 1px solid #e2e8f0;">Email</td>
          <td style="padding: 8px 12px; border-bottom: 1px solid #e2e8f0;"><a href="mailto:${escapeHtml(safeEmail)}" style="color: #059669;">${escapeHtml(safeEmail)}</a></td>
        </tr>
        ${safeCompany ? renderRow('Company', safeCompany) : ''}
        ${safeBusinessUrl ? renderRow('Website', safeBusinessUrl) : ''}
        ${renderRow('Focus', safeFocus)}
        ${safeBudget ? renderRow('Budget Tier', safeBudget) : ''}
        ${safeSourcePage ? renderRow('Source Page', safeSourcePage) : ''}
        ${attributionSummary ? renderRow('Attribution', attributionSummary) : ''}
      </table>
      <div style="padding: 16px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px;">
        <p style="margin: 0 0 8px; font-weight: 600; color: #475569; font-size: 13px; text-transform: uppercase; letter-spacing: 0.04em;">Message</p>
        <p style="margin: 0; color: #0f172a;">${escapeHtml(message).replace(/\r?\n/g, '<br />')}</p>
      </div>
      <div style="margin-top: 20px;">
        <a href="${replyHref}" style="display: inline-block; padding: 10px 18px; background: #059669; color: #ffffff; text-decoration: none; border-radius: 9999px; font-size: 14px; font-weight: 600;">Reply to ${escapeHtml(safeName)}</a>
      </div>
    </div>
  </body>
</html>`;

  try {
    await transporter.sendMail({
      from: `"Micheal Joseph Website" <${smtpFrom}>`,
      to: contactTo,
      subject,
      text: textLines.join('\n'),
      html,
    });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    const err = error as { code?: string; message?: string };
    console.error('Failed to send contact form email:', {
      code: err?.code,
      message: err?.message,
    });
    return NextResponse.json(
      {
        error:
          'Could not send your message right now. Please try again or email hello@michealj.com directly.',
      },
      { status: 500 }
    );
  }
}
