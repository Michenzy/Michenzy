import { getAllPostsFull } from '@/lib/blog';
import {
  aboutFaqs,
  additionalCaseStudies,
  careerTimeline,
  education,
  flagshipCaseStudies,
  verifiedMetrics,
} from '@/lib/portfolio-data';
import { certificates } from '@/lib/utils';
import {
  customAdvisoryOffer,
  entryAuditOffer,
  servicePackages,
  servicesFaqs,
} from '@/lib/services-data';

export const dynamic = 'force-static';

const SITE_URL = 'https://michealj.com';

export function GET() {
  const posts = getAllPostsFull();

  const sections: string[] = [
    '# Micheal Joseph: Full Portfolio & Knowledge Corpus',
    '',
    'Canonical site: https://michealj.com',
    'Email: hello@michealj.com',
    'LinkedIn: https://www.linkedin.com/in/kayodej245',
    'GitHub: https://github.com/Michenzy',
    'Location: Lagos, Nigeria (Remote / Global)',
    'Resume PDF: https://michealj.com/assets/Micheal-Joseph-Resume.pdf',
    '',
    '## Executive Summary',
    '',
    'Micheal Joseph is a digital marketing strategist and growth operator specializing in scalable SEO operations, paid acquisition (Meta Ads, Google Search, Performance Max), and accounting-trained ROI accountability across US and Pan-African markets.',
    '',
    '## Verified Outcomes',
    '',
    ...verifiedMetrics.map(
      (metric) => `- **${metric.value} ${metric.label}:** ${metric.context}`
    ),
    '',
    '## Services & Packages (NGN)',
    '',
    `Services URL: ${SITE_URL}/services`,
    '',
    `### ${entryAuditOffer.title} (${entryAuditOffer.price}, ${entryAuditOffer.billing})`,
    '',
    `Turnaround: ${entryAuditOffer.turnaround}. ${entryAuditOffer.creditNote}`,
    entryAuditOffer.summary,
    ...entryAuditOffer.deliverables.map((d) => `- ${d}`),
    '',
    ...servicePackages.flatMap((pkg) => [
      `### ${pkg.name} (${pkg.price} ${pkg.billingNote})`,
      '',
      `Best for: ${pkg.bestFor}`,
      pkg.summary,
      ...pkg.deliverables.map((d) => `- ${d}`),
      '',
    ]),
    `### ${customAdvisoryOffer.title}`,
    '',
    customAdvisoryOffer.summary,
    ...customAdvisoryOffer.highlights.map((h) => `- ${h}`),
    '',
    '### Service FAQs',
    '',
    ...servicesFaqs.flatMap((faq) => [
      `**${faq.question}**`,
      faq.answer,
      '',
    ]),
    '## Quick Answers (AEO Entity Summary)',
    '',
    ...aboutFaqs.flatMap((faq) => [
      `**${faq.question}**`,
      faq.answer,
      '',
    ]),
    '## Flagship Case Studies (2025 to 2026)',
    '',
    ...flagshipCaseStudies.flatMap((study) => [
      `### ${study.company} (${study.period}, ${study.market})`,
      '',
      `- Role: ${study.role}`,
      `- Headline Outcome: ${study.headlineMetric} ${study.headlineLabel}`,
      `- Discipline: ${study.discipline}`,
      `- URL: ${SITE_URL}/results#dossier-${study.id}`,
      `- Summary: ${study.summary}`,
      `- Challenge: ${study.challenge}`,
      `- Outcomes: ${study.outcomes.map((o) => `${o.label}: ${o.value}`).join(' | ')}`,
      `- Tools & Channels: ${study.stack.join(', ')}`,
      '',
      'Execution:',
      ...study.execution.map((step) => `- ${step}`),
      '',
    ]),
    '## Earlier Career Wins (2022 to 2025)',
    '',
    ...additionalCaseStudies.flatMap((study) => [
      `### ${study.company} (${study.period}, ${study.market})`,
      '',
      `- Role: ${study.role}`,
      `- Outcome: ${study.metric} (${study.metricLabel})`,
      `- Summary: ${study.summary}`,
      ...study.highlights.map((h) => `- ${h}`),
      '',
    ]),
    '## Career Timeline',
    '',
    ...careerTimeline.flatMap((item) => [
      `### ${item.role}, ${item.company} (${item.period} | ${item.location} | ${item.type})`,
      '',
      `Highlight: ${item.highlightBadge}`,
      ...item.bullets.map((b) => `- ${b}`),
      '',
    ]),
    '## Education',
    '',
    ...education.map(
      (edu) => `- **${edu.degree}**, ${edu.school} (${edu.status}): ${edu.note}`
    ),
    '',
    '## Professional Certifications',
    '',
    ...certificates.map(
      (cert) => `- ${cert.title} (${cert.issuer}, ${cert.category})`
    ),
    '',
    '---',
    '',
    '# Published Playbooks & Articles',
    '',
    ...posts.flatMap((post) => [
      `## ${post.title}`,
      '',
      `- URL: ${SITE_URL}/blog/${post.slug}`,
      `- Category: ${post.category}`,
      `- Featured Outcome: ${post.featuredMetric}`,
      `- Published: ${post.date}`,
      `- Updated: ${post.updated}`,
      `- Tags: ${post.tags.join(', ')}`,
      `- Key Takeaway: ${post.tldr}`,
      '',
      post.rawContent,
      '',
      '---',
      '',
    ]),
  ];

  return new Response(sections.join('\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
