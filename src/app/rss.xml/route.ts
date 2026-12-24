import { getAllPosts } from '@/lib/blog';

export const dynamic = 'force-static';

const SITE_URL = 'https://michealj.com';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function GET() {
  const posts = getAllPosts();
  const lastBuildDate = posts[0]
    ? new Date(posts[0].updated || posts[0].date).toUTCString()
    : new Date().toUTCString();

  const itemsXml = posts
    .map((post) => {
      const url = `${SITE_URL}/blog/${post.slug}`;
      return [
        '    <item>',
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${escapeXml(url)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
        `      <pubDate>${new Date(post.date).toUTCString()}</pubDate>`,
        `      <description>${escapeXml(post.tldr || post.description)}</description>`,
        `      <category>${escapeXml(post.category)}</category>`,
        '      <author>hello@michealj.com (Micheal Joseph)</author>',
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    '    <title>Micheal Joseph | Growth, SEO &amp; Paid Acquisition Playbooks</title>',
    `    <link>${SITE_URL}/blog</link>`,
    '    <description>Field notes and playbooks on scaling Webflow SEO engines, cutting Meta Ads CPL, Google Search and Performance Max allocation, and accounting-driven marketing ROI.</description>',
    '    <language>en-us</language>',
    `    <lastBuildDate>${lastBuildDate}</lastBuildDate>`,
    `    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />`,
    itemsXml,
    '  </channel>',
    '</rss>',
  ].join('\n');

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
