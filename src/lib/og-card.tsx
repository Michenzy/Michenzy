import { ImageResponse } from 'next/og';

export const OG_SIZE = {
  width: 1200,
  height: 630,
};

export interface OgCardOptions {
  eyebrow: string;
  title: string;
  subtitle: string;
  pills?: string[];
  footerPath: string;
  accent?: 'emerald' | 'gold';
}

export function renderOgCard({
  eyebrow,
  title,
  subtitle,
  pills = [],
  footerPath,
  accent = 'emerald',
}: OgCardOptions) {
  const accentColor = accent === 'gold' ? '#fbbf24' : '#34d399';
  const accentBg =
    accent === 'gold'
      ? 'rgba(245, 158, 11, 0.14)'
      : 'rgba(16, 185, 129, 0.14)';
  const accentBorder =
    accent === 'gold'
      ? 'rgba(245, 158, 11, 0.45)'
      : 'rgba(16, 185, 129, 0.45)';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '60px 72px',
          background:
            accent === 'gold'
              ? 'radial-gradient(circle at 86% 14%, rgba(245, 158, 11, 0.22), transparent 46%), radial-gradient(circle at 12% 88%, rgba(16, 185, 129, 0.16), transparent 44%), #0b0e14'
              : 'radial-gradient(circle at 86% 14%, rgba(16, 185, 129, 0.24), transparent 46%), radial-gradient(circle at 12% 88%, rgba(245, 158, 11, 0.14), transparent 44%), #0b0e14',
          color: '#f8fafc',
          fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '9px 20px',
              borderRadius: '9999px',
              border: `1px solid ${accentBorder}`,
              background: accentBg,
              fontSize: '19px',
              fontWeight: 600,
              color: accentColor,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              fontSize: '20px',
              fontWeight: 700,
              color: '#94a3b8',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                border: '1px solid rgba(16, 185, 129, 0.4)',
                background: 'rgba(16, 185, 129, 0.14)',
                color: '#34d399',
                fontSize: '16px',
                fontWeight: 800,
              }}
            >
              MJ
            </div>
            <span>Micheal Joseph</span>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            maxWidth: '1000px',
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: title.length > 42 ? '56px' : '66px',
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              color: '#f8fafc',
            }}
          >
            {title}
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: '27px',
              fontWeight: 500,
              lineHeight: 1.38,
              color: '#cbd5e1',
              maxWidth: '940px',
            }}
          >
            {subtitle}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(148, 163, 184, 0.24)',
            paddingTop: '26px',
            width: '100%',
          }}
        >
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {pills.map((pill) => (
              <div
                key={pill}
                style={{
                  display: 'flex',
                  padding: '8px 16px',
                  borderRadius: '9999px',
                  border: '1px solid rgba(148, 163, 184, 0.28)',
                  background: 'rgba(15, 23, 42, 0.8)',
                  fontSize: '18px',
                  fontWeight: 600,
                  color: '#e2e8f0',
                }}
              >
                {pill}
              </div>
            ))}
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: '20px',
              fontWeight: 600,
              color: accentColor,
            }}
          >
            {footerPath}
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
    }
  );
}
