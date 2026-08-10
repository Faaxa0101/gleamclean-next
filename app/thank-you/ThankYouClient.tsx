"use client";

import { useEffect } from "react";
import Link from "next/link";

/**
 * Client-side thank-you page content.
 * Fires a fallback conversion event in case the form-level dataLayer event
 * was missed (e.g., GTM hadn't fully initialized yet).
 */
export default function ThankYouClient() {
  useEffect(() => {
    if (typeof window !== "undefined" && (window as any).dataLayer) {
      (window as any).dataLayer.push({
        event: "gleamclean_thankyou_pageview",
        page_path: "/thank-you",
      });
    }
  }, []);

  return (
    <section
      style={{ marginTop: "129px", padding: "80px 0", textAlign: "center" }}
    >
      <div style={{ maxWidth: "600px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ fontSize: "56px", marginBottom: "20px" }}>✅</div>
        <h1
          style={{
            color: "#0B1D3A",
            fontSize: "clamp(1.5rem, 3vw, 2rem)",
            fontWeight: 700,
            marginBottom: "12px",
          }}
        >
          Благодарим ви за запитването
        </h1>
        <p style={{ color: "#6B7280", fontSize: "1.05rem", marginBottom: "28px" }}>
          Ще се свържем с вас скоро!
        </p>
        <Link href="/" className="btn-primary btn-lg">
          Към началната страница
        </Link>
      </div>
    </section>
  );
}
