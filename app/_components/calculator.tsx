"use client";

import { useState } from "react";
import { reportLeadConversion } from "./report-conversion";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";

interface ExtraService {
  label: string;
  price: number;
}

const extraOptions: Record<string, ExtraService[]> = {
  osnovno: [
    { label: "Без допълнителни", price: 0 },
    { label: "Пране на диван двойка, 30€", price: 30 },
    { label: "Пране на диван тройка, 40€", price: 40 },
    { label: "Пране на диван 4+ места, 50€", price: 50 },
    { label: "Матрак единичен едностранно, 20€", price: 20 },
    { label: "Матрак единичен двустранно, 40€", price: 40 },
    { label: "Матрак двоен едностранно, 35€", price: 35 },
    { label: "Матрак двоен двустранно, 60€", price: 60 },
    { label: "Почистване на фурна, 40€", price: 40 },
    { label: "Почистване на хладилник, 30€", price: 30 },
  ],
  dalboko: [
    { label: "Без допълнителни", price: 0 },
    { label: "Пране на диван двойка, 30€", price: 30 },
    { label: "Пране на диван тройка, 40€", price: 40 },
    { label: "Пране на диван 4+ места, 50€", price: 50 },
    { label: "Матрак единичен едностранно, 20€", price: 20 },
    { label: "Матрак единичен двустранно, 40€", price: 40 },
    { label: "Матрак двоен едностранно, 35€", price: 35 },
    { label: "Матрак двоен двустранно, 60€", price: 60 },
  ],
  "dopulnitelni-uslugi": [
    { label: "Без допълнителни", price: 0 },
    { label: "Пране на матрак, от 20€", price: 20 },
    { label: "Пране на диван, от 15€/място", price: 15 },
    { label: "Миене на прозорци, от 6€/кв", price: 6 },
    { label: "Хамалски услуги (по договаряне)", price: 0 },
  ],
};

const pollutionLevels = {
  osnovno: [
    { label: "Леко, 3€/кв", price: 3 },
    { label: "Средно, 3.50€/кв", price: 3.5 },
    { label: "Високо, 4€/кв", price: 4 },
  ],
  dalboko: [
    { label: "Леко, 5€/кв", price: 5 },
    { label: "Средно, 5.50€/кв", price: 5.5 },
    { label: "Високо, 6€/кв", price: 6 },
  ],
  "dopulnitelni-uslugi": [
    { label: "Леко, 4€/кв", price: 4 },
    { label: "Средно, 5.50€/кв", price: 5.5 },
    { label: "Високо, 6€/кв", price: 6 },
  ],
};

const typeLabels: Record<string, string> = {
  osnovno: "Основно почистване",
  dalboko: "Дълбоко почистване",
  "dopulnitelni-uslugi": "Допълнителни услуги",
};

const MIN_ORDER = 70;

export default function Calculator({ type }: { type: "osnovno" | "dalboko" | "dopulnitelni-uslugi" }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [sqm, setSqm] = useState("");
  const [level, setLevel] = useState(0);
  const [extraIdx, setExtraIdx] = useState(0);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [dopSqm, setDopSqm] = useState("");
  const [dopSeats, setDopSeats] = useState("");

  const levels = pollutionLevels[type];
  const extras = extraOptions[type];
  const selectedLevel = levels[level];

  // Calculate price for допълнителни услуги based on selection
  const rawDopPrice = type === "dopulnitelni-uslugi"
    ? (extraIdx === 1 && dopSeats ? parseFloat(dopSeats) * 15 : 0) +  // пране на диван
      (extraIdx === 2 && dopSeats ? parseFloat(dopSeats) * 20 : 0) +   // пране на матрак
      (extraIdx === 3 && dopSqm ? parseFloat(dopSqm) * 6 : 0)          // миене на прозорци
    : 0;
  const dopPrice = rawDopPrice > 0 ? Math.max(rawDopPrice, MIN_ORDER) : 0;
  const selectedExtra = extras[extraIdx];

  const basePrice = sqm ? parseFloat(sqm) * selectedLevel.price : 0;
  const extraPrice = selectedExtra?.price || 0;
  const rawTotal = basePrice + extraPrice;
  const total = rawTotal > 0 ? Math.max(rawTotal, MIN_ORDER) : 0;

  const handleSubmit = async () => {
    if (!name || !phone) return;
    if (phone.replace(/\D/g, "").length < 10) return;
    if (type !== "dopulnitelni-uslugi" && !sqm) return;
    try {
      const res = await fetch("/api/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name, phone, sqm,
          type: typeLabels[type],
          level: selectedLevel.label,
          extra: selectedExtra.label,
          total: `${(type === "dopulnitelni-uslugi" ? dopPrice : total).toFixed(0)}€`,
          formType: "calculator",
        }),
      });
      if (!res.ok) throw new Error("Email failed");
      if (typeof window !== "undefined" && (window as any).dataLayer) {
        (window as any).dataLayer.push({
          event: "gleamclean_conversion",
          conversion_type: "calculator",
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
      {/* Button to open modal */}
      <button
        onClick={() => setOpen(true)}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "10px",
          padding: "16px 32px",
          background: type === "osnovno" ? "#1344B8" : type === "dalboko" ? "#1A7A4C" : "#192d45",
          color: "#FFFFFF",
          border: "none",
          borderRadius: "12px",
          fontWeight: 700,
          fontSize: "1.1rem",
          cursor: "pointer",
        }}
      >
        <i className="ph ph-calculator" style={{ fontSize: "22px" }} />
        {type === "dopulnitelni-uslugi" ? "Получи оферта" : `Калкулатор - ${typeLabels[type]}`}
      </button>

      {/* Modal */}
      {open && typeof document !== "undefined" && createPortal(
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "16px",
          }}
        >
          <div
            onClick={() => setOpen(false)}
            style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)" }}
          />
          <div
            style={{
              position: "relative",
              background: "#FFFFFF",
              borderRadius: "20px",
              padding: "36px 32px",
              maxWidth: "520px",
              width: "100%",
              maxHeight: "90vh",
              overflow: "auto",
              boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
            }}
          >
            <button
              onClick={() => setOpen(false)}
              style={{
                position: "absolute",
                top: "16px",
                right: "16px",
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                border: "none",
                background: "#F3F4F6",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "18px",
                color: "#6B7280",
              }}
            >
              ✕
            </button>

            <h3 style={{ color: "#0B1D3A", fontSize: "1.35rem", fontWeight: 700, marginBottom: "6px" }}>
              <i className="ph ph-calculator" style={{ marginRight: "8px", color: type === "osnovno" ? "#1344B8" : "#1A7A4C" }} />
              {typeLabels[type]}
            </h3>
            <p style={{ color: "#6B7280", fontSize: "0.9rem", marginBottom: "24px" }}>Попълнете за ориентировъчна цена</p>

            {/* SQM — hidden for допълнителни услуги */}
            {type !== "dopulnitelni-uslugi" && (
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "#0B1D3A", marginBottom: "6px" }}>Квадратура (кв.м)</label>
              <input type="number" value={sqm} onChange={(e) => setSqm(e.target.value)} placeholder="Напр. 60"
                style={{ width: "100%", padding: "12px 16px", border: "1px solid #D1D5DB", borderRadius: "10px", fontSize: "1rem", color: "#0B1D3A" }} />
            </div>
            )}

            {/* Level — hidden for допълнителни услуги */}
            {type !== "dopulnitelni-uslugi" && (
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "#0B1D3A", marginBottom: "6px" }}>Степен на замърсяване</label>
              <select value={level} onChange={(e) => setLevel(parseInt(e.target.value))}
                style={{ width: "100%", padding: "12px 16px", border: "1px solid #D1D5DB", borderRadius: "10px", fontSize: "1rem", color: "#0B1D3A", background: "#FFFFFF" }}>
                {levels.map((l, i) => (<option key={i} value={i}>{l.label}</option>))}
              </select>
            </div>
            )}

            {/* Extras */}
            <div style={{ marginBottom: "14px" }}>
              <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "#0B1D3A", marginBottom: "6px" }}>Допълнителни услуги (минимална поръчка - 70€)</label>
              <select value={extraIdx} onChange={(e) => { setExtraIdx(parseInt(e.target.value)); setDopSqm(""); setDopSeats(""); }}
                style={{ width: "100%", padding: "12px 16px", border: "1px solid #D1D5DB", borderRadius: "10px", fontSize: "1rem", color: "#0B1D3A", background: "#FFFFFF" }}>
                {extras.map((ex, i) => (<option key={i} value={i}>{ex.label}</option>))}
              </select>
            </div>

            {/* Conditional fields for допълнителни услуги */}
            {type === "dopulnitelni-uslugi" && extraIdx === 1 && (
              <div style={{ marginBottom: "14px" }}>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "#0B1D3A", marginBottom: "6px" }}>Брой места</label>
                <input type="number" inputMode="numeric" value={dopSeats} onChange={(e) => setDopSeats(e.target.value)} placeholder="Напр. 3"
                  style={{ width: "100%", padding: "12px 16px", border: "1px solid #D1D5DB", borderRadius: "10px", fontSize: "1rem", color: "#0B1D3A" }} />
              </div>
            )}
            {type === "dopulnitelni-uslugi" && extraIdx === 2 && (
              <div style={{ marginBottom: "14px" }}>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "#0B1D3A", marginBottom: "6px" }}>Брой матраци</label>
                <input type="number" inputMode="numeric" value={dopSeats} onChange={(e) => setDopSeats(e.target.value)} placeholder="Напр. 1"
                  style={{ width: "100%", padding: "12px 16px", border: "1px solid #D1D5DB", borderRadius: "10px", fontSize: "1rem", color: "#0B1D3A" }} />
              </div>
            )}
            {type === "dopulnitelni-uslugi" && extraIdx === 3 && (
              <div style={{ marginBottom: "14px" }}>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, color: "#0B1D3A", marginBottom: "6px" }}>Квадратура (кв.м)</label>
                <input type="number" inputMode="numeric" value={dopSqm} onChange={(e) => setDopSqm(e.target.value)} placeholder="Напр. 20"
                  style={{ width: "100%", padding: "12px 16px", border: "1px solid #D1D5DB", borderRadius: "10px", fontSize: "1rem", color: "#0B1D3A" }} />
              </div>
            )}

            {/* Dop price display */}
            {type === "dopulnitelni-uslugi" && extraIdx > 0 && dopPrice > 0 && (
              <div style={{ background: "#1344B8", borderRadius: "12px", padding: "14px", textAlign: "center", marginBottom: "14px" }}>
                <div style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.7)" }}>Ориентировъчна цена</div>
                <div style={{ fontFamily: "Chillax, serif", fontSize: "1.5rem", fontWeight: 700, color: "#FFFFFF" }}>{dopPrice.toFixed(0)}€</div>
                {rawDopPrice > 0 && rawDopPrice < MIN_ORDER && (
                  <div style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.8)", marginTop: "4px" }}>
                    Минимална цена за посещение: {MIN_ORDER}€
                  </div>
                )}
              </div>
            )}

            {/* Total — hidden for допълнителни услуги */}
            {type !== "dopulnitelni-uslugi" && sqm && (
              <>
                <div style={{ background: "#1344B8", borderRadius: "12px", padding: "16px", textAlign: "center", marginBottom: "8px" }}>
                  <div style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.7)" }}>Ориентировъчна цена</div>
                  <div style={{ fontFamily: "Chillax, serif", fontSize: "1.75rem", fontWeight: 700, color: "#FFFFFF" }}>{total.toFixed(0)}€</div>
                  {rawTotal > 0 && rawTotal < MIN_ORDER && (
                    <div style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.8)", marginTop: "4px" }}>
                      Минимална цена за посещение: {MIN_ORDER}€
                    </div>
                  )}
                </div>
                <p style={{ fontSize: "0.75rem", color: "#9CA3AF", textAlign: "center", marginBottom: "20px" }}>
                  Цените са ориентировъчни. Заяви безплатен оглед и получи индивидуална оферта
                </p>
              </>
            )}

            {/* Contact form */}
            <div style={{ borderTop: "1px solid #E5E7EB", paddingTop: "16px" }}>
              <p style={{ fontWeight: 600, color: "#0B1D3A", fontSize: "0.9rem", marginBottom: "12px" }}>Получете точна оферта</p>
              <input type="text" placeholder="Вашето име" value={name} onChange={(e) => setName(e.target.value)}
                style={{ width: "100%", padding: "12px 16px", border: "1px solid #D1D5DB", borderRadius: "10px", fontSize: "0.95rem", color: "#0B1D3A", marginBottom: "10px" }} />
              <input type="tel" placeholder="Телефон за връзка" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                style={{ width: "100%", padding: "12px 16px", border: "1px solid #D1D5DB", borderRadius: "10px", fontSize: "0.95rem", color: "#0B1D3A", marginBottom: "14px" }} />
              <button onClick={handleSubmit} disabled={!name || !phone || (type !== "dopulnitelni-uslugi" && !sqm) || phone.replace(/\D/g, "").length < 10}
                style={{
                  width: "100%", padding: "14px", background: name && phone && (type === "dopulnitelni-uslugi" || sqm) && phone.replace(/\D/g, "").length >= 10 ? "#1A7A4C" : "#D1D5DB",
                  color: "#FFFFFF", border: "none", borderRadius: "10px", fontWeight: 700, fontSize: "1rem",
                  cursor: name && phone && (type === "dopulnitelni-uslugi" || sqm) && phone.replace(/\D/g, "").length >= 10 ? "pointer" : "not-allowed",
                }}>
                <i className="ph ph-envelope" style={{ marginRight: "8px" }} />
                Изпрати запитване
              </button>
              <p style={{ fontSize: "0.75rem", color: "#9CA3AF", textAlign: "center", marginTop: "12px" }}>
                Цените са ориентировъчни. Заяви безплатен оглед и получи индивидуална оферта
              </p>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
