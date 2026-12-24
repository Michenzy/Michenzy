import { ImageResponse } from 'next/og';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';
export const alt = 'Micheal Joseph | Growth, SEO & Paid Acquisition Operator';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background:
            'radial-gradient(circle at 85% 15%, rgba(16, 185, 129, 0.22), transparent 45%), radial-gradient(circle at 15% 85%, rgba(245, 158, 11, 0.14), transparent 42%), #0b0e14',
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
              gap: '12px',
              padding: '10px 20px',
              borderRadius: '9999px',
              border: '1px solid rgba(16, 185, 129, 0.4)',
              background: 'rgba(16, 185, 129, 0.12)',
              fontSize: '20px',
              fontWeight: 600,
              color: '#34d399',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            Portfolio &amp; Playbooks
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: '22px',
              color: '#94a3b8',
              fontWeight: 500,
            }}
          >
            michealj.com
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            maxWidth: '980px',
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: '72px',
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: '-0.03em',
              color: '#f8fafc',
            }}
          >
            Micheal Joseph
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: '34px',
              fontWeight: 600,
              lineHeight: 1.25,
              color: '#cbd5e1',
            }}
          >
            Growth, SEO &amp; Paid Acquisition Operator
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            gap: '20px',
            width: '100%',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              padding: '20px 26px',
              borderRadius: '18px',
              border: '1px solid rgba(148, 163, 184, 0.22)',
              background: 'rgba(15, 23, 42, 0.78)',
              flex: 1,
            }}
          >
            <div style={{ display: 'flex', fontSize: '34px', fontWeight: 800, color: '#34d399' }}>
              4,000+
            </div>
            <div style={{ display: 'flex', fontSize: '18px', color: '#94a3b8', marginTop: '4px' }}>
              Webflow SEO Pages Managed
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              padding: '20px 26px',
              borderRadius: '18px',
              border: '1px solid rgba(148, 163, 184, 0.22)',
              background: 'rgba(15, 23, 42, 0.78)',
              flex: 1,
            }}
          >
            <div style={{ display: 'flex', fontSize: '34px', fontWeight: 800, color: '#fbbf24' }}>
              -33.3%
            </div>
            <div style={{ display: 'flex', fontSize: '18px', color: '#94a3b8', marginTop: '4px' }}>
              Meta Ads CPL Across Fintech
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              padding: '20px 26px',
              borderRadius: '18px',
              border: '1px solid rgba(148, 163, 184, 0.22)',
              background: 'rgba(15, 23, 42, 0.78)',
              flex: 1,
            }}
          >
            <div style={{ display: 'flex', fontSize: '34px', fontWeight: 800, color: '#34d399' }}>
              4,400+
            </div>
            <div style={{ display: 'flex', fontSize: '18px', color: '#94a3b8', marginTop: '4px' }}>
              Qualified Signups &amp; Leads
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
