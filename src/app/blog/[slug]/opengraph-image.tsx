import { ImageResponse } from 'next/og';
import { getAllPostSlugs, getPostBySlug } from '@/lib/blog';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';
export const alt = 'Micheal Joseph Playbook Article';

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export default async function BlogPostOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  const title = post?.title ?? 'Growth & SEO Playbook';
  const category = post?.category ?? 'Playbook';
  const metric = post?.featuredMetric ?? '';
  const readTime = post?.readingTimeMinutes
    ? `${post.readingTimeMinutes} min read`
    : 'Operator Guide';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '60px 68px',
          background:
            'radial-gradient(circle at 90% 10%, rgba(16, 185, 129, 0.2), transparent 45%), radial-gradient(circle at 10% 90%, rgba(245, 158, 11, 0.14), transparent 40%), #0b0e14',
          color: '#f8fafc',
          fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            width: '100%',
          }}
        >
          <div
            style={{
              display: 'flex',
              padding: '8px 18px',
              borderRadius: '9999px',
              border: '1px solid rgba(16, 185, 129, 0.45)',
              background: 'rgba(16, 185, 129, 0.14)',
              color: '#34d399',
              fontSize: '20px',
              fontWeight: 600,
            }}
          >
            {category}
          </div>
          {metric ? (
            <div
              style={{
                display: 'flex',
                padding: '8px 18px',
                borderRadius: '9999px',
                border: '1px solid rgba(245, 158, 11, 0.45)',
                background: 'rgba(245, 158, 11, 0.12)',
                color: '#fbbf24',
                fontSize: '20px',
                fontWeight: 700,
              }}
            >
              {metric}
            </div>
          ) : null}
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
            maxWidth: '1040px',
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: title.length > 72 ? '48px' : '56px',
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: '-0.025em',
              color: '#f8fafc',
            }}
          >
            {title}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(148, 163, 184, 0.25)',
            paddingTop: '28px',
            width: '100%',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <div style={{ display: 'flex', fontSize: '24px', fontWeight: 700, color: '#f8fafc' }}>
              Micheal Joseph
            </div>
            <div style={{ display: 'flex', fontSize: '18px', color: '#94a3b8' }}>
              Growth, SEO &amp; Paid Acquisition Operator
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '20px', color: '#34d399', fontWeight: 600 }}>
            <span>{readTime}</span>
            <span style={{ color: '#475569' }}>|</span>
            <span style={{ color: '#cbd5e1' }}>michealj.com/blog</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
