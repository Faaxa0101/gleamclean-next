import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "../../_components/reveal";
import Faq from "../../_components/faq";
import WhyUs from "../../_components/why-us";
import Testimonials from "../../_components/testimonials";

export const metadata: Metadata = {
  title: "Почистване на офиси в София | Цени от 3€/кв, GleamClean",
  description: "Професионално Чистене на Офиси София в София с еко препарати. Ежедневно, седмично, абонаментно. Гъвкав график, безплатна консултация.",
  alternates: {
    canonical: "/uslugi/ofisi",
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
      "Прахосмукиране на твърди и меки подови настилки",
      "Мокро почистване на твърди подови настилки",
      "Почистване на тоалетни и санитарни помещения",
      "Почистване на кухня и кухненски бокс",
      "Зареждане на съдомиялна",
      "Почистване и обезпрашаване на бюра и мебели",
      "Почистване на врати и преградни стъклени стени и парапети при нужда",
      "Почистване и полиране на огледала",
      "Изхвърляне на боклук",
    ],
    prices: [{ label: "Цена", price: "По договаряне" }],
  },
  {
    id: "osnovno",
    title: "Основно почистване",
    desc: "Редовна поддръжка на офис пространства, чистота, която впечатлява клиенти и мотивира служители.",
    includes: [
      "Прахосмукиране на твърди и меки подови настилки",
      "Мокро почистване на твърди подови настилки",
      "Основно почистване на тоалетни и санитарни помещения",
      "Почистване и обезпрашаване на бюра и мебели",
      "Измиване на прозорци и дограми",
      "Почистване на врати, каси, брави, контакти и отоплителни тела",
      "Почистване на преградни стъклени стени и парапети",
      "Почистване на осветителни тела и труднодостъпни точки",
      "Почистване на кухня и кухненски уреди (външно)",
      "Почистване и полиране на огледала",
      "Изхвърляне на боклук",
    ],
    prices: [{ label: "Цена", price: "3€/кв" }],
  },
  {
    id: "dalboko",
    title: "Дълбоко почистване",
    desc: "Цялостно почистване с парна дезинфекция, идеално преди събития, срещи или на тримесечие.",
    includes: [
      "Прахосмукиране на твърди и меки подови настилки",
      "Мокро почистване на твърди подови настилки",
      "Дълбоко почистване на тоалетни и санитарни помещения + дезинфекция с пара",
      "Почистване и обезпрашаване на бюра и мебели",
      "Измиване на прозорци и дограми",
      "Почистване на врати, каси, брави, контакти и отоплителни тела + дезинфекция с пара на контактни точки",
      "Почистване на преградни стъклени стени и парапети",
      "Почистване на осветителни тела и труднодостъпни точки",
      "Почистване на кухня и кухненски уреди (вътре) + дезинфекция с пара",
      "Почистване и полиране на огледала",
      "Изхвърляне на боклук",
    ],
    prices: [{ label: "Цена", price: "5€/кв" }],
  },
];

const faq = [
  { q: "Можете ли да чистите извън работно време?", a: "Да, работим вечер, рано сутрин или през уикенда. Без да пречим на работния процес на вашия екип." },
  { q: "Трябва ли договор за абонамент?", a: "Не. Можете да прекратите по всяко време без неустойки. Таксуване само за реално извършените посещения." },
  { q: "Какви препарати използвате в офис среда?", a: "Само сертифицирани еко препарати Tana Professional. Без силни миризми, безопасни за офис среда." },
];

export default function OfisiPage() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero-bg-image hero-bg-ofisi" style={{ backgroundImage: "url(/office_gleam_desktop.webp)" }} aria-hidden="true" />
        <div className="hero-inner">
          <div className="hero-content">
            <Reveal>
              <div className="hero-text">
                <span className="section-label" style={{ color: "#FFFFFF" }}>Почистване на офиси в София</span>
                <h1 id="hero-heading">
                  <span style={{ background: "#192d45", color: "#FFFFFF", padding: "6px 16px", borderRadius: "8px", display: "inline-block" }}>
                    Професионално чистене на офиси
                  </span>
                </h1>
                <p>
                  Чистота, която впечатлява клиенти и създава по-здравословна работна среда. Гъвкав график, фиксиран екип.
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

      <section style={{ background: "#192d45", padding: "32px 0" }}>
        <div style={{ maxWidth: "1080px", margin: "0 auto", padding: "0 24px", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", textAlign: "center" }}>
          {[{ v: "200+", l: "Офиса в София" }, { v: "5+", l: "Години опит" }, { v: "100%", l: "Еко препарати" }, { v: "24ч", l: "Гаранция" }].map((s) => (
            <div key={s.l}><div style={{ fontFamily: "Chillax, serif", fontSize: "clamp(1.75rem, 3vw, 2.5rem)", fontWeight: 700, color: "#FFFFFF", lineHeight: 1 }}>{s.v}</div><div style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.7)", marginTop: "4px" }}>{s.l}</div></div>
          ))}
        </div>
      </section>

      <section className="dmp-section">
        <div className="dmp-wrap">
          <div className="dmp-heading">
            <h2>Какво предлагаме за вашия офис</h2>
            <p>Изберете услуга според нуждите на бизнеса ви. Всички цени включват еко препарати и професионална техника.</p>
            <p style={{ color: "#1A7A4C", fontWeight: 700, fontSize: "1rem", margin: "14px 0 0" }}>
              ✓ Получавате 1 месец тестов период, преди подписване на договор.
            </p>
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

      <section style={{ background: "#FFFFFF", padding: "48px 0" }}>
        <div style={{ maxWidth: "1080px", margin: "0 auto", padding: "0 24px" }}>
          <h2 style={{ color: "#0B1D3A", fontSize: "clamp(1.75rem, 3vw, 2.25rem)", fontWeight: 700, marginBottom: "32px", textAlign: "center" }}>Защо да изберете нас</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", maxWidth: "700px", margin: "0 auto" }}>
            {[{ icon: "ph-clock", text: "Гъвкав график, чистим когато вие сте свободни" }, { icon: "ph-shield-check", text: "Застраховани служители и пълна отговорност" }, { icon: "ph-users", text: "Специален екип за вашия офис" }, { icon: "ph-leaf", text: "Еко препарати без допълнително заплащане" }].map((item) => (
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
          <div className="steps-grid">
            {[{ num: "1", t: "Заявете безплатен оглед", d: "Обадете ни се или попълнете формата. Идваме и оценяваме обекта." }, { num: "2", t: "Получете точна оферта", d: "Изпращаме детайлна оферта с фиксирана цена до 1 час." }, { num: "3", t: "Насладете се на чистотата", d: "Екипът идва в удобно за вас време. Вие се фокусирате върху бизнеса." }].map((p) => (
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

      <section style={{ background: "#1344B8", padding: "48px 0", textAlign: "center" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto", padding: "0 24px" }}>
          <h2 style={{ color: "#FFFFFF", fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 700, marginBottom: "12px" }}>Готови ли сте за по-чист офис?</h2>
          <p style={{ color: "rgba(255,255,255,0.8)", marginBottom: "24px", fontSize: "1.05rem" }}>Безплатен оглед и точна оферта до 1 час. Без ангажименти.</p>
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
