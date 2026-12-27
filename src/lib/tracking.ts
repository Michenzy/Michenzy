export const GTM_ID = (
  process.env.NEXT_PUBLIC_GTM_ID?.trim() || 'GTM-M722CM9P'
).replace(/[^A-Za-z0-9-]/g, '');

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

const LEAD_VALUES_NGN: Record<string, number> = {
  'Growth & Funnel Audit (₦150k)': 150000,
  'Paid Acquisition (₦350k+/mo)': 350000,
  'SEO & Organic Growth (₦400k+/mo)': 400000,
  'Full-Funnel Management (₦750k+/mo)': 750000,
};

export function trackLeadConversion({
  focus,
  budget,
  sourcePage,
}: {
  focus: string;
  budget?: string;
  sourcePage: string;
}) {
  if (typeof window === 'undefined') return;

  const value = LEAD_VALUES_NGN[focus] ?? 0;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'generate_lead',
    currency: 'NGN',
    value,
    service_focus: focus,
    budget_tier: budget || 'unspecified',
    source_page: sourcePage,
  });
}
