import type { Metadata } from "next";
import Faq from "../_components/faq";
import Testimonials from "../_components/testimonials";

export const metadata: Metadata = {
  title: "За нас, GleamClean | Екип, мисия, ценности",
  description: "За GleamClean, екип от професионалисти в почистването. Сертифицирани еко препарати, 5+ години опит в София.",
  alternates: {
    canonical: "/za-nas",
  },
};

const values = [
  { icon: "ph-shield-check", title: "Доверие", desc: "Давате ни ключовете от дома си. Това не е малко нещо. Всеки наш служител е проверен, обучен и застрахован." },
  { icon: "ph-star", title: "Качество", desc: "Не бързаме. Всеки обект се почиства по стандарт, не по часовник. Ако не сте доволни, идваме пак. Безплатно." },
  { icon: "ph-leaf", title: "Грижа за природата", desc: "Всеки препарат е биоразградим. Всяка бутилка подлежи на рециклиране. Това е начинът, по който правим бизнес." },
];

const faq = [
  { q: "Кои сте вие?", a: "GleamClean е професионална компания за почистване в София с над 5 години опит. Работим с трудови договори, не с подизпълнители." },
  { q: "Какви препарати използвате?", a: "Само сертифицирани еко препарати Tana Professional и Green Care Professional. Без фосфати, хлор и амоняк." },
  { q: "Имате ли застраховка?", a: "Да, напълно застраховани сме. Всеки наш служител е застрахован, а ние носим пълна отговорност." },
];

export default function ZaNasPage() {
  return (
    <>
      <section style={{ marginTop: "129px", background: "#192d45", padding: "64px 0 32px" }}>
        <div style={{ maxWidth: "1080px", margin: "0 auto", padding: "0 24px" }}>
          <span style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", display: "block", marginBottom: "12px" }}>За нас</span>
          <h1 style={{ color: "#FFFFFF", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, marginBottom: "16px" }}>Чистота, на която можете да разчитате</h1>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "1.125rem", maxWidth: "560px", marginBottom: "36px" }}>GleamClean е основан с една проста мисия: професионално почистване, достъпно за всеки, с препарати безопасни за цялото семейство.</p>
          <div className="zanas-stats-grid">
            {[{ v: "500+", l: "Доволни клиенти" }, { v: "5+", l: "Години опит" }, { v: "100%", l: "Еко препарати" }].map((s) => (
              <div key={s.l}><div style={{ fontFamily: "Chillax, serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "#FFFFFF", lineHeight: 1 }}>{s.v}</div><div style={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.7)", marginTop: "4px" }}>{s.l}</div></div>
            ))}
          </div>
        </div>
      </section>

      <section className="zanas-team-section" style={{ background: "#FFFFFF", padding: "0 0 56px" }}>
        <div className="zanas-team-grid" style={{ maxWidth: "1080px", margin: "0 auto", padding: "0 24px" }}>
          <div>
            <h2 style={{ color: "#0B1D3A", fontSize: "clamp(1.75rem, 3vw, 2.25rem)", fontWeight: 700, marginBottom: "20px" }}>Екипът зад чистотата</h2>
            <p style={{ color: "#4B5563", fontSize: "1.05rem", lineHeight: 1.65, marginBottom: "16px" }}>
              Ние сме екип от професионалисти, за които чистотата е призвание, а не просто работа. Всеки член на GleamClean преминава обучение, проверка и носи отговорност за резултата.
            </p>
            <p style={{ color: "#6B7280", fontSize: "0.95rem", lineHeight: 1.6, marginBottom: "20px" }}>
              Работим с постоянни екипи, вие ще виждате едни и същи лица при всяко посещение. Те познават дома ви, знаят какво е важно за вас и се грижат за всеки детайл.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
              {["Проверени и застраховани", "Обучени професионалисти", "Постоянен екип", "Гаранция за качество"].map((t) => (
                <span key={t} style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "0.85rem", color: "#0B1D3A", background: "#F4F7FC", padding: "8px 14px", borderRadius: "9999px" }}>
                  <i className="ph ph-check-circle" style={{ color: "#1A7A4C", fontSize: "16px" }} /> {t}
                </span>
              ))}
            </div>
          </div>
          <div style={{ borderRadius: "16px", overflow: "hidden" }}>
            <img src="/gleam1/services/expert.webp" alt="Екипът на GleamClean" style={{ width: "100%", height: "auto", display: "block" }} />
          </div>
        </div>
      </section>

      <section style={{ background: "#F9FAFB", padding: "56px 0" }}>
        <div style={{ maxWidth: "1080px", margin: "0 auto", padding: "0 24px" }}>
          <h2 style={{ color: "#0B1D3A", fontSize: "clamp(1.75rem, 3vw, 2.25rem)", fontWeight: 700, marginBottom: "36px", textAlign: "center" }}>Нашите ценности</h2>
          <div className="zanas-values-grid">
            {values.map((v) => (
              <div key={v.title} className="value-card"
                style={{ background: "#FFFFFF", borderRadius: "14px", padding: "32px 24px", textAlign: "center", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
                <div className="value-icon" style={{ width: "56px", height: "56px", borderRadius: "50%", background: "#EBF0FA", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", color: "#1344B8" }}>
                  <i className={`ph ${v.icon}`} style={{ fontSize: "26px" }} />
                </div>
                <h3 style={{ color: "#0B1D3A", fontSize: "1.25rem", fontWeight: 600, marginBottom: "8px" }}>{v.title}</h3>
                <p style={{ color: "#5A6880", fontSize: "0.9rem", lineHeight: 1.5 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Faq items={faq} />

      <Testimonials />
    </>
  );
}
