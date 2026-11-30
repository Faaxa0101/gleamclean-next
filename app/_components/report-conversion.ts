/**
 * reportLeadConversion — fires the Google Ads "Form submit (website)" conversion
 * on successful form submissions (contact form, calculators, mobile CTA).
 *
 * Uses gtag_ads (the dedicated adsDataLayer instance from layout.tsx) — NOT
 * window.gtag, because GTM replaces window.gtag/dataLayer and swallows
 * commands sent through the shared layer. Under Consent Mode v2 Google
 * records it as a modeled conversion when consent is denied.
 */
const LEAD_CONVERSION_ID = "AW-17723931278/DEESCKensbQdEI71toNC";

export function reportLeadConversion(): void {
  if (typeof window === "undefined") return;
  const gtagAds = (window as any).gtag_ads;
  if (typeof gtagAds === "function") {
    gtagAds("event", "conversion", {
      send_to: LEAD_CONVERSION_ID,
      value: 1.0,
      currency: "EUR",
    });
  }
}
