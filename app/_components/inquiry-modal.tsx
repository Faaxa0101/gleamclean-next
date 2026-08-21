"use client";

import { useState } from "react";
import { reportLeadConversion } from "./report-conversion";
import { useRouter } from "next/navigation";

export default function InquiryModal({ label = "Направете запитване" }: { label?: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [sqm, setSqm] = useState("");
  const [type, setType] = useState("osnovno");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const rates: Record<string, number> = { osnovno: 3, dalboko: 5, "sled-remont": 4 };
  const rate = rates[type] || 3;
  const total = sqm ? parseFloat(sqm) * rate : 0;

  const typeLabels: Record<string, string> = {
    osnovno: "Основно почистване",
    dalboko: "Дълбоко почистване",
    "sled-remont": "Почистване след ремонт",
  };

  const handleSubmit = async () => {
    if (!name || !phone || !sqm) return;
    if (phone.replace(/\D/g, "").length < 10) return;
    try {
      const res = await fetch("/api/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email: "", type: typeLabels[type], extra: `Квадратура: ${sqm}кв.м, Ориентировъчна цена: ${total.toFixed(0)}€`, formType: "inquiry" }),
      });
      if (!res.ok) throw new Error("Email failed");
      if (typeof window !== "undefined" && (window as any).dataLayer) {
        (window as any).dataLayer.push({
          event: "gleamclean_conversion",
          conversion_type: "inquiry_modal",
        });
        reportLeadConversion();
      }
      router.push("/thank-you");
    } catch {
      // error handled silently in modal context
    }
  };

  return (
    <>
      <button onClick={() => setOpen(true)} type="button" className="btn-secondary btn-lg" style={{ background: "#1A7A4C", borderColor: "#1A7A4C", color: "#FFFFFF" }}>
        Направете запитване
      </button>

      {open && (
        <div style={{ position: "fixed", inset: 0, zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center", padding: "16px" }}>
          <div onClick={() => setOpen(false)} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)" }} />
          <div style={{
            position: "relative", background: "#FFFFFF", borderRadius: "20px", padding: "32px 28px",
            maxWidth: "500px", width: "100%", maxHeight: "90vh", overflow: "auto", boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
          }}>
            <button onClick={() => setOpen(false)} type="button"
              style={{ position: "absolute", top: "16px", right: "16px", width: "36px", height: "36px",
                borderRadius: "50%", border: "none", background: "#F3F4F6", cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", color: "#6B7280" }}>
              ✕
            </button>

            <h3 style={{ fontSize: "1.3rem", fontWeight: 700, color: "#0B1D3A", marginBottom: "4px" }}>
              <i className="ph ph-calculator" style={{ marginRight: "8px", color: "#1344B8" }} />
              Бързо запитване
            </h3>
            <p style={{ color: "#6B7280", fontSize: "0.9rem", marginBottom: "20px" }}>Попълнете за ориентировъчна цена и ние ще се свържем с вас до 1 час.</p>

            <div style={{ marginBottom: "14px" }}>
              <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "#0B1D3A", marginBottom: "6px" }}>Вид услуга</label>
              <select value={type} onChange={(e) => setType(e.target.value)}
                style={{ width: "100%", padding: "12px 14px", border: "1px solid #D1D5DB", borderRadius: "10px", fontSize: "0.95rem", color: "#0B1D3A", background: "#FFFFFF" }}>
                <option value="osnovno">Основно почистване, от 3€/кв</option>
                <option value="dalboko">Дълбоко почистване, от 5€/кв</option>
                <option value="sled-remont">След ремонт, от 4€/кв</option>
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
              <input type="tel" placeholder="Телефон за връзка" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                style={{ width: "100%", padding: "12px 14px", border: "1px solid #D1D5DB", borderRadius: "10px", fontSize: "0.95rem", color: "#0B1D3A", marginBottom: "14px" }} />
              <button onClick={handleSubmit} disabled={!name || !phone || !sqm || phone.replace(/\D/g, "").length < 10}
                style={{ width: "100%", padding: "14px", background: name && phone && sqm && phone.replace(/\D/g, "").length >= 10 ? "#1A7A4C" : "#D1D5DB",
                  color: "#FFFFFF", border: "none", borderRadius: "10px", fontWeight: 700, fontSize: "1rem",
                  cursor: name && phone && sqm && phone.replace(/\D/g, "").length >= 10 ? "pointer" : "not-allowed" }}>
                <i className="ph ph-paper-plane-tilt" style={{ marginRight: "8px" }} />
                Изпрати запитване
              </button>
              <p style={{ fontSize: "0.75rem", color: "#9CA3AF", textAlign: "center", marginTop: "10px" }}>
                Ще се свържем с вас до 1 час. Цените са ориентировъчни.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
