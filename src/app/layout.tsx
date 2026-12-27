import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { Suspense } from 'react';
import './globals.css';
import Header from '@/components/header';
import Footer from '@/components/footer';
import GoogleTagManager from '@/components/google-tag-manager';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/toaster';
import { getSiteGraphJsonLd, safeJsonLd, SITE_URL } from '@/lib/seo';
import { GTM_ID } from '@/lib/tracking';

const display = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0b0e14' },
    { media: '(prefers-color-scheme: light)', color: '#f8fafc' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Micheal Joseph | Growth, SEO & Paid Acquisition Operator',
    template: '%s | Micheal Joseph',
  },
  description:
    'I help ambitious brands scale paid acquisition, SEO systems, and full-funnel digital marketing with accounting-trained ROI discipline.',
  keywords: [
    'Micheal Joseph',
    'Digital Marketing Strategist',
    'Content Strategy',
    'SEO Operations',
    'Webflow CMS',
    'Paid Acquisition',
    'Meta Ads',
    'Google Ads',
    'Growth Marketing',
    'Marketing Ops',
  ],
  openGraph: {
    title: 'Micheal Joseph | Growth, SEO & Paid Acquisition Operator',
    description:
      'I help ambitious brands scale paid acquisition, organic search, and full-funnel marketing tied to real revenue.',
    url: SITE_URL,
    siteName: 'Micheal Joseph',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Micheal Joseph | Growth, SEO & Paid Acquisition Operator',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Micheal Joseph | Growth, SEO & Paid Acquisition Operator',
    description:
      'Scaling SEO systems, paid acquisition, and marketing ops for high-growth fintech, SaaS, and real estate brands.',
    images: ['/opengraph-image'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: '/',
    languages: {
      en: '/',
      'x-default': '/',
    },
    types: {
      'application/rss+xml': [
        {
          url: '/rss.xml',
          title: 'Micheal Joseph Playbooks RSS Feed',
        },
      ],
    },
  },
};

const siteGraphJsonLd = getSiteGraphJsonLd();

const themeInitScript = `
(function() {
  try {
    var stored = window.localStorage.getItem('michenzy-theme');
    var theme = (stored === 'light' || stored === 'dark')
      ? stored
      : (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    if (theme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
    document.documentElement.style.colorScheme = theme;
  } catch (e) {
    var fallback = (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
    if (fallback === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
    document.documentElement.style.colorScheme = fallback;
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${inter.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="alternate" type="text/plain" title="LLMs.txt" href="/llms.txt" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(siteGraphJsonLd) }}
        />
      </head>
      <body className="flex min-h-screen flex-col overflow-x-clip">
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
            title="Google Tag Manager"
          />
        </noscript>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-lg"
        >
          Skip to main content
        </a>
        <ThemeProvider>
          <Suspense fallback={null}>
            <GoogleTagManager />
          </Suspense>
          <Header />
          <main id="main-content" className="flex flex-1 flex-col">
            {children}
          </main>
          <Footer />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
