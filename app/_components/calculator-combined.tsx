"use client";

import { useState } from "react";
import { reportLeadConversion } from "./report-conversion";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";

interface ExtraService { label: string; price: number; }

const extraOptions: Record<string, ExtraService[]> = {
  osnovno: [
    { label: "Без допълнителни", price: 0 },
    { label: "Пране на диван двойка, 30€", price: 30 }, { label: "Пране на диван тройка, 40€", price: 40 },
    { label: "Матрак единичен, 20€", price: 20 }, { label: "Матрак двоен, 35€", price: 35 },
    { label: "Почистване на фурна, 40€", price: 40 }, { label: "Почистване на хладилник, 30€", price: 30 },
    { label: "Хамалски услуги (по договаряне)", price: 0 },
  ],
  dalboko: [
    { label: "Без допълнителни", price: 0 },
    { label: "Пране на диван двойка, 30€", price: 30 }, { label: "Пране на диван тройка, 40€", price: 40 },
    { label: "Матрак единичен, 20€", price: 20 }, { label: "Матрак двоен, 35€", price: 35 },
    { label: "Хамалски услуги (по договаряне)", price: 0 },
  ],
  "sled-remont": [
    { label: "Без допълнителни", price: 0 },
    { label: "Хамалски услуги (по договаряне)", price: 0 },
  ],
};

const pollutionLevels: Record<string, { label: string; price: number }[]> = {
  osnovno: [{ label: "Леко, 3€/кв", price: 3 }, { label: "Средно, 3.50€/кв", price: 3.5 }, { label: "Високо, 4€/кв", price: 4 }],
  dalboko: [{ label: "Леко, 5€/кв", price: 5 }, { label: "Средно, 5.50€/кв", price: 5.5 }, { label: "Високо, 6€/кв", price: 6 }],
  "sled-remont": [{ label: "Леко, 5€/кв", price: 5 }, { label: "Средно, 5.50€/кв", price: 5.5 }, { label: "Високо, 6€/кв", price: 6 }],
};

const typeLabels: Record<string, string> = { osnovno: "Основно почистване", dalboko: "Дълбоко почистване", "sled-remont": "Почистване след ремонт" };

const selectStyle: React.CSSProperties = {
  width: "100%", padding: "12px 14px", border: "1px solid #D1D5DB", borderRadius: "10px",
  fontSize: "16px", color: "#0B1D3A", background: "#FFFFFF", boxSizing: "border-box",
  WebkitAppearance: "none", appearance: "none",
};

const fieldStyle: React.CSSProperties = {
  width: "100%", padding: "12px 14px", border: "1px solid #D1D5DB", borderRadius: "10px",
  fontSize: "16px", color: "#0B1D3A", background: "#FFFFFF", boxSizing: "border-box",
};

const lblStyle: React.CSSProperties = {
  display: "block", fontSize: "0.85rem", fontWeight: 600, color: "#0B1D3A", marginBottom: "6px",
};

export default function CalculatorCombined() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [type, setType] = useState("osnovno");
  const [sqm, setSqm] = useState("");
  const [level, setLevel] = useState(0);
  const [extraIdx, setExtraIdx] = useState(0);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const lvls = pollutionLevels[type];
  const extras = extraOptions[type];
  const MIN_ORDER = 70;
  const rawTotal = sqm ? parseFloat(sqm) * lvls[level].price + (extras[extraIdx]?.price || 0) : 0;
  const total = rawTotal > 0 ? Math.max(rawTotal, MIN_ORDER) : 0;

  const handleSubmit = async () => {
    if (!name || !phone || !sqm) return;
    if (phone.replace(/\D/g, "").length < 10) return;
    try {
      const res = await fetch("/api/email", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, sqm, type: typeLabels[type], level: lvls[level].label, extra: extras[extraIdx].label, total: `${total.toFixed(0)}€`, formType: "calculator" }),
      });
      if (!res.ok) throw new Error("Email failed");
      if (typeof window !== "undefined" && (window as any).dataLayer) {
        (window as any).dataLayer.push({
          event: "gleamclean_conversion",
          conversion_type: "calculator_combined",
        });
        reportLeadConversion();
      }
      router.push("/thank-you");
    } catch {
      // error handled silently
    }
  };

  return (
    <>
      <button onClick={() => setOpen(true)} type="button" className="btn-secondary btn-lg"
        style={{ background: "#1A7A4C", borderColor: "#1A7A4C", color: "#FFFFFF", display: "inline-flex", alignItems: "center", gap: "8px" }}>
        <i className="ph ph-calculator" style={{ fontSize: "18px" }} />
        Калкулатор за Оферта
      </button>

      {open && typeof document !== "undefined" && createPortal(
        <div style={{ position: "fixed", inset: 0, zIndex: 9999 }}>
          <div onClick={() => setOpen(false)} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)" }} />
          <div style={{
            position: "absolute", bottom: 0, left: 0, right: 0,
            background: "#FFFFFF", maxHeight: "90dvh",
            overflow: "auto", boxSizing: "border-box",
            borderRadius: "20px 20px 0 0",
            padding: "20px 16px",
            paddingBottom: "max(20px, env(safe-area-inset-bottom))",
          }}>
            {/* Header */}
            <button onClick={() => setOpen(false)} type="button"
              style={{ position: "absolute", top: "16px", right: "16px", width: "36px", height: "36px", borderRadius: "50%", border: "none", background: "#F3F4F6", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", color: "#6B7280" }}>
              ✕
            </button>

            <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#0B1D3A", marginBottom: "2px", paddingRight: "40px" }}>
              <i className="ph ph-calculator" style={{ marginRight: "6px", color: "#1344B8" }} />
              Калкулатор за цена
            </h3>
            <p style={{ color: "#6B7280", fontSize: "0.8rem", marginBottom: "10px" }}>Попълнете за ориентировъчна цена</p>

            <div style={{ marginBottom: "10px" }}>
              <label style={lblStyle}>Вид почистване (Изберете опция)</label>
              <select value={type} onChange={(e) => { setType(e.target.value); setLevel(0); setExtraIdx(0); }} style={{...selectStyle, backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%236B7280' stroke-width='1.5' fill='none'/%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 14px center", paddingRight: "36px" }}>
                <option value="osnovno">Основно почистване, от 3€/кв</option>
                <option value="dalboko">Дълбоко почистване, от 5€/кв</option>
                <option value="sled-remont">Почистване след ремонт, от 5€/кв</option>
              </select>
            </div>

            <div style={{ marginBottom: "10px" }}>
              <label style={lblStyle}>Квадратура (кв.м)</label>
              <input type="number" inputMode="numeric" value={sqm} onChange={(e) => setSqm(e.target.value)} placeholder="Напр. 60" style={fieldStyle} />
            </div>

            <div style={{ marginBottom: "10px" }}>
              <label style={lblStyle}>Степен на замърсяване</label>
              <select value={level} onChange={(e) => setLevel(parseInt(e.target.value))} style={selectStyle}>
                {lvls.map((l, i) => (<option key={i} value={i}>{l.label}</option>))}
              </select>
            </div>

            <div style={{ marginBottom: "10px" }}>
              <label style={lblStyle}>Допълнителни услуги</label>
              <select value={extraIdx} onChange={(e) => setExtraIdx(parseInt(e.target.value))} style={selectStyle}>
                {extras.map((ex, i) => (<option key={i} value={i}>{ex.label}</option>))}
              </select>
            </div>

            {sqm && (
              <div style={{ background: "#1344B8", borderRadius: "12px", padding: "14px", textAlign: "center", marginBottom: "10px" }}>
                <div style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.7)" }}>Ориентировъчна цена</div>
                <div style={{ fontFamily: "Chillax, serif", fontSize: "1.5rem", fontWeight: 700, color: "#FFFFFF" }}>{total.toFixed(0)}€</div>
                {rawTotal > 0 && rawTotal < MIN_ORDER && (
                  <div style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.8)", marginTop: "4px" }}>
                    Минимална цена за посещение: {MIN_ORDER}€
                  </div>
                )}
              </div>
            )}

            <div style={{ borderTop: "1px solid #E5E7EB", paddingTop: "14px" }}>
              <p style={{ fontWeight: 600, color: "#0B1D3A", fontSize: "0.9rem", marginBottom: "10px" }}>Данни за контакт</p>
              <input type="text" placeholder="Вашето име" value={name} onChange={(e) => setName(e.target.value)} style={{ ...fieldStyle, marginBottom: "10px" }} />
              <input type="tel" inputMode="tel" placeholder="Телефон за връзка" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))} style={{ ...fieldStyle, marginBottom: "10px" }} />
              <button onClick={handleSubmit} disabled={!name || !phone || !sqm || phone.replace(/\D/g, "").length < 10}
                style={{ width: "100%", padding: "14px", background: name && phone && sqm && phone.replace(/\D/g, "").length >= 10 ? "#1A7A4C" : "#D1D5DB", color: "#FFFFFF", border: "none", borderRadius: "10px", fontWeight: 700, fontSize: "1rem", cursor: name && phone && sqm && phone.replace(/\D/g, "").length >= 10 ? "pointer" : "not-allowed" }}>
                <i className="ph ph-paper-plane-tilt" style={{ marginRight: "8px" }} />Изпрати запитване
              </button>
              <p style={{ fontSize: "0.75rem", color: "#9CA3AF", textAlign: "center", marginTop: "10px" }}>Цените са ориентировъчни. Заяви безплатен оглед и получи индивидуална оферта</p>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
