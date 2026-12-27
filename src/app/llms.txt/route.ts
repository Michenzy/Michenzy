import { getAllPosts } from '@/lib/blog';
import { flagshipCaseStudies } from '@/lib/portfolio-data';
import {
  customAdvisoryOffer,
  entryAuditOffer,
  servicePackages,
} from '@/lib/services-data';

export const dynamic = 'force-static';

const SITE_URL = 'https://michealj.com';

export function GET() {
  const posts = getAllPosts();

  const lines: string[] = [
    '# Micheal Joseph',
    '',
    '> Digital marketing strategist and growth operator based in Lagos, Nigeria (working remotely across the US and Africa). Managed 4,000+ Webflow CMS SEO pages at Glep (USA), cut Meta Ads CPL by 33.3% and drove 4,400+ qualified signups and leads at Lenco, earned Page-1 SEO rankings with sub-$15 PMax conversions at Osten Laboratory, and delivered +20% ROI on a $25K budget leading a 5-person team at ShipPack Logistics (USA). BSc Accounting (Ekiti State University, 2022) and MSc Marketing in view (Lagos State University). Contact: hello@michealj.com.',
    '',
    '## Core Pages',
    '',
    `- [Home](${SITE_URL}/): Overview of outcomes, featured case studies, operating stack, playbooks, and testimonials.`,
    `- [Services & Packages](${SITE_URL}/services): Full digital marketing delivery with NGN starting rates (${entryAuditOffer.title} at ${entryAuditOffer.price}, retainers starting at ₦350,000/mo, plus custom proposals).`,
    `- [Results & Case Studies](${SITE_URL}/results): Detailed dossiers for Lenco, Glep (USA), Osten Laboratory, ShipPack Logistics, Savvy Media Africa, roPay Africa, Digitalents Hub, and CoinNewsExtraTV.`,
    `- [Blog & Growth Playbooks](${SITE_URL}/blog): Actionable teardowns on Webflow SEO systems, Meta Ads CPL optimization, and accounting-driven marketing ROI.`,
    `- [About & Career Timeline](${SITE_URL}/about): Background, full 2022 to 2026 career history, education, and operating philosophy.`,
    `- [Qualifications & Certifications](${SITE_URL}/certificates): Academic degrees and verified certifications in digital marketing, ads, product, and applied AI.`,
    `- [Contact](${SITE_URL}/contact): Direct inquiry form delivering to hello@michealj.com.`,
    '',
    '## Services & Starting Rates (NGN)',
    '',
    `- [${entryAuditOffer.title} (${entryAuditOffer.price} one-time)](${SITE_URL}/services): ${entryAuditOffer.summary}`,
    ...servicePackages.map(
      (pkg) =>
        `- [${pkg.name} (${pkg.price} ${pkg.billingNote})](${SITE_URL}/services#packages): ${pkg.summary}`
    ),
    `- [${customAdvisoryOffer.title}](${SITE_URL}/services#packages): ${customAdvisoryOffer.summary}`,
    '',
    '## Flagship Case Studies',
    '',
    ...flagshipCaseStudies.map(
      (study) =>
        `- [${study.company}: ${study.headlineMetric} ${study.headlineLabel}](${SITE_URL}/results#dossier-${study.id}): ${study.summary}`
    ),
    '',
    '## Growth & SEO Playbooks',
    '',
    ...posts.map(
      (post) =>
        `- [${post.title}](${SITE_URL}/blog/${post.slug}) (${post.featuredMetric}, ${post.category}): ${post.description}`
    ),
    '',
    '## Machine-Readable Resources',
    '',
    `- [Full Knowledge Corpus (llms-full.txt)](${SITE_URL}/llms-full.txt): Complete plain-text Markdown dossier including all case studies, career history, education, and full blog articles.`,
    `- [RSS Feed](${SITE_URL}/rss.xml): Syndicated feed of published playbooks.`,
    `- [XML Sitemap](${SITE_URL}/sitemap.xml): Canonical URL index with last-modified dates.`,
    `- [Resume PDF](${SITE_URL}/assets/Micheal-Joseph-Resume.pdf): Two-page downloadable executive resume.`,
    '',
    '## Profiles',
    '',
    '- [LinkedIn](https://www.linkedin.com/in/kayodej245)',
    '- [GitHub](https://github.com/Michenzy)',
    '',
  ];

  return new Response(lines.join('\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
