"use client";

import { useEffect, useState, useCallback } from "react";

const CONSENT_KEY = "cookie-consent";
// accepted | rejected | necessary | null (unset)

/**
 * GoogleConsent — manages Google Consent Mode v2 consent state.
 *
 * Key design decisions:
 *  1. Consent defaults are set to 'denied' + wait_for_update in a blocking
 *     <script> in <head> (layout.tsx), BEFORE the GTM snippet.
 *  2. GTM loads immediately for all users via the standard snippet in <head>.
 *     Consent Mode v2 ensures tags fire in cookieless mode until consent is
 *     granted.
 *  3. Consent updates use dataLayer.push(["consent","update",{...}]) array
 *     syntax, bypassing window.gtag entirely — avoids the gtag reference race
 *     when GTM replaces window.gtag during initialization.
 *  4. bfcache (back/forward cache) is handled via the pageshow event.
 *  5. Consent withdrawal: other components can dispatch
 *     gleamclean:show-consent to re-display the banner.
 */
export default function GoogleConsent() {
  const [bannerVisible, setBannerVisible] = useState(false);

  // ---------- push consent update via dataLayer array syntax ----------
  // Using dl.push(["consent","update",{...}]) instead of window.gtag(...)
  // because it works regardless of whether GTM has finished replacing
  // window.gtag. The dataLayer queue replays events when GTM initializes.
  // The update is pushed to BOTH layers: the shared dataLayer (GTM) and
  // the dedicated adsDataLayer (direct Google Ads gtag.js).
  const pushConsentUpdate = useCallback(
    (grants: Record<string, string>) => {
      const dl = (window as any).dataLayer;
      if (dl && Array.isArray(dl)) {
        dl.push(["consent", "update", grants]);
      }
      const adsGtag = (window as any).gtag_ads;
      if (typeof adsGtag === "function") {
        adsGtag("consent", "update", grants);
      }
    },
    []
  );

  // ---------- full grant for accepted consent ----------
  const grantAll = useCallback(() => {
    pushConsentUpdate({
      ad_storage: "granted",
      ad_user_data: "granted",
      ad_personalization: "granted",
      analytics_storage: "granted",
      functionality_storage: "granted",
      personalization_storage: "granted",
      security_storage: "granted",
    });
  }, [pushConsentUpdate]);

  // ---------- explicit deny for rejected/withdrawn consent ----------
  // GDPR Art. 7(3): withdrawing consent must take effect immediately, not
  // on next page load. If the user previously accepted and now rejects,
  // Google tags still hold granted state in-memory — this pushes the denied
  // update so they stop using granted signals right away.
  const denyAll = useCallback(() => {
    pushConsentUpdate({
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "denied",
      functionality_storage: "denied",
      personalization_storage: "denied",
      security_storage: "granted",
    });
  }, [pushConsentUpdate]);

  // ---------- handle consent choice ----------
  const handleConsentChange = useCallback(
    (choice: string) => {
      localStorage.setItem(CONSENT_KEY, choice);
      setBannerVisible(false);

      if (choice === "accepted") {
        // GTM is already loaded from the <head> snippet — we just need to
        // push the consent update granting all permissions.
        grantAll();
      } else {
        // Rejected/necessary: push an explicit denied update so a previous
        // grant is revoked immediately (GDPR Art. 7(3)), not on next load.
        denyAll();
      }

      // Notify other components (e.g. GclidStore) that consent changed so
      // they can act on it — a user accepting consent mid-session must
      // trigger the same capture logic as one who arrives with consent set.
      // NOTE: use a distinct event name — "gleamclean:consent" is the INPUT
      // event this component listens to; dispatching it would re-trigger
      // handleConsentChange in a loop.
      window.dispatchEvent(
        new CustomEvent("gleamclean:consent-changed", { detail: choice })
      );
    },
    [grantAll]
  );

  // ---------- mount: check saved preference ----------
  useEffect(() => {
    const saved = localStorage.getItem(CONSENT_KEY);
    if (saved === "accepted") {
      // GTM loads from <head> before this effect runs, so the dataLayer
      // queue replays this consent update to GTM when it initializes.
      grantAll();
    } else if (!saved) {
      setBannerVisible(true);
    }
  }, [grantAll]);

  // ---------- bfcache (back/forward cache) handler ----------
  useEffect(() => {
    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        // Page restored from bfcache — re-push consent if previously accepted
        const saved = localStorage.getItem(CONSENT_KEY);
        if (saved === "accepted") {
          grantAll();
        }
      }
    };
    window.addEventListener("pageshow", handlePageShow);
    return () => window.removeEventListener("pageshow", handlePageShow);
  }, [grantAll]);

  // ---------- consent withdrawal: listen for external show-consent requests ----------
  useEffect(() => {
    const onShowConsent = () => {
      setBannerVisible(true);
    };
    window.addEventListener("gleamclean:show-consent", onShowConsent);
    return () =>
      window.removeEventListener("gleamclean:show-consent", onShowConsent);
  }, []);

  // ---------- listen for external consent changes (programmatic consent from other components) ----------
  useEffect(() => {
    const onConsentChanged = (e: Event) => {
      const choice = (e as CustomEvent).detail;
      if (choice) handleConsentChange(choice);
    };
    window.addEventListener("gleamclean:consent", onConsentChanged);
    return () =>
      window.removeEventListener("gleamclean:consent", onConsentChanged);
  }, [handleConsentChange]);

  if (!bannerVisible) return null;

  return <CookieBannerUI onConsent={handleConsentChange} />;
}

// ============================================================================
// Cookie Banner UI
// ============================================================================

function CookieBannerUI({
  onConsent,
}: {
  onConsent: (choice: string) => void;
}) {
  const [showSettings, setShowSettings] = useState(false);

  return (
    <>
      {/* Backdrop — closes banner on click (reject) */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9998,
          background: "rgba(0,0,0,0.4)",
        }}
        onClick={() => onConsent("rejected")}
      />

      {/* Banner */}
      <div
        style={{
          position: "fixed",
          bottom: "0",
          left: "0",
          right: "0",
          zIndex: 9999,
          background: "#FFFFFF",
          color: "#0B1D3A",
          padding: "24px",
          boxShadow: "0 -4px 24px rgba(0,0,0,0.15)",
          paddingBottom: "max(24px, env(safe-area-inset-bottom))",
        }}
      >
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          {!showSettings ? (
            <>
              <h3
                style={{
                  margin: "0 0 8px",
                  fontSize: "1.1rem",
                  fontWeight: 700,
                  color: "#0B1D3A",
                }}
              >
                🍪 Ние използваме бисквитки
              </h3>
              <p
                style={{
                  margin: "0 0 16px",
                  fontSize: "0.85rem",
                  color: "#4B5563",
                  lineHeight: 1.5,
                }}
              >
                Използваме бисквитки за анализ на трафика, реклама и
                подобряване на изживяването ви. С вашето съгласие Google
                Analytics и Google Ads могат да обработват данни за
                персонализиране на съдържание и реклами. Можете да промените
                решението си по всяко време. Научете повече в нашата{" "}
                <a
                  href="/biskvitki"
                  style={{
                    color: "#1344B8",
                    textDecoration: "underline",
                  }}
                >
                  Политика за бисквитки
                </a>
                .
              </p>
              <div
                style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}
              >
                <button
                  onClick={() => onConsent("accepted")}
                  style={{
                    padding: "12px 20px",
                    background: "#1A7A4C",
                    color: "#FFFFFF",
                    border: "none",
                    borderRadius: "10px",
                    fontWeight: 600,
                    fontSize: "0.9rem",
                    cursor: "pointer",
                    flex: "1",
                    minWidth: "120px",
                  }}
                >
                  Приемам всички
                </button>
                <button
                  onClick={() => onConsent("rejected")}
                  style={{
                    padding: "12px 20px",
                    background: "#F3F4F6",
                    color: "#4B5563",
                    border: "1px solid #D1D5DB",
                    borderRadius: "10px",
                    fontWeight: 600,
                    fontSize: "0.9rem",
                    cursor: "pointer",
                    flex: "1",
                    minWidth: "120px",
                  }}
                >
                  Отказвам
                </button>
                <button
                  onClick={() => setShowSettings(true)}
                  style={{
                    padding: "12px 16px",
                    background: "transparent",
                    color: "#1344B8",
                    border: "none",
                    borderRadius: "10px",
                    fontWeight: 600,
                    fontSize: "0.85rem",
                    cursor: "pointer",
                    textDecoration: "underline",
                    whiteSpace: "nowrap",
                  }}
                >
                  Настройки
                </button>
              </div>
            </>
          ) : (
            <>
              <h3
                style={{
                  margin: "0 0 4px",
                  fontSize: "1.1rem",
                  fontWeight: 700,
                  color: "#0B1D3A",
                }}
              >
                Настройки на бисквитките
              </h3>
              <p
                style={{
                  margin: "0 0 16px",
                  fontSize: "0.8rem",
                  color: "#6B7280",
                }}
              >
                Изберете кои бисквитки да бъдат активирани.
              </p>

              {/* Necessary — always on */}
              <div
                style={{
                  marginBottom: "12px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <div>
                  <strong style={{ fontSize: "0.9rem", color: "#0B1D3A" }}>
                    Задължителни
                  </strong>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "0.75rem",
                      color: "#9CA3AF",
                    }}
                  >
                    Необходими за функционирането на сайта. Винаги активни.
                  </p>
                </div>
                <span
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    color: "#1A7A4C",
                    background: "#E6F4EC",
                    padding: "4px 10px",
                    borderRadius: "9999px",
                    whiteSpace: "nowrap",
                  }}
                >
                  Винаги ✓
                </span>
              </div>

              {/* Analytics */}
              <div
                style={{
                  marginBottom: "12px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <div>
                  <strong style={{ fontSize: "0.9rem", color: "#0B1D3A" }}>
                    Анализ
                  </strong>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "0.75rem",
                      color: "#9CA3AF",
                    }}
                  >
                    Google Analytics — помага ни да разберем как се използва
                    сайтът.
                  </p>
                </div>
                <span
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    color: "#9CA3AF",
                    background: "#F3F4F6",
                    padding: "4px 10px",
                    borderRadius: "9999px",
                    whiteSpace: "nowrap",
                  }}
                >
                  Само с приемане
                </span>
              </div>

              {/* Marketing */}
              <div
                style={{
                  marginBottom: "16px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <div>
                  <strong style={{ fontSize: "0.9rem", color: "#0B1D3A" }}>
                    Маркетинг и реклама
                  </strong>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "0.75rem",
                      color: "#9CA3AF",
                    }}
                  >
                    Google Ads, ремаркетинг — за персонализирани реклами.
                  </p>
                </div>
                <span
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    color: "#9CA3AF",
                    background: "#F3F4F6",
                    padding: "4px 10px",
                    borderRadius: "9999px",
                    whiteSpace: "nowrap",
                  }}
                >
                  Само с приемане
                </span>
              </div>

              <div
                style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}
              >
                <button
                  onClick={() => onConsent("accepted")}
                  style={{
                    padding: "12px 20px",
                    background: "#1A7A4C",
                    color: "#FFFFFF",
                    border: "none",
                    borderRadius: "10px",
                    fontWeight: 600,
                    fontSize: "0.9rem",
                    cursor: "pointer",
                    flex: "1",
                    minWidth: "120px",
                  }}
                >
                  Приемам всички
                </button>
                <button
                  onClick={() => onConsent("necessary")}
                  style={{
                    padding: "12px 20px",
                    background: "#F3F4F6",
                    color: "#4B5563",
                    border: "1px solid #D1D5DB",
                    borderRadius: "10px",
                    fontWeight: 600,
                    fontSize: "0.9rem",
                    cursor: "pointer",
                    flex: "1",
                    minWidth: "120px",
                  }}
                >
                  Само задължителни
                </button>
                <button
                  onClick={() => setShowSettings(false)}
                  style={{
                    padding: "12px 16px",
                    background: "transparent",
                    color: "#1344B8",
                    border: "none",
                    fontSize: "0.85rem",
                    cursor: "pointer",
                    textDecoration: "underline",
                    whiteSpace: "nowrap",
                  }}
                >
                  ← Назад
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
