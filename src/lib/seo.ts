import type { Metadata } from 'next';
import type { BlogPost, BlogPostMeta } from '@/lib/blog';
import {
  aboutFaqs,
  additionalCaseStudies,
  flagshipCaseStudies,
} from '@/lib/portfolio-data';
import { certificates } from '@/lib/utils';
import {
  customAdvisoryOffer,
  engagementSteps,
  entryAuditOffer,
  servicePackages,
  servicesFaqs,
} from '@/lib/services-data';

export const SITE_URL = 'https://michealj.com';
export const SITE_NAME = 'Micheal Joseph';
export const AUTHOR_NAME = 'Micheal Joseph';
export const AUTHOR_EMAIL = 'hello@michealj.com';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/kayodej245';
export const GITHUB_URL = 'https://github.com/Michenzy';

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const BLOG_ID = `${SITE_URL}/blog#blog`;

export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function toIsoDateTime(value: string): string {
  const trimmed = value.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    return `${trimmed}T00:00:00+01:00`;
  }
  return trimmed;
}

export function buildAlternates(pathname: string) {
  return {
    canonical: pathname,
    languages: {
      en: pathname,
      'x-default': pathname,
    },
    types: {
      'application/rss+xml': [
        {
          url: '/rss.xml',
          title: 'Micheal Joseph Playbooks RSS Feed',
        },
      ],
    },
  };
}

export function buildPageMetadata({
  title,
  description,
  pathname,
  keywords,
  absoluteTitle = false,
  ogImagePath,
}: {
  title: string;
  description: string;
  pathname: string;
  keywords?: string[];
  absoluteTitle?: boolean;
  ogImagePath?: string;
}): Metadata {
  const resolvedOgImage =
    ogImagePath ??
    (pathname === '/' ? '/opengraph-image' : `${pathname}/opengraph-image`);

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: buildAlternates(pathname),
    openGraph: {
      title,
      description,
      url: pathname,
      siteName: SITE_NAME,
      locale: 'en_US',
      type: 'website',
      images: [
        {
          url: resolvedOgImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [resolvedOgImage],
    },
  };
}

export function getSiteGraphJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: AUTHOR_NAME,
        alternateName: 'Michenzy',
        jobTitle: 'Digital Marketing Strategist & Growth Operator',
        description:
          'Digital marketing strategist and growth operator. Built 4,000+ SEO pages on Webflow, cut paid CPL by 33.3% across Pan-African fintech, and generated 4,400+ qualified signups and leads.',
        url: SITE_URL,
        email: `mailto:${AUTHOR_EMAIL}`,
        image: `${SITE_URL}/assets/me/micheal-joseph-headshot.jpg`,
        sameAs: [LINKEDIN_URL, GITHUB_URL],
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Lagos',
          addressCountry: 'NG',
        },
        alumniOf: [
          {
            '@type': 'CollegeOrUniversity',
            name: 'Lagos State University',
          },
          {
            '@type': 'CollegeOrUniversity',
            name: 'Ekiti State University',
          },
        ],
        knowsAbout: [
          'SEO Strategy',
          'Answer Engine Optimization (AEO)',
          'Generative Engine Optimization (GEO)',
          'Webflow CMS',
          'Paid Acquisition',
          'Meta Ads',
          'Google Ads',
          'Performance Max',
          'Content Operations',
          'Google Apps Script',
          'Marketing Analytics',
          'Marketing ROI',
        ],
        hasCredential: [
          {
            '@type': 'EducationalOccupationalCredential',
            name: 'MSc Marketing (In view)',
            credentialCategory: 'degree',
          },
          {
            '@type': 'EducationalOccupationalCredential',
            name: 'BSc Accounting',
            credentialCategory: 'degree',
          },
          {
            '@type': 'EducationalOccupationalCredential',
            name: 'Google Digital Marketing Certificate',
            credentialCategory: 'certificate',
          },
          {
            '@type': 'EducationalOccupationalCredential',
            name: 'Facebook AD Mastery',
            credentialCategory: 'certificate',
          },
          {
            '@type': 'EducationalOccupationalCredential',
            name: 'Product Management',
            credentialCategory: 'certificate',
          },
        ],
        makesOffer: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: entryAuditOffer.title,
              url: `${SITE_URL}/services`,
            },
            priceSpecification: {
              '@type': 'PriceSpecification',
              price: String(entryAuditOffer.numericPrice),
              priceCurrency: 'NGN',
            },
          },
          ...servicePackages.map((pkg) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: pkg.name,
              url: `${SITE_URL}/services#packages`,
            },
            priceSpecification: {
              '@type': 'PriceSpecification',
              minPrice: String(pkg.numericPrice),
              priceCurrency: 'NGN',
            },
          })),
        ],
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: SITE_URL,
        name: 'Micheal Joseph | Growth, SEO & Paid Acquisition Operator',
        description:
          'Case studies, growth playbooks, and verified commercial outcomes across SEO operations, paid acquisition, and marketing leadership.',
        inLanguage: 'en',
        publisher: { '@id': PERSON_ID },
      },
    ],
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === '/' ? '' : item.path}`,
    })),
  };
}

export function buildBlogIndexJsonLd(posts: BlogPostMeta[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/blog#webpage`,
        url: `${SITE_URL}/blog`,
        name: 'Blog & Growth Playbooks | Micheal Joseph',
        description:
          'Actionable playbooks and teardowns from Micheal Joseph on scaling Webflow SEO engines, cutting Meta Ads CPL, Google Search & PMax allocation, and marketing ROI.',
        inLanguage: 'en',
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': PERSON_ID },
      },
      {
        '@type': 'Blog',
        '@id': BLOG_ID,
        url: `${SITE_URL}/blog`,
        name: 'Micheal Joseph Growth & SEO Playbooks',
        description:
          'Field notes from scaling 4,000+ Webflow SEO pages, cutting Pan-African fintech CPL by 33.3%, and running lean paid search budgets.',
        inLanguage: 'en',
        publisher: { '@id': PERSON_ID },
        blogPost: posts.map((post) => ({
          '@type': 'BlogPosting',
          headline: post.title,
          url: `${SITE_URL}/blog/${post.slug}`,
          datePublished: toIsoDateTime(post.date),
          dateModified: toIsoDateTime(post.updated || post.date),
        })),
      },
      buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Blog', path: '/blog' },
      ]),
    ],
  };
}

export function buildArticleJsonLd(post: BlogPost) {
  const url = `${SITE_URL}/blog/${post.slug}`;
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      headline: post.title,
      description: post.description,
      abstract: post.tldr || post.description,
      url,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': url,
      },
      isPartOf: { '@id': BLOG_ID },
      image: [`${url}/opengraph-image`],
      datePublished: toIsoDateTime(post.date),
      dateModified: toIsoDateTime(post.updated || post.date),
      inLanguage: 'en',
      articleSection: post.category,
      keywords: post.tags,
      wordCount: post.wordCount,
      timeRequired: `PT${post.readingTimeMinutes}M`,
      author: { '@id': PERSON_ID },
      publisher: { '@id': PERSON_ID },
      about: post.tags.map((tag) => ({
        '@type': 'Thing',
        name: tag,
      })),
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', '.article-tldr'],
      },
    },
    buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: post.title, path: `/blog/${post.slug}` },
    ]),
  ];

  if (post.steps.length >= 2) {
    graph.push({
      '@type': 'HowTo',
      '@id': `${url}#howto`,
      name: post.title,
      description: post.tldr || post.description,
      step: post.steps.map((step, idx) => ({
        '@type': 'HowToStep',
        position: idx + 1,
        name: step.name,
        text: step.text,
        url: `${url}#${step.id}`,
      })),
    });
  }

  if (post.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: post.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function buildResultsJsonLd() {
  const caseItems = [
    ...flagshipCaseStudies.map((study) => ({
      name: `${study.company}: ${study.headlineMetric} ${study.headlineLabel}`,
      description: study.summary,
      url: `${SITE_URL}/results#dossier-${study.id}`,
    })),
    ...additionalCaseStudies.map((study) => ({
      name: `${study.company}: ${study.metric} ${study.metricLabel}`,
      description: study.summary,
      url: `${SITE_URL}/results#career-wins`,
    })),
  ];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/results#webpage`,
        url: `${SITE_URL}/results`,
        name: 'Results & Case Study Dossiers | Micheal Joseph',
        description:
          'Case studies and verified commercial outcomes across Glep (4,000+ Webflow SEO pages), Lenco (-33.3% Meta Ads CPL and 4,400+ signups), Osten Laboratory (Page-1 SEO and sub-$15 PMax conversions), and ShipPack Logistics (+20% ROI).',
        inLanguage: 'en',
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': PERSON_ID },
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/results#case-studies`,
        name: 'Case Study Dossiers',
        itemListElement: caseItems.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'CreativeWork',
            name: item.name,
            description: item.description,
            url: item.url,
            author: { '@id': PERSON_ID },
          },
        })),
      },
      buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Results', path: '/results' },
      ]),
    ],
  };
}

export function buildAboutJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/about#webpage`,
        url: `${SITE_URL}/about`,
        name: 'About & Career Timeline | Micheal Joseph',
        inLanguage: 'en',
        dateModified: toIsoDateTime('2026-12-27'),
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: { '@id': PERSON_ID },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', '.aeo-answer'],
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/about#faq`,
        mainEntity: aboutFaqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
      ]),
    ],
  };
}

export function buildCertificatesJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/certificates#webpage`,
        url: `${SITE_URL}/certificates`,
        name: 'Qualifications & Certifications | Micheal Joseph',
        inLanguage: 'en',
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': PERSON_ID },
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/certificates#credentials`,
        name: 'Professional Certifications',
        itemListElement: certificates.map((cert, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'EducationalOccupationalCredential',
            name: cert.title,
            credentialCategory: cert.category,
            recognizedBy: {
              '@type': 'Organization',
              name: cert.issuer,
            },
            url: cert.viewUrl,
          },
        })),
      },
      buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Certificates', path: '/certificates' },
      ]),
    ],
  };
}

export function buildContactJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ContactPage',
        '@id': `${SITE_URL}/contact#webpage`,
        url: `${SITE_URL}/contact`,
        name: 'Contact | Micheal Joseph',
        description:
          'Reach out to me for digital marketing services, a Growth & Funnel Audit, advisory scopes, or senior growth leadership roles.',
        inLanguage: 'en',
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: { '@id': PERSON_ID },
      },
      buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Contact', path: '/contact' },
      ]),
    ],
  };
}

export function buildServicesJsonLd() {
  const offers = [
    {
      name: entryAuditOffer.title,
      description: entryAuditOffer.summary,
      price: String(entryAuditOffer.numericPrice),
      priceCurrency: 'NGN',
    },
    ...servicePackages.map((pkg) => ({
      name: pkg.name,
      description: pkg.summary,
      price: String(pkg.numericPrice),
      priceCurrency: 'NGN',
    })),
    {
      name: customAdvisoryOffer.title,
      description: customAdvisoryOffer.summary,
      price: undefined,
      priceCurrency: 'NGN',
    },
  ];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/services#webpage`,
        url: `${SITE_URL}/services`,
        name: 'Services & Packages | Micheal Joseph',
        description:
          'Full-service digital marketing packages covering Paid Acquisition, SEO & Organic Growth, Full-Funnel Management, a fixed-fee ₦150,000 Growth & Funnel Audit, and custom advisory.',
        inLanguage: 'en',
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': PERSON_ID },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', 'table'],
        },
      },
      {
        '@type': 'HowTo',
        '@id': `${SITE_URL}/services#howto`,
        name: 'How to Start a Digital Marketing Engagement',
        description:
          'Three-step operating cadence for auditing, launching, and scaling paid acquisition, SEO, and full-funnel marketing.',
        step: engagementSteps.map((step, idx) => ({
          '@type': 'HowToStep',
          position: idx + 1,
          name: step.title,
          text: step.detail,
        })),
      },
      {
        '@type': 'OfferCatalog',
        '@id': `${SITE_URL}/services#catalog`,
        name: 'Digital Marketing Services',
        itemListElement: offers.map((offer, idx) => ({
          '@type': 'Offer',
          position: idx + 1,
          itemOffered: {
            '@type': 'Service',
            name: offer.name,
            description: offer.description,
            provider: { '@id': PERSON_ID },
            areaServed: ['NG', 'US', 'Global'],
          },
          ...(offer.price
            ? {
                priceSpecification: {
                  '@type': 'PriceSpecification',
                  minPrice: offer.price,
                  priceCurrency: offer.priceCurrency,
                },
              }
            : {}),
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/services#faq`,
        mainEntity: servicesFaqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
      ]),
    ],
  };
}
