import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "../../_components/reveal";
import Faq from "../../_components/faq";
import WhyUs from "../../_components/why-us";
import Testimonials from "../../_components/testimonials";

export const metadata: Metadata = {
  title: "Допълнителни услуги | Почистване след ремонт, GleamClean София",
  description: "Почистване след ремонт, дезинфекция с пара, пране на матраци в София. Професионално почистване с еко препарати.",
  alternates: {
    canonical: "/uslugi/dopulnitelni-uslugi",
  },
};

const subServices = [
  {
    id: "divani",
    title: "Пране на дивани/матраци",
    desc: "Професионално изпиране с екстракционна машина. Премахване на петна, миризми и алергени.",
    includes: [
      "Професионално изпиране на диван/матрак с екстракционна машина",
      "Премахване на петна и миризми",
      "Дезинфекция с пара (Допълнително заплащане)",
      "Бързо съхнене",
    ],
    prices: [{ label: "Диван", price: "15€/място" }, { label: "Матрак", price: "20€" }],
  },
  {
    id: "prozorci",
    title: "Миене на прозорци",
    desc: "Двустранно миене на прозорци и дограма. За домове, офиси и след ремонт.",
    includes: [
      "Двустранно измиване на стъкла",
      "Полиране на стъкла",
      "Детайлно почистване на дограма",
      "Почистване на щори и первази (Допълнително заплащане)",
    ],
    prices: [{ label: "Стандартно", price: "6€/кв" }, { label: "След ремонт", price: "8€/кв" }],
  },
];

const faq = [
  { q: "Колко време след ремонт да изчакам?", a: "Препоръчваме 24-48 часа след приключване на дейностите, за да се утаи финият прах. Ние идваме с индустриални прахосмукачки." },
  { q: "Безопасна ли е парната дезинфекция?", a: "Да, напълно безопасна. Парата прониква дълбоко в повърхностите и елиминира 99.9% от бактериите. Напълно безопасна за деца и домашни любимци." },
  { q: "Можете ли да почистите и дограмата след ремонт?", a: "Да, почистваме дограма, врати, первази, осветителни тела и контакти, всичко, покрито със строителен прах." },
];

export default function SledRemontPage() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero-bg-image hero-bg-sled" style={{ backgroundImage: "url(/window-cleaning-desktop.webp)" }} aria-hidden="true" />
        <div className="hero-inner">
          <div className="hero-content">
            <Reveal>
              <div className="hero-text">
                <span className="section-label" style={{ color: "#FFFFFF" }}>Допълнителни услуги в София</span>
                <h1 id="hero-heading">
                  <span style={{ background: "#192d45", color: "#FFFFFF", padding: "6px 16px", borderRadius: "8px", display: "inline-block" }}>
                    Допълнителни услуги
                  </span>
                </h1>
                <p>
                  Индустриална техника, сертифицирани еко препарати и професионален екип за всяка задача.
                </p>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <div className="hero-ctas">
                <a href="tel:0889544664" className="btn-primary btn-lg">0889 544 664</a>
                <Link href="/kontakt#contact-form" className="btn-secondary btn-lg" style={{ background: "#1A7A4C", borderColor: "#1A7A4C", color: "#FFFFFF" }}>Безплатен оглед</Link>
              </div>
            </Reveal>
            <div className="hero-reviews" style={{ marginTop: "28px", display: "flex", justifyContent: "center" }}>
              <a href="https://share.google/CAinTtcWQmux39WZd" target="_blank" rel="noopener noreferrer">
                <img src="/googlereviews.svg" alt="Google Reviews" style={{ height: "72px", width: "auto" }} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery carousel */}
      <div className="svc-gallery">
        <div className="svc-gallery-track">
          {["01-01", "01-02", "01-03", "01-04", "01-05", "01-06", "01-07", "01-08"].map((name) => (
            <img key={name} src={`/gleam1/Galley/servicegallery/${name}.jpg`} alt="GleamClean услуги" width="160" height="160" />
          ))}
          {["01-01", "01-02", "01-03", "01-04", "01-05", "01-06", "01-07", "01-08"].map((name) => (
            <img key={`d2-${name}`} src={`/gleam1/Galley/servicegallery/${name}.jpg`} alt="GleamClean услуги" width="160" height="160" />
          ))}
          {["01-01", "01-02", "01-03", "01-04", "01-05", "01-06", "01-07", "01-08"].map((name) => (
            <img key={`d3-${name}`} src={`/gleam1/Galley/servicegallery/${name}.jpg`} alt="GleamClean услуги" width="160" height="160" />
          ))}
        </div>
      </div>

      {/* Stats strip */}
      <section style={{ background: "#192d45", padding: "32px 0" }}>
        <div style={{ maxWidth: "1080px", margin: "0 auto", padding: "0 24px", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", textAlign: "center" }}>
          {[{ v: "500+", l: "Доволни клиенти" }, { v: "5+", l: "Години опит" }, { v: "100%", l: "Еко препарати" }, { v: "24ч", l: "Гаранция" }].map((s) => (
            <div key={s.l}><div style={{ fontFamily: "Chillax, serif", fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontWeight: 700, color: "#FFFFFF", lineHeight: 1 }}>{s.v}</div><div style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.7)", marginTop: "4px" }}>{s.l}</div></div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "#F4F6F9", padding: "48px 0", textAlign: "center" }}>
        <div style={{ maxWidth: "700px", margin: "0 auto", padding: "0 24px" }}>
          <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 700, color: "#0B1D3A", marginBottom: "8px" }}>Заявете безплатен оглед</h2>
          <p style={{ color: "#6B7280", marginBottom: "28px", fontSize: "0.95rem" }}>Попълнете формата и ще се свържем с вас до 1 час.</p>
          <Link href="/kontakt#contact-form" className="btn-secondary btn-lg" style={{ background: "#1A7A4C", borderColor: "#1A7A4C", color: "#FFFFFF" }}>Към форма за запитване</Link>
          <p style={{ marginTop: "12px", fontSize: "0.95rem", color: "#9CA3AF", fontWeight: 700 }}>минимална поръчка — 70€</p>
        </div>
      </section>

      <section className="dmp-section">
        <div className="dmp-wrap">
          <div className="dmp-heading">
            <h2>Какво включват допълнителните услуги</h2>
            <p>Професионални решения за всеки обект. Всички цени включват еко препарати и индустриална техника.</p>
          </div>
          {subServices.map((svc) => (
            <div key={svc.title} id={svc.id} className="dmp-card" style={{ scrollMarginTop: "140px" }}>
              <div className="dmp-card-head">
                <h3>{svc.title}</h3>
                {svc.prices[0] && (
                  <span className="dmp-from">{svc.prices[0].price.startsWith("По ") ? "" : "от "}<strong>{svc.prices[0].price}</strong></span>
                )}
              </div>
              <p className="dmp-card-desc">{svc.desc}</p>
              <ul className="dmp-checklist">
                {svc.includes.map((item) => (
                  <li key={item}><span className="dmp-check">✓</span>{item}</li>
                ))}
              </ul>
              {svc.prices.length > 1 && (
                <div className="dmp-price-row">
                  {svc.prices.map((p, pi) => (
                    <div key={p.label} className={`dmp-price-tag${pi === 0 ? " dmp-price-best" : ""}`}>
                      <span className="lbl">{p.label}</span>
                      <span className="val">{p.price}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <div style={{ maxWidth: "780px", margin: "0 auto", padding: "0 24px 24px", background: "#FFFFFF" }}>
        <h2 style={{ textAlign: "center", fontSize: "clamp(1.75rem, 3vw, 2.25rem)", fontWeight: 700, color: "#0B1D3A", marginBottom: "24px" }}>Нашите Партньори за Хамалски Услуги</h2>
        <a href="https://export-hamali.com/" target="_blank" rel="noopener noreferrer">
          <img src="/2.svg" alt="Хамалски услуги" style={{ width: "100%", height: "auto", display: "block" }} />
        </a>
      </div>

      <section style={{ background: "#FFFFFF", padding: "48px 0" }}>
        <div style={{ maxWidth: "1080px", margin: "0 auto", padding: "0 24px" }}>
          <h2 style={{ color: "#0B1D3A", fontSize: "clamp(1.75rem, 3vw, 2.25rem)", fontWeight: 700, marginBottom: "32px", textAlign: "center" }}>Защо да изберете нас</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", maxWidth: "700px", margin: "0 auto" }}>
            {[{ icon: "ph-timer", text: "Бързо и ефективно, идваме веднага след ремонта" }, { icon: "ph-shield-check", text: "Индустриална техника за перфектен резултат" }, { icon: "ph-leaf", text: "Еко препарати, безопасни дори след ремонт" }, { icon: "ph-check-circle", text: "Гаранция, ако не сте доволни, идваме отново" }].map((item) => (
              <div key={item.text} style={{ display: "flex", alignItems: "flex-start", gap: "12px", padding: "16px", background: "#F9FAFB", borderRadius: "10px" }}>
                <div style={{ width: "40px", height: "40px", borderRadius: "8px", background: "#EBF0FA", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><i className={`ph ${item.icon}`} style={{ fontSize: "20px", color: "#1344B8" }} /></div>
                <span style={{ color: "#0B1D3A", fontSize: "0.9rem", fontWeight: 500, lineHeight: 1.5 }}>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "#F9FAFB", padding: "48px 0" }}>
        <div style={{ maxWidth: "1080px", margin: "0 auto", padding: "0 24px" }}>
          <h2 style={{ color: "#0B1D3A", fontSize: "clamp(1.75rem, 3vw, 2.25rem)", fontWeight: 700, marginBottom: "32px", textAlign: "center" }}>Как работи</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
            {[{ num: "1", t: "Заявете безплатен оглед", d: "Обадете ни се, идваме и оценяваме обекта. Безплатно и без ангажимент." }, { num: "2", t: "Получете точна оферта", d: "Изпращаме детайлна оферта до 1 час. Фиксирана цена, без изненади." }, { num: "3", t: "Насладете се на резултата", d: "Екипът идва с професионална техника. Вие се отпускате, ние чистим." }].map((p) => (
              <div key={p.num} className="svc-process-card" style={{ background: "#FFFFFF", borderRadius: "12px", padding: "28px 20px", textAlign: "center", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
                <div className="svc-process-num" style={{ width: "40px", height: "40px", borderRadius: "50%", background: "#1344B8", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px", fontWeight: 700, fontSize: "1.1rem" }}>{p.num}</div>
                <h3 style={{ color: "#0B1D3A", fontSize: "1.05rem", fontWeight: 600, marginBottom: "6px" }}>{p.t}</h3>
                <p style={{ color: "#6B7280", fontSize: "0.85rem", lineHeight: 1.4 }}>{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      <WhyUs />

      <section style={{ background: "#1344B8", padding: "48px 0", textAlign: "center" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto", padding: "0 24px" }}>
          <h2 style={{ color: "#FFFFFF", fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 700, marginBottom: "12px" }}>Готови ли сте за безупречно чист обект?</h2>
          <p style={{ color: "rgba(255,255,255,0.8)", marginBottom: "24px", fontSize: "1.05rem" }}>Безплатен оглед и точна оферта до 1 час.</p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="tel:0889544664" className="btn-primary btn-lg">0889 544 664</a>
            <Link href="/kontakt#contact-form" className="btn-secondary btn-lg" style={{ background: "#1A7A4C", borderColor: "#1A7A4C", color: "#FFFFFF" }}>Заявете оглед</Link>
          </div>
        </div>
      </section>

      <Faq items={faq} />
    </>
  );
}
