import { analytics } from '@/lib/firebase';
import { logEvent } from 'firebase/analytics';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

const LEAD_VALUES_NGN: Record<string, number> = {
  'Growth & Funnel Audit (₦150k)': 150000,
  'Paid Acquisition (₦350k+/mo)': 350000,
  'SEO & Organic Growth (₦400k+/mo)': 400000,
  'Full-Funnel Management (₦750k+/mo)': 750000,
};

export async function trackLeadConversion({
  focus,
  budget,
  sourcePage,
}: {
  focus: string;
  budget?: string;
  sourcePage: string;
}) {
  const value = LEAD_VALUES_NGN[focus] ?? 0;

  try {
    const analyticsInstance = await analytics;
    if (analyticsInstance) {
      logEvent(analyticsInstance, 'generate_lead', {
        currency: 'NGN',
        value,
        service_focus: focus,
        budget_tier: budget || 'unspecified',
        source_page: sourcePage,
      });
    }
  } catch {
    // Ignore analytics errors when blocked by extensions or privacy tools.
  }

  try {
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
      window.fbq('track', 'Lead', {
        content_name: focus,
        content_category: sourcePage,
        currency: 'NGN',
        value,
      });
    }
  } catch {
    // Ignore Meta Pixel errors when blocked.
  }
}
