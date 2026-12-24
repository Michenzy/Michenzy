import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { Suspense } from 'react';
import './globals.css';
import Header from '@/components/header';
import Footer from '@/components/footer';
import FirebaseAnalytics from '@/components/firebase-analytics';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/toaster';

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

const siteUrl = 'https://michealj.com';

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0b0e14' },
    { media: '(prefers-color-scheme: light)', color: '#f8fafc' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Micheal Joseph | Growth, SEO & Paid Acquisition Operator',
    template: '%s | Micheal Joseph',
  },
  description:
    'Digital marketing strategist and growth operator. Built 4,000+ SEO pages on Webflow, cut paid CPL by 33.3% across Pan-African fintech, and generated 4,400+ qualified signups and leads.',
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
      '4,000+ SEO pages shipped, -33.3% paid CPL across Pan-African fintech, 4,400+ qualified signups and leads, and accounting-trained ROI rigor.',
    url: siteUrl,
    siteName: 'Micheal Joseph Portfolio',
    images: [
      {
        url: '/assets/me/micheal-joseph-headshot.jpg',
        width: 450,
        height: 450,
        alt: 'Micheal Joseph Headshot',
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
    images: ['/assets/me/micheal-joseph-headshot.jpg'],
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
    canonical: siteUrl,
  },
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Micheal Joseph',
  jobTitle: 'Digital Marketing Strategist & Growth Operator',
  url: siteUrl,
  email: 'mailto:hello@michealj.com',
  image: `${siteUrl}/assets/me/micheal-joseph-headshot.jpg`,
  sameAs: ['https://www.linkedin.com/in/kayodej245'],
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'Lagos State University' },
    { '@type': 'CollegeOrUniversity', name: 'Ekiti State University' },
  ],
  knowsAbout: [
    'SEO Strategy',
    'Webflow CMS',
    'Paid Acquisition',
    'Meta Ads',
    'Google Ads',
    'Content Operations',
    'Google Apps Script',
    'Marketing Analytics',
  ],
};

const themeInitScript = `
(function() {
  try {
    var stored = window.localStorage.getItem('michenzy-theme');
    var theme = (stored === 'light' || stored === 'dark') ? stored : 'dark';
    if (theme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  } catch (e) {
    document.documentElement.classList.add('dark');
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
      className={`dark ${display.variable} ${inter.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="flex min-h-screen flex-col overflow-x-clip">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-lg"
        >
          Skip to main content
        </a>
        <ThemeProvider>
          <Suspense fallback={null}>
            <FirebaseAnalytics />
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
