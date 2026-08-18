"use client";

import { useEffect } from "react";

const CALL_CONVERSION_ID = "AW-17723931278/xmDECIXixeIcEI71toNC";

/**
 * CallTracking — fires the Google Ads "Website Calls" conversion whenever a
 * tel: link is clicked anywhere on the page.
 *
 * Global capture-phase listener instead of per-link onclick attributes:
 * works with server components, raw HTML (blog content) and any future
 * tel: links without touching each one. Conversion is sent via the direct
 * gtag.js instance configured in layout.tsx (AW-17723931278); under Consent
 * Mode v2 Google records it as a modeled conversion when consent is denied.
 */
export default function CallTracking() {
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (!target?.closest) return;
      const link = target.closest('a[href^="tel:"]');
      if (!link) return;

      const gtag = (window as any).gtag;
      if (typeof gtag === "function") {
        gtag("event", "conversion", { send_to: CALL_CONVERSION_ID });
      }
    };

    // Capture phase so the event is seen even if other handlers stop propagation
    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  return null;
}
