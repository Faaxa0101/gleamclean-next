import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "../../_components/reveal";
import Faq from "../../_components/faq";
import WhyUs from "../../_components/why-us";
import Testimonials from "../../_components/testimonials";
import CalculatorCombined from "../../_components/calculator-combined";

export const metadata: Metadata = {
  title: "Почистване на домове в София | Цени от 3€/кв, GleamClean",
  description: "Професионално почистване на домове в София с еко препарати. Основно от 3€/кв, дълбоко от 5€/кв, абонаментно. Безплатна консултация.",
  alternates: {
    canonical: "/uslugi/domove",
  },
};

type SubService = {
  id: string;
  title: string;
  desc: string;
  sub?: string;
  note?: string;
  benefits?: string[];
  includes: string[];
  prices: { label: string; price: string }[];
};

const subServices: SubService[] = [
  {
    id: "osnovno",
    title: "Основно почистване",
    desc: "Редовна поддръжка на вашия дом, обезпрашаване, мокро почистване, баня, кухня и изхвърляне на боклук.",
    includes: [
      "Почистване и обезпрашаване на всички мебели, повърхности и подове",
      "Мокро почистване на подове",
      "Измиване на прозорци и дограма",
      "Почистване на баня и санитарни помещения",
      "Почистване на кухня и кухненски уреди (външно)",
      "Изхвърляне на боклук",
    ],
    prices: [{ label: "Цена", price: "3€/кв" }],
  },
  {
    id: "dalboko",
    title: "Дълбоко почистване",
    desc: "Цялостно дълбоко почистване с професионална парна дезинфекция (140°C). Премахва алергени и бактерии.",
    includes: [
      "Почистване и обезпрашаване на всички мебели, повърхности и подове",
      "Мокро почистване на подове + дезинфекция с пара",
      "Измиване на прозорци и дограма",
      "Дълбоко почистване на баня и санитарни помещения + дезинфекция с пара",
      "Дълбоко почистване на кухня и кухненски уреди (вътре) + Дезинфекция с пара",
      "Изхвърляне на боклук",
    ],
    prices: [{ label: "Цена", price: "5€/кв" }],
  },
  {
    id: "sled-remont",
    title: "Почистване след ремонт",
    desc: "Премахване на фин строителен прах с индустриални прахосмукачки. Връщаме блясъка на обекта ви.",
    includes: [
      "Премахване на фина строителна прах от всички мебели и повърхности",
      "Сухо и мокро почистване на подове + премахване на остатъчни строителни материали",
      "Измиване на прозорци и дограми + премахване на лепенки и остатъчни строителни материали",
      "Дълбоко почистване на баня и санитарни помещения + премахване на остатъчни лепила и строителни материали",
      "Почистване на врати, контакти и полилеи",
      "Дълбоко почистване на кухня и кухненски уреди (вътре)",
    ],
    prices: [{ label: "Цена", price: "5€/кв" }],
  },
  {
    id: "abonamentno",
    title: "Абонаментно почистване",
    sub: "Оферта след оглед",
    desc: "",
    benefits: [
      "Фиксиран график",
      "Проверен екип",
      "Конфиденциалност",
      "1 месец тестов период преди подписване на договор",
    ],
    includes: [
      "Обезпрашаване на всички мебели, повърхности и подове",
      "Мокро почистване на подове",
      "Почистване на баня и санитарни помещения",
      "Почистване на кухня и кухненски уреди (външно)",
      "Почистване на огледала и полиране на смесители",
      "Изхвърляне на боклук",
    ],
    prices: [{ label: "Цена", price: "60€/посещение" }],
  },
  {
    id: "naemateli",
    title: "Почистване след наематели",
    desc: "Цялостно освежаване на имота след напускане на наематели. Подготвяме дома за нови обитатели.",
    includes: [
      "Почистване и обезпрашаване на всички мебели, повърхности и подове",
      "Мокро почистване на подове",
      "Измиване на прозорци и дограма",
      "Почистване на баня и санитарни помещения",
      "Почистване на кухня и кухненски уреди (външно)",
      "Изхвърляне на боклук",
    ],
    prices: [{ label: "Цена", price: "3€/кв" }],
  },
];

const faq = [
  { q: "Колко време отнема почистването?", a: "За двустаен апартамент, около 2-3 часа основно, 4-5 часа дълбоко. Ще ви дадем точна оценка преди да започнем." },
  { q: "Трябва ли да осигуря препарати и техника?", a: "Не. Ние идваме с всичко необходимо, сертифицирани еко препарати Tana Professional, професионални прахосмукачки и парочистачки." },
  { q: "Безопасни ли са препаратите за деца и домашни любимци?", a: "Да. Използваме само биоразградими препарати без фосфати, хлор и амоняк. Напълно безопасни за цялото семейство." },
  { q: "Мога ли да съм на работа докато чистите?", a: "Да, повечето клиенти ни дават ключове. Всички служители са проверени и застраховани. Идваме и си тръгваме в уговореното време." },
  { q: "Какво става ако не съм доволен?", a: "Връщаме се и почистваме отново безплатно в рамките на 24 часа. Това е нашата гаранция за качество." },
];

export default function DomovePage() {
  return (
    <>
      {/* 1. HERO */}
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero-bg-image hero-bg-domove" style={{ backgroundImage: "url(/hero_desktop_home_gleamclean.webp)" }} aria-hidden="true" />
        <div className="hero-inner">
          <div className="hero-content">
            <Reveal>
              <div className="hero-text">
                <span className="section-label" style={{ color: "#FFFFFF" }}>Почистване на домове в София</span>
                <h1 id="hero-heading">
                  <span style={{ background: "#192d45", color: "#FFFFFF", padding: "6px 16px", borderRadius: "8px", display: "inline-block" }}>
                    Професионално почистване на домове
                  </span>
                </h1>
                <p>
                  От редовна поддръжка до дълбока парна дезинфекция, почистваме домове с внимание към всеки детайл.
                </p>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <div className="hero-ctas">
                <a href="tel:0889544664" className="btn-primary btn-lg">0889 544 664</a>
                <CalculatorCombined />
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
            <div key={s.l}>
              <div style={{ fontFamily: "Chillax, serif", fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontWeight: 700, color: "#FFFFFF", lineHeight: 1 }}>{s.v}</div>
              <div style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.7)", marginTop: "4px" }}>{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Calculator */}
      <section style={{ background: "#FFFFFF", padding: "28px 0" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", padding: "0 24px", display: "flex", gap: "16px", flexWrap: "wrap", justifyContent: "center" }}>
          <CalculatorCombined />
        </div>
      </section>

      {/* 3. SERVICES */}
      <section className="dmp-section">
        <div className="dmp-wrap">
          <div className="dmp-heading">
            <h2>Какво включват услугите за домове</h2>
            <p>Изберете услуга според вашите нужди. Всички цени включват еко препарати и професионална техника.</p>
          </div>
          {subServices.map((svc) => (
            <div key={svc.title} id={svc.id} className="dmp-card" style={{ scrollMarginTop: "140px" }}>
              <div className="dmp-card-head">
                <h3>{svc.title}</h3>
                {svc.prices[0] && (
                  <span className="dmp-from">{svc.prices[0].price.startsWith("По ") ? "" : "от "}<strong>{svc.prices[0].price}</strong></span>
                )}
              </div>
              {svc.sub && (
                <p style={{ color: "#1A7A4C", fontWeight: 700, fontSize: "0.95rem", margin: "8px 0 0", padding: "0 28px" }}>
                  {svc.sub}
                </p>
              )}
              {svc.benefits && svc.benefits.length > 0 && (
                <ul style={{ listStyle: "none", margin: "10px 0 0", padding: "0 28px" }}>
                  {svc.benefits.map((b) => (
                    <li key={b} style={{ display: "flex", gap: "8px", alignItems: "flex-start", fontSize: "0.9rem", fontWeight: 600, color: "#0B1D3A", lineHeight: 1.5, padding: "3px 0" }}>
                      <span style={{ color: "#1A7A4C", flexShrink: 0 }}>✓</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
              {svc.desc && <p className="dmp-card-desc">{svc.desc}</p>}
              <ul className="dmp-checklist">
                {svc.includes.map((item) => (
                  <li key={item}><span className="dmp-check">✓</span>{item}</li>
                ))}
              </ul>
              {svc.note && (
                <p style={{ display: "flex", gap: "8px", alignItems: "flex-start", margin: "14px 0 0", fontSize: "0.875rem", fontWeight: 500, color: "#4B5563", lineHeight: 1.55 }}>
                  <span style={{ color: "#1A7A4C", flexShrink: 0 }}>✓</span>
                  <span>{svc.note}</span>
                </p>
              )}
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

      {/* 4. WHY US */}
      <section style={{ background: "#FFFFFF", padding: "48px 0" }}>
        <div style={{ maxWidth: "1080px", margin: "0 auto", padding: "0 24px" }}>
          <h2 style={{ color: "#0B1D3A", fontSize: "clamp(1.75rem, 3vw, 2.25rem)", fontWeight: 700, marginBottom: "32px", textAlign: "center" }}>Защо да изберете нас</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", maxWidth: "700px", margin: "0 auto" }}>
            {[
              { icon: "ph-leaf", text: "Сертифицирани еко препарати без допълнително заплащане" },
              { icon: "ph-shield-check", text: "Напълно застраховани и проверени служители" },
              { icon: "ph-users", text: "Един и същ екип при всяко посещение" },
              { icon: "ph-timer", text: "Точни в уговорения час, всеки път" },
            ].map((item) => (
              <div key={item.text} style={{ display: "flex", alignItems: "flex-start", gap: "12px", padding: "16px", background: "#F9FAFB", borderRadius: "10px" }}>
                <div style={{ width: "40px", height: "40px", borderRadius: "8px", background: "#EBF0FA", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <i className={`ph ${item.icon}`} style={{ fontSize: "20px", color: "#1344B8" }} />
                </div>
                <span style={{ color: "#0B1D3A", fontSize: "0.9rem", fontWeight: 500, lineHeight: 1.5 }}>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PROCESS */}
      <section style={{ background: "#F9FAFB", padding: "48px 0" }}>
        <div style={{ maxWidth: "1080px", margin: "0 auto", padding: "0 24px" }}>
          <h2 style={{ color: "#0B1D3A", fontSize: "clamp(1.75rem, 3vw, 2.25rem)", fontWeight: 700, marginBottom: "32px", textAlign: "center" }}>Как работи</h2>
          <div className="svc-process-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
            {[
              { num: "1", t: "Заявете безплатен оглед", d: "Обадете ни се или попълнете формата. Идваме и оценяваме безплатно." },
              { num: "2", t: "Получете точна оферта", d: "Изпращаме детайлна оферта с фиксирана цена до 1 час. Без изненади." },
              { num: "3", t: "Насладете се на резултата", d: "Екипът идва в уговорения час. Вие се отпускате, ние чистим." },
            ].map((p) => (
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


      {/* 6. CTA */}
      <section style={{ background: "#1344B8", padding: "48px 0", textAlign: "center" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto", padding: "0 24px" }}>
          <h2 style={{ color: "#FFFFFF", fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 700, marginBottom: "12px" }}>Готови ли сте за безупречно чист дом?</h2>
          <p style={{ color: "rgba(255,255,255,0.8)", marginBottom: "24px", fontSize: "1.05rem" }}>Безплатна консултация и точна оферта до 1 час. Без ангажименти.</p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="tel:0889544664" className="btn-primary btn-lg">0889 544 664</a>
            <Link href="/kontakt#contact-form" className="btn-secondary btn-lg" style={{ background: "#1A7A4C", borderColor: "#1A7A4C", color: "#FFFFFF" }}>Заявете сега</Link>
          </div>
        </div>
      </section>

      <Faq items={faq} />
    </>
  );
}
