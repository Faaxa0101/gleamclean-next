import type { Metadata } from "next";
import { services } from "../_components/data";
import Link from "next/link";
import Faq from "../_components/faq";

export const metadata: Metadata = {
  title: "Услуги, GleamClean | Професионално почистване в София",
  description: "Професионално почистване на домове, офиси и след ремонт в София с еко препарати. Безплатна консултация и точна оферта.",
  alternates: {
    canonical: "/uslugi",
  },
};

const process = [
  { step: "1", title: "Заявете безплатен оглед", desc: "Обадете ни се или попълнете формата. Идваме на място, оценяваме обема и ви консултираме безплатно." },
  { step: "2", title: "Получете точна оферта", desc: "Изпращаме ви детайлна оферта с фиксирана цена до 1 час. Без скрити такси, без изненади." },
  { step: "3", title: "Насладете се на резултата", desc: "Професионален екип идва в уговорения час. Вие се отпускате, ние чистим. Гаранция за качество." },
];

const faq = [
  { q: "Какви услуги предлагате?", a: "Почистване на домове (основно, дълбоко, след ремонт), почистване на офиси, пране на дивани и матраци, миене на прозорци. Всеки клиент получава безплатна консултация и точна оферта преди да започнем." },
  { q: "Колко струва почистване на апартамент?", a: "Основно почистване започва от 3€/кв, дълбоко, от 5€/кв, след ремонт, от 5€/кв. Крайната цена зависи от квадратурата, степента на замърсяване и допълнителните услуги. Винаги даваме точна цена преди да започнем." },
  { q: "Идвате ли с препарати и техника?", a: "Да, идваме с всичко необходимо, сертифицирани еко препарати Tana Professional, професионални прахосмукачки, парочистачки и машини за пране на мека мебел. Не е нужно да осигурявате нищо." },
  { q: "Мога ли да резервирам почистване за утре?", a: "Обикновено да. Обадете ни се на 0889 544 664 и ще проверим наличността. Правим всичко възможно да ви обслужим в най-кратък срок." },
];

export default function UslugiPage() {
  return (
    <>
      {/* Hero */}
      <section style={{ marginTop: "129px", background: "#FFFFFF", padding: "72px 0", textAlign: "center" }}>
        <div style={{ maxWidth: "720px", margin: "0 auto", padding: "0 24px" }}>
          <span style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#1344B8", display: "block", marginBottom: "12px" }}>Нашите услуги</span>
          <h1 style={{ color: "#0B1D3A", fontSize: "clamp(2.25rem, 4vw, 3.25rem)", fontWeight: 700, marginBottom: "16px", lineHeight: 1.1 }}>
            Професионално почистване в София
          </h1>
          <p style={{ color: "#4B5563", fontSize: "1.125rem", marginBottom: "8px", lineHeight: 1.6 }}>
            Ние правим домовете и офисите безупречно чисти. Използваме само сертифицирани еко препарати Tana Professional, които са безопасни за деца, домашни любимци и хора с алергии. Без химия, без мирис, без компромиси.
          </p>
          <p style={{ color: "#6B7280", fontSize: "1rem", marginBottom: "28px" }}>
            Изберете категория, за да видите детайли и цени. Всяка услуга включва безплатна консултация и точна оферта преди да започнем.
          </p>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
            <a href="tel:0889544664" style={{ display: "inline-flex", padding: "14px 28px", background: "#1344B8", color: "#FFFFFF", borderRadius: "9999px", fontWeight: 700, fontSize: "1rem", textDecoration: "none" }}>0889 544 664</a>
            <a href="/kontakt" style={{ display: "inline-flex", padding: "14px 28px", background: "#1A7A4C", color: "#FFFFFF", borderRadius: "9999px", fontWeight: 600, fontSize: "1rem", textDecoration: "none", border: "none" }}>Безплатна консултация</a>
          </div>
        </div>
      </section>

      {/* Service Cards */}
      <section style={{ background: "#F8FAFC", padding: "72px 0" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", padding: "0 24px" }}>
          <span style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#1A7A4C", display: "block", marginBottom: "8px", textAlign: "center" }}>Какво почистваме</span>
          <h2 style={{ color: "#0B1D3A", fontSize: "clamp(1.75rem, 3vw, 2.25rem)", fontWeight: 700, marginBottom: "40px", textAlign: "center" }}>Изберете услуга</h2>
          <div className="svc-hub-grid">
            {services.map((s) => (
              <Link key={s.href} href={s.href} className="svc-hub-card">
                <div className="svc-hub-thumb">
                  <img src={s.image} alt={s.title} loading="lazy" />
                </div>
                <div className="svc-hub-text">
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                  <span className="svc-hub-btn">
                    Научете повече <i className="ph ph-arrow-right" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section style={{ background: "#FFFFFF", padding: "64px 0" }}>
        <div style={{ maxWidth: "1080px", margin: "0 auto", padding: "0 24px" }}>
          <h2 style={{ color: "#0B1D3A", fontSize: "clamp(1.75rem, 3vw, 2.25rem)", fontWeight: 700, marginBottom: "40px", textAlign: "center" }}>Как работи</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
            {process.map((p) => (
              <div key={p.step} style={{ textAlign: "center", padding: "32px 20px", background: "#F9FAFB", borderRadius: "12px" }}>
                <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: "#1344B8", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", fontSize: "1.25rem", fontWeight: 700 }}>{p.step}</div>
                <h3 style={{ color: "#0B1D3A", fontSize: "1.1rem", fontWeight: 600, marginBottom: "8px" }}>{p.title}</h3>
                <p style={{ color: "#6B7280", fontSize: "0.9rem", lineHeight: 1.5 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "#1344B8", padding: "56px 0", textAlign: "center" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto", padding: "0 24px" }}>
          <h2 style={{ color: "#FFFFFF", fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 700, marginBottom: "12px" }}>Готови ли сте за безупречно чист дом или офис?</h2>
          <p style={{ color: "rgba(255,255,255,0.8)", marginBottom: "24px", fontSize: "1.05rem" }}>Безплатна консултация и точна оферта до 1 час. Без ангажименти.</p>
          <a href="/kontakt" style={{ display: "inline-flex", padding: "14px 32px", background: "#FFFFFF", color: "#1344B8", borderRadius: "9999px", fontWeight: 700, fontSize: "1.05rem", textDecoration: "none" }}>Заявете сега</a>
        </div>
      </section>

      <Faq items={faq} />
    </>
  );
}
