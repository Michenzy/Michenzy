'use client';

import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { analytics } from '@/lib/firebase';
import { logEvent } from 'firebase/analytics';

export default function FirebaseAnalytics() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    let active = true;

    const trackPageView = async () => {
      try {
        const analyticsInstance = await analytics;
        if (analyticsInstance && active) {
          const query = searchParams.toString();
          const url = query ? `${pathname}?${query}` : pathname;
          logEvent(analyticsInstance, 'page_view', {
            page_path: url,
          });
        }
      } catch {
        // Ignore analytics initialization errors in blocked environments
      }
    };

    trackPageView();

    return () => {
      active = false;
    };
  }, [pathname, searchParams]);

  return null;
}
