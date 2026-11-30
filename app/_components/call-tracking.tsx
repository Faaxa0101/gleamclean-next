"use client";

import { useEffect } from "react";

const CALL_CONVERSION_ID = "AW-17723931278/hIJnCNiw4u8cEI71toNC";

/**
 * CallTracking — fires the Google Ads "Calls from website visits" conversion
 * whenever a tel: link is clicked anywhere on the page.
 *
 * Global capture-phase listener instead of per-link onclick attributes:
 * works with server components, raw HTML (blog content) and any future
 * tel: links without touching each one. Conversion is sent via gtag_ads
 * (the dedicated adsDataLayer instance configured in layout.tsx) — NOT
 * window.gtag, because GTM replaces window.gtag/dataLayer when it loads
 * and swallows commands sent through the shared layer. Under Consent Mode
 * v2 Google records it as a modeled conversion when consent is denied.
 */
export default function CallTracking() {
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (!target?.closest) return;
      const link = target.closest('a[href^="tel:"]');
      if (!link) return;

      const gtagAds = (window as any).gtag_ads;
      if (typeof gtagAds === "function") {
        gtagAds("event", "conversion", {
          send_to: CALL_CONVERSION_ID,
          value: 1.0,
          currency: "EUR",
        });
      }
    };

    // Capture phase so the event is seen even if other handlers stop propagation
    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  return null;
}
