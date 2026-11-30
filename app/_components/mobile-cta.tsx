"use client";

import { useState } from "react";
import { reportLeadConversion } from "./report-conversion";
import { createPortal } from "react-dom";

export default function MobileCTA() {
  const [open, setOpen] = useState(false);
  const [sqm, setSqm] = useState("");
  const [type, setType] = useState("osnovno");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const rates: Record<string, number> = { osnovno: 3, dalboko: 5, "sled-remont": 5 };
  const rate = rates[type] || 3;
  const total = sqm ? parseFloat(sqm) * rate : 0;

  const handleSubmit = async () => {
    if (!name || !phone || !sqm) return;
    setLoading(true);
    const typeLabels: Record<string, string> = {
      osnovno: "Основно почистване",
      dalboko: "Дълбоко почистване",
      "sled-remont": "Почистване след ремонт",
    };
    try {
      await fetch("/api/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name, phone, sqm,
          type: typeLabels[type],
          total: `${total.toFixed(0)}€`,
          formType: "calculator",
        }),
      });
    } catch {}
    // Push the conversion event — previously the mobile CTA path fired NO
    // analytics event at all, making the dominant mobile path invisible to
    // GTM/Google Ads.
    if (typeof window !== "undefined" && (window as any).dataLayer) {
      (window as any).dataLayer.push({
        event: "gleamclean_conversion",
        conversion_type: "calculator",
      });
      reportLeadConversion();
    }
    setSent(true);
  };

  return (
    <>
      <div className="mobile-cta-bar">
        <a href="tel:0889544664" className="mobile-cta-call">
          <i className="ph ph-phone" />
          Обадете се
        </a>
        <button className="mobile-cta-quote" onClick={() => setOpen(true)} type="button">
          <i className="ph ph-file-text" />
          Запитване
        </button>
      </div>

      {open && typeof document !== "undefined" && createPortal(
        <div style={{ position: "fixed", inset: 0, zIndex: 9999, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
          <div onClick={() => setOpen(false)} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)" }} />
          <div style={{
            position: "relative", background: "#FFFFFF", borderRadius: "20px 20px 0 0",
            padding: "clamp(20px, 4vw, 28px) clamp(16px, 3vw, 20px)", maxWidth: "500px", width: "100%", maxHeight: "85dvh",
            overflow: "auto", paddingBottom: "max(28px, env(safe-area-inset-bottom))",
          }}>
            <button onClick={() => setOpen(false)} type="button"
              style={{ position: "absolute", top: "16px", right: "16px", width: "36px", height: "36px",
                borderRadius: "50%", border: "none", background: "#F3F4F6", cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", color: "#6B7280" }}>
              ✕
            </button>

            {!sent ? (
              <>
                <h3 style={{ fontSize: "1.2rem", fontWeight: 700, color: "#0B1D3A", marginBottom: "4px" }}>
                  <i className="ph ph-calculator" style={{ marginRight: "8px", color: "#1344B8" }} />
                  Бързо запитване
                </h3>
                <p style={{ color: "#6B7280", fontSize: "0.85rem", marginBottom: "20px" }}>Попълнете за ориентировъчна цена</p>

                <div style={{ marginBottom: "14px" }}>
                  <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "#0B1D3A", marginBottom: "6px" }}>Вид услуга</label>
                  <select value={type} onChange={(e) => setType(e.target.value)}
                    style={{ width: "100%", padding: "12px 14px", border: "1px solid #D1D5DB", borderRadius: "10px", fontSize: "0.95rem", color: "#0B1D3A", background: "#FFFFFF" }}>
                    <option value="osnovno">Основно почистване, от 3€/кв</option>
                    <option value="dalboko">Дълбоко почистване, от 5€/кв</option>
                    <option value="sled-remont">След ремонт, от 5€/кв</option>
                  </select>
                </div>

                <div style={{ marginBottom: "14px" }}>
                  <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "#0B1D3A", marginBottom: "6px" }}>Квадратура (кв.м)</label>
                  <input type="number" value={sqm} onChange={(e) => setSqm(e.target.value)} placeholder="Напр. 60"
                    style={{ width: "100%", padding: "12px 14px", border: "1px solid #D1D5DB", borderRadius: "10px", fontSize: "0.95rem", color: "#0B1D3A" }} />
                </div>

                {sqm && (
                  <div style={{ background: "#1344B8", borderRadius: "12px", padding: "14px", textAlign: "center", marginBottom: "14px" }}>
                    <div style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.7)" }}>Ориентировъчна цена</div>
                    <div style={{ fontFamily: "Chillax, serif", fontSize: "1.5rem", fontWeight: 700, color: "#FFFFFF" }}>{total.toFixed(0)}€</div>
                  </div>
                )}

                <div style={{ borderTop: "1px solid #E5E7EB", paddingTop: "14px" }}>
                  <p style={{ fontWeight: 600, color: "#0B1D3A", fontSize: "0.9rem", marginBottom: "10px" }}>Данни за контакт</p>
                  <input type="text" placeholder="Вашето име" value={name} onChange={(e) => setName(e.target.value)}
                    style={{ width: "100%", padding: "12px 14px", border: "1px solid #D1D5DB", borderRadius: "10px", fontSize: "0.95rem", color: "#0B1D3A", marginBottom: "10px" }} />
                  <input type="tel" placeholder="Телефон за връзка" value={phone} onChange={(e) => setPhone(e.target.value)}
                    style={{ width: "100%", padding: "12px 14px", border: "1px solid #D1D5DB", borderRadius: "10px", fontSize: "0.95rem", color: "#0B1D3A", marginBottom: "14px" }} />
                  <button onClick={handleSubmit} disabled={!name || !phone || !sqm}
                    style={{ width: "100%", padding: "14px", background: name && phone && sqm ? "#1A7A4C" : "#D1D5DB",
                      color: "#FFFFFF", border: "none", borderRadius: "10px", fontWeight: 700, fontSize: "1rem",
                      cursor: name && phone && sqm ? "pointer" : "not-allowed" }}>
                    <i className="ph ph-paper-plane-tilt" style={{ marginRight: "8px" }} />
                    Изпрати запитване
                  </button>
                  <p style={{ fontSize: "0.75rem", color: "#9CA3AF", textAlign: "center", marginTop: "10px" }}>
                    Ще се свържем с вас до 1 час. Цените са ориентировъчни. Заяви безплатен оглед и получи индивидуална оферта
                  </p>
                </div>
              </>
            ) : (
              <div style={{ textAlign: "center", padding: "32px 0" }}>
                <div style={{ fontSize: "48px", marginBottom: "16px" }}>✅</div>
                <p style={{ color: "#1A7A4C", fontWeight: 700, fontSize: "1.1rem", marginBottom: "8px" }}>Изпратено успешно!</p>
                <p style={{ color: "#6B7280", fontSize: "0.9rem", marginBottom: "20px" }}>Ще се свържем с вас до 1 час.</p>
                <button onClick={() => setOpen(false)}
                  style={{ padding: "12px 28px", background: "#1344B8", color: "#FFFFFF", border: "none", borderRadius: "9999px", fontWeight: 600, cursor: "pointer" }}>
                  Затвори
                </button>
              </div>
            )}
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
