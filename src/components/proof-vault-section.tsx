'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import LightboxGallery, { type GalleryImage } from '@/components/lightbox-gallery';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type VaultTab = 'analytics' | 'websites' | 'socials';

const websiteImages: GalleryImage[] = [
  {
    src: '/assets/about/websites/sole-fitness-ng.jpg',
    alt: 'Sole Fitness NG Website',
    caption: 'E-commerce storefront launch delivering ₦5M in initial sales',
  },
  {
    src: '/assets/about/websites/cne-tv-playstore.jpg',
    alt: 'CNETV Playstore Ranking',
    caption: 'Mobile app store optimization & ranking growth',
  },
  {
    src: '/assets/about/websites/cne-tv.jpg',
    alt: 'CNETV Website',
    caption: 'Media platform audience growth & content UX',
  },
  {
    src: '/assets/about/websites/aforjarik-hr-partners.jpg',
    alt: 'Aforjarik HR Partners Website',
    caption: 'B2B brand positioning & lead capture',
  },
];

const socialImages: GalleryImage[] = [
  {
    src: '/assets/about/socials/cnetv-ig.jpg',
    alt: 'CoinNewsExtraTV Instagram',
    caption: 'Instagram community growth & visual consistency',
  },
  {
    src: '/assets/about/socials/cnetv-fb.jpg',
    alt: 'CoinNewsExtraTV Facebook',
    caption: 'Facebook reach & audience engagement',
  },
  {
    src: '/assets/about/socials/cnetv-li.jpg',
    alt: 'CoinNewsExtraTV LinkedIn',
    caption: 'LinkedIn brand authority & media presence',
  },
  {
    src: '/assets/about/socials/afor-ig.jpg',
    alt: 'Aforjarik HR Instagram',
    caption: 'B2B employer branding on Instagram',
  },
  {
    src: '/assets/about/socials/shippack-ig.jpg',
    alt: 'ShipPack Instagram',
    caption: 'Logistics brand storytelling & social acquisition',
  },
  {
    src: '/assets/about/socials/sfn-ig.jpg',
    alt: 'Sole Fitness Nigeria Instagram',
    caption: 'Retail product highlights & fitness community',
  },
  {
    src: '/assets/about/socials/sfn-fb.jpg',
    alt: 'Sole Fitness Nigeria Facebook',
    caption: 'Social campaigns driving storefront inquiries',
  },
  {
    src: '/assets/about/socials/ropay-li.jpg',
    alt: 'roPay LinkedIn Profile',
    caption: 'Fintech thought leadership & LinkedIn growth',
  },
];

const analyticsImages: GalleryImage[] = [
  { src: '/assets/about/analytics/IMG-20250722-WA0010.jpg', alt: 'Analytics trendline graph', caption: 'Trendline performance overview' },
  { src: '/assets/about/analytics/IMG-20250722-WA0011.jpg', alt: 'Weekly acquisition report', caption: 'Weekly acquisition & engagement report' },
  { src: '/assets/about/analytics/IMG-20250722-WA0027.jpg', alt: 'Mobile app analytics', caption: 'Mobile app user growth metrics' },
  { src: '/assets/about/analytics/IMG-20250722-WA0015.jpg', alt: 'Executive analytics overview', caption: 'Executive dashboard summary' },
  { src: '/assets/about/analytics/IMG-20250722-WA0034.jpg', alt: 'Traffic source report', caption: 'Channel attribution & traffic breakdown' },
  { src: '/assets/about/analytics/IMG-20250722-WA0035.jpg', alt: 'Leads campaign report', caption: 'Paid acquisition lead generation results' },
  { src: '/assets/about/analytics/IMG-20250722-WA0036.jpg', alt: 'Organic keyword rankings', caption: 'Organic search keyword rankings' },
  { src: '/assets/about/analytics/IMG-20250722-WA0037.jpg', alt: 'Budget ROI report', caption: 'Budget allocation & ROI summary' },
  { src: '/assets/about/analytics/IMG-20250722-WA0030.jpg', alt: 'Mobile dashboard monitoring', caption: 'Mobile UI dark mode analytics' },
  { src: '/assets/about/analytics/IMG-20250722-WA0032.jpg', alt: 'Content feed insights', caption: 'Mobile app feed analytics' },
  { src: '/assets/about/analytics/IMG-20250722-WA0039.jpg', alt: 'Traffic referral details', caption: 'Detailed session & referral performance' },
  { src: '/assets/about/analytics/IMG-20250722-WA0040.jpg', alt: 'Retention benchmarks', caption: 'User engagement stats' },
  { src: '/assets/about/analytics/IMG-20250722-WA0033.jpg', alt: 'Mobile campaign snapshot', caption: 'Campaign summary & conversion metrics' },
  { src: '/assets/about/analytics/IMG-20250722-WA0041.jpg', alt: 'App install telemetry', caption: 'Mobile app statistics' },
  { src: '/assets/about/analytics/IMG-20250722-WA0028.jpg', alt: 'Revenue & cost statement', caption: 'Detailed financial statement' },
  { src: '/assets/about/analytics/IMG-20250722-WA0029.jpg', alt: 'Multi-month growth trajectory', caption: 'Long-term performance chart' },
  { src: '/assets/about/analytics/IMG-20250722-WA0038.jpg', alt: 'Mobile engagement breakdown', caption: 'Mobile interaction details' },
  { src: '/assets/about/analytics/IMG-20250722-WA0031.jpg', alt: 'Audience segmentation snapshot', caption: 'User data dark mode' },
  { src: '/assets/about/analytics/IMG-20250722-WA0042.jpg', alt: 'Channel engagement comparison', caption: 'Engagement insights view' },
  { src: '/assets/about/analytics/IMG-20250722-WA0043.jpg', alt: 'Active user cohort breakdown', caption: 'Audience performance report' },
];

const vaultTabs: { id: VaultTab; label: string; images: GalleryImage[]; aspect: string; grid: string }[] = [
  {
    id: 'analytics',
    label: 'Analytics Dashboards',
    images: analyticsImages,
    aspect: 'aspect-[3/2]',
    grid: 'grid-cols-2 md:grid-cols-3 gap-4 lg:gap-5',
  },
  {
    id: 'websites',
    label: 'Web & Apps',
    images: websiteImages,
    aspect: 'aspect-[4/3]',
    grid: 'grid-cols-1 sm:grid-cols-2 gap-5',
  },
  {
    id: 'socials',
    label: 'Social Ecosystems',
    images: socialImages,
    aspect: 'aspect-[3/4]',
    grid: 'grid-cols-2 md:grid-cols-4 gap-4 lg:gap-5',
  },
];

export default function ProofVaultSection() {
  const [activeTab, setActiveTab] = useState<VaultTab>('analytics');
  const [expanded, setExpanded] = useState(false);

  const currentTab =
    vaultTabs.find((tab) => tab.id === activeTab) ?? vaultTabs[0];
  const canExpand = currentTab.images.length > 6;
  const visibleImages =
    expanded || !canExpand ? currentTab.images : currentTab.images.slice(0, 6);

  return (
    <section
      id="proof-vault"
      className="w-full scroll-mt-20 border-b border-border/60 bg-card/25 py-16 md:py-24"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-2.5">
            <span className="inline-flex items-center rounded-full border border-gold/35 bg-gold/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
              Visual Evidence
            </span>
            <h2 className="font-headline text-3xl font-extrabold tracking-tight sm:text-4xl">
              Curated Proof Vault
            </h2>
            <p className="text-sm text-muted-foreground sm:text-base">
              Selected dashboard snapshots, launched websites, and social
              ecosystems. Showing highlights first so you can scan quickly.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Proof vault categories"
            className="flex flex-wrap gap-2"
          >
            {vaultTabs.map((tab) => {
              const active = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setExpanded(false);
                  }}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold transition-all',
                    active
                      ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                      : 'border-border/70 bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground'
                  )}
                >
                  <span>{tab.label}</span>
                  <span
                    className={cn(
                      'rounded-full px-1.5 py-0.5 font-mono text-[10px]',
                      active
                        ? 'bg-black/20 text-primary-foreground'
                        : 'bg-muted text-muted-foreground'
                    )}
                  >
                    {tab.images.length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10">
          <LightboxGallery
            key={`${activeTab}-${expanded}`}
            images={visibleImages}
            gridClassName={currentTab.grid}
            itemAspectClassName={currentTab.aspect}
            modalAspectClassName="aspect-[4/3]"
            sizes="(max-width: 768px) 50vw, 33vw"
          />
        </div>

        {canExpand && (
          <div className="mt-8 flex justify-center">
            <Button
              type="button"
              variant="outline"
              className="rounded-full bg-card px-6"
              onClick={() => setExpanded((prev) => !prev)}
            >
              {expanded ? (
                <>
                  Show Highlights Only
                  <ChevronUp className="h-4 w-4" />
                </>
              ) : (
                <>
                  View Full Archive ({currentTab.images.length})
                  <ChevronDown className="h-4 w-4" />
                </>
              )}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
