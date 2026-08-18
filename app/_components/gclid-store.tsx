"use client";

import { useEffect, useRef } from "react";

/**
 * GclidStore — captures Google Click IDs and ad parameters from the URL and
 * stores them as first-party cookies so they survive Next.js client-side
 * navigations.
 *
 * Google Ads appends these query params to landing-page URLs:
 *   gclid      — Google Ads click ID (search, shopping, display)
 *   gbraid     — GBraid click ID (cross-network, iOS)
 *   wbraid     — WBraid click ID (web-to-app, iOS)
 *   gad_source — ad source identifier
 *   gclsrc     — click source (e.g. "aw.ds" = Ads Data Source)
 *
 * These cookies are only set when the user has explicitly accepted cookies.
 * Without consent, no ad-related identifiers are stored — this is a GDPR
 * requirement confirmed by the Google Ads audit.
 *
 * Note: Google's built-in Conversion Linker tag (in GTM) also handles
 * gclid/gbraid passthrough via its own cookies (_gcl_aw, _gcl_dc, _gcl_gb).
 * These custom _gc_* cookies serve as a supplementary earlier capture before
 * GTM fully initializes, pushed to dataLayer for immediate tag access.
 */

const COOKIE_TTL_DAYS = 90;

function setCookie(name: string, value: string, days: number) {
  if (!value) return;
  const expires = new Date();
  expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${encodeURIComponent(value)};path=/;expires=${expires.toUTCString()};SameSite=Lax;Secure`;
}

/**
 * Parse the current URL and capture known Google click parameters.
 * Only runs when the user has accepted cookies.
 */
function captureClickParams(): void {
  const params = new URLSearchParams(window.location.search);
  const clickParams: { name: string; cookieName: string }[] = [
    { name: "gclid", cookieName: "_gc_gclid" },
    { name: "gbraid", cookieName: "_gc_gbraid" },
    { name: "wbraid", cookieName: "_gc_wbraid" },
    { name: "gad_source", cookieName: "_gc_gad_source" },
  ];

  let hasClickParam = false;

  for (const { name, cookieName } of clickParams) {
    const value = params.get(name);
    if (value) {
      setCookie(cookieName, value, COOKIE_TTL_DAYS);
      hasClickParam = true;
    }
  }

  // Push to dataLayer so GTM has immediate access (before any cookie reads)
  if (hasClickParam && (window as any).dataLayer) {
    (window as any).dataLayer.push({
      event: "gleamclean_click_params",
      gclid: params.get("gclid") || "",
      gbraid: params.get("gbraid") || "",
      wbraid: params.get("wbraid") || "",
      gad_source: params.get("gad_source") || "",
      page_location: window.location.href,
      page_referrer: document.referrer,
    });
  }
}

const CONSENT_KEY = "cookie-consent";

export default function GclidStore() {
  // Capture at most once per page load — the consent-changed listener can
  // fire repeatedly (user re-opens the banner and re-accepts), which would
  // otherwise push duplicate gleamclean_click_params events and double-count.
  const captured = useRef(false);

  useEffect(() => {
    // Only process click params if user has accepted cookies
    const consent = localStorage.getItem(CONSENT_KEY);
    if (consent !== "accepted") return;

    const qs = window.location.search;
    const hasClickParam =
      qs.includes("gclid") ||
      qs.includes("gbraid") ||
      qs.includes("wbraid") ||
      qs.includes("gad_source");

    // Also check document.referrer as a fallback — if gclid was stripped
    // from the URL by a redirect, the referrer still indicates an ad click
    const fromAdClick =
      document.referrer.includes("googleadservices") ||
      document.referrer.includes("google.com/aclk");

    if (hasClickParam) {
      captured.current = true;
      captureClickParams();
    } else if (fromAdClick) {
      // gclid may have been stripped — still capture what we can
      const leftoverParams = new URLSearchParams(window.location.search);
      if ((window as any).dataLayer) {
        (window as any).dataLayer.push({
          event: "gleamclean_click_params",
          gclid: leftoverParams.get("gclid") || "",
          gbraid: leftoverParams.get("gbraid") || "",
          wbraid: leftoverParams.get("wbraid") || "",
          gad_source: leftoverParams.get("gad_source") || "",
          page_location: window.location.href,
          page_referrer: document.referrer,
        });
      }
    }
  }, []);

  // Consent may arrive AFTER mount (user lands from an ad click with gclid
  // in the URL, banner shows, user accepts). Re-run the capture when
  // consent is granted mid-session — otherwise that gclid is lost.
  // The captured ref prevents duplicate captures on repeated re-accepts.
  useEffect(() => {
    const onConsentChanged = (e: Event) => {
      const choice = (e as CustomEvent).detail;
      if (choice !== "accepted") return;
      if (captured.current) return;
      if (window.location.search) {
        captured.current = true;
        captureClickParams();
      }
    };
    window.addEventListener("gleamclean:consent-changed", onConsentChanged);
    return () =>
      window.removeEventListener("gleamclean:consent-changed", onConsentChanged);
  }, []);

  return null;
}
