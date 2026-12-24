import type { MetadataRoute } from 'next';

const aiAndSearchCrawlers = [
  '*',
  'Googlebot',
  'Bingbot',
  'OAI-SearchBot',
  'GPTBot',
  'ChatGPT-User',
  'PerplexityBot',
  'ClaudeBot',
  'anthropic-ai',
  'Google-Extended',
  'Applebot-Extended',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: aiAndSearchCrawlers.map((userAgent) => ({
      userAgent,
      allow: '/',
      disallow: '/api/',
    })),
    host: 'https://michealj.com',
    sitemap: 'https://michealj.com/sitemap.xml',
  };
}
