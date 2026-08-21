"use client";

import { useState } from "react";
import { reportLeadConversion } from "./report-conversion";
import { useRouter } from "next/navigation";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) { setError("Моля, въведете име."); return; }
    if (!phone.trim()) { setError("Моля, въведете телефон."); return; }
    if (phone.replace(/\D/g, "").length < 10) { setError("Моля, въведете валиден телефон (поне 10 цифри)."); return; }
    if (!email.trim()) { setError("Моля, въведете email."); return; }
    if (!emailRegex.test(email)) { setError("Моля, въведете валиден email адрес."); return; }
    if (!service) { setError("Моля, изберете вид услуга."); return; }

    setLoading(true);
    try {
      const res = await fetch("/api/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, type: service, extra: message, formType: "contact" }),
      });
      if (!res.ok) throw new Error("Email failed");
      // Push conversion event BEFORE navigating
      if (typeof window !== "undefined" && (window as any).dataLayer) {
        (window as any).dataLayer.push({
          event: "gleamclean_conversion",
          conversion_type: "contact_form",
        });
        reportLeadConversion();
      }
      router.push("/thank-you");
    } catch {
      setError("Възникна грешка. Моля, опитайте отново.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form id="contact-form" onSubmit={handleSubmit} style={{ scrollMarginTop: "100px" }}>
      {error && (
        <div style={{ background: "#FEF2F2", color: "#DC2626", padding: "10px 14px", borderRadius: "8px", marginBottom: "16px", fontSize: "0.85rem", fontWeight: 500 }}>
          {error}
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
        <div>
          <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 500, color: "#0B1D3A", marginBottom: "6px" }}>Име и фамилия *</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} required style={{ width: "100%", padding: "12px 14px", border: "1px solid #D1D5DB", borderRadius: "8px", fontSize: "0.95rem", color: "#0B1D3A", background: "#F9FAFB" }} />
        </div>
        <div>
          <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 500, color: "#0B1D3A", marginBottom: "6px" }}>Телефон *</label>
          <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))} required style={{ width: "100%", padding: "12px 14px", border: "1px solid #D1D5DB", borderRadius: "8px", fontSize: "0.95rem", color: "#0B1D3A", background: "#F9FAFB" }} />
        </div>
      </div>
      <div style={{ marginBottom: "16px" }}>
        <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 500, color: "#0B1D3A", marginBottom: "6px" }}>Email *</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ width: "100%", padding: "12px 14px", border: "1px solid #D1D5DB", borderRadius: "8px", fontSize: "0.95rem", color: "#0B1D3A", background: "#F9FAFB" }} />
      </div>
      <div style={{ marginBottom: "16px" }}>
        <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 500, color: "#0B1D3A", marginBottom: "6px" }}>Вид услуга *</label>
        <select value={service} onChange={(e) => setService(e.target.value)} required style={{ width: "100%", padding: "12px 14px", border: "1px solid #D1D5DB", borderRadius: "8px", fontSize: "0.95rem", color: "#0B1D3A", background: "#F9FAFB" }}>
          <option value="">Изберете...</option>
          <option>Почистване на домове</option>
          <option>Почистване на офиси</option>
          <option>Почистване след ремонт</option>
          <option>Друго</option>
        </select>
      </div>
      <div style={{ marginBottom: "20px" }}>
        <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 500, color: "#0B1D3A", marginBottom: "6px" }}>Допълнителна информация</label>
        <textarea rows={3} value={message} onChange={(e) => setMessage(e.target.value)} style={{ width: "100%", padding: "12px 14px", border: "1px solid #D1D5DB", borderRadius: "8px", fontSize: "0.95rem", color: "#0B1D3A", background: "#F9FAFB", resize: "vertical" }} placeholder="Опишете какво ви трябва, квадратура, брой стаи..." />
      </div>
      <button
        type="submit"
        disabled={loading}
        style={{
          width: "100%", padding: "14px",
          background: loading ? "#9CA3AF" : "#1344B8",
          color: "#FFFFFF", borderRadius: "9999px", fontWeight: 700, fontSize: "1rem",
          border: "none", cursor: loading ? "not-allowed" : "pointer",
        }}
      >
        {loading ? "Изпращане..." : "Изпратете запитване"}
      </button>
    </form>
  );
}
