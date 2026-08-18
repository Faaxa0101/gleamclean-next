import type { Metadata } from "next";
import Faq from "../_components/faq";
import ContactForm from "../_components/contact-form";
import Testimonials from "../_components/testimonials";

export const metadata: Metadata = {
  title: "Контакти, GleamClean | Заявете почистване в София",
  description: "Свържете се с GleamClean. Телефон 0889 544 664, email office@gleamclean.bg. Професионално почистване в София и околностите. Заявете безплатна оферта до 1 час.",
  alternates: {
    canonical: "/kontakt",
  },
};

const faq = [
  { q: "Колко бързо ще получа оферта?", a: "Отговаряме до 1 час в работно време (Пн-Пт, 8:00-18:00). Ще получите точна цена преди да започнем, без изненади." },
  { q: "Мога ли да получа оферта по телефона?", a: "Да, обадете ни се на 0889 544 664 и ние ще ви консултираме веднага. Можете и да попълните формата." },
  { q: "Какви зони обслужвате?", a: "София и околностите. За райони извън София, моля свържете се с нас за индивидуална оферта." },
];

export default function KontaktPage() {
  return (
    <>
      {/* Hero */}
      <section style={{ marginTop: "129px", background: "#192d45", padding: "56px 0" }}>
        <div style={{ maxWidth: "1080px", margin: "0 auto", padding: "0 24px" }}>
          <span style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", display: "block", marginBottom: "12px" }}>Контакти</span>
          <h1 style={{ color: "#FFFFFF", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, marginBottom: "12px" }}>Свържете се с нас</h1>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "1.1rem", maxWidth: "520px" }}>Оставете ни вашите данни и ще ви отговорим до 1 час с точна оферта. Работим в цяла София и околностите.</p>
        </div>
      </section>

      {/* Contact cards + form */}
      <section style={{ background: "#F8FAFC", padding: "56px 0" }}>
        <div style={{ maxWidth: "1080px", margin: "0 auto", padding: "0 24px" }}>
          <div className="kontakt-grid">
            {/* Info cards */}
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "16px", height: "100%" }}>
              <div style={{ background: "#FFFFFF", borderRadius: "14px", padding: "28px 24px", border: "1px solid #E5E7EB", display: "flex", alignItems: "flex-start", gap: "14px", flex: 1 }}>
                <div style={{ width: "44px", height: "44px", borderRadius: "12px", background: "#EBF0FA", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <i className="ph ph-phone" style={{ fontSize: "22px", color: "#1344B8" }} />
                </div>
                <div>
                  <div style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#9CA3AF", marginBottom: "4px" }}>Телефон</div>
                  <a href="tel:0889544664" style={{ fontFamily: "Chillax, serif", fontSize: "1.3rem", fontWeight: 600, color: "#0B1D3A", textDecoration: "none" }}>0889 544 664</a>
                  <div style={{ fontSize: "0.8rem", color: "#9CA3AF", marginTop: "2px" }}>Пн-Пт, 8:00-18:00</div>
                </div>
              </div>

              <div style={{ background: "#FFFFFF", borderRadius: "14px", padding: "28px 24px", border: "1px solid #E5E7EB", display: "flex", alignItems: "flex-start", gap: "14px", flex: 1 }}>
                <div style={{ width: "44px", height: "44px", borderRadius: "12px", background: "#E6F4EC", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <i className="ph ph-envelope" style={{ fontSize: "22px", color: "#1A7A4C" }} />
                </div>
                <div>
                  <div style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#9CA3AF", marginBottom: "4px" }}>Email</div>
                  <a href="mailto:office@gleamclean.bg" style={{ fontSize: "1rem", color: "#0B1D3A", textDecoration: "none" }}>office@gleamclean.bg</a>
                  <div style={{ fontSize: "0.8rem", color: "#9CA3AF", marginTop: "2px" }}>Отговаряме до 1 час</div>
                </div>
              </div>

              <div style={{ background: "#FFFFFF", borderRadius: "14px", padding: "28px 24px", border: "1px solid #E5E7EB", display: "flex", alignItems: "flex-start", gap: "14px", flex: 1 }}>
                <div style={{ width: "44px", height: "44px", borderRadius: "12px", background: "#FFF8EB", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <i className="ph ph-map-pin" style={{ fontSize: "22px", color: "#D97706" }} />
                </div>
                <div>
                  <div style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#9CA3AF", marginBottom: "4px" }}>Зона на обслужване</div>
                  <div style={{ fontSize: "1rem", color: "#0B1D3A", fontWeight: 500 }}>София и околностите</div>
                  <div style={{ fontSize: "0.8rem", color: "#9CA3AF", marginTop: "2px" }}>Всички квартали на града</div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div style={{ background: "#FFFFFF", borderRadius: "16px", padding: "36px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)", border: "1px solid #E5E7EB" }}>
              <h2 style={{ color: "#0B1D3A", fontSize: "1.35rem", fontWeight: 700, marginBottom: "6px" }}>Заявете безплатна оферта</h2>
              <p style={{ color: "#6B7280", fontSize: "0.9rem", marginBottom: "24px" }}>Ще ви отговорим с точна цена до 1 час</p>
              <ContactForm />
            </div>
          </div>

          {/* Map card */}
          <div style={{ marginTop: "32px", background: "#FFFFFF", borderRadius: "16px", padding: "8px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)", border: "1px solid #E5E7EB" }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d187673.05184854312!2d23.153003328823736!3d42.695432035579514!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40aa8682cb317bf5%3A0x400a01269bf5e60!2z0KHQvtGE0LjRjw!5e0!3m2!1sbg!2sbg!4v1717000000000"
              width="100%"
              height="280"
              style={{ border: "none", display: "block", borderRadius: "12px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Карта на София"
            />
          </div>
        </div>
      </section>

      <Testimonials />
      <Faq items={faq} />
    </>
  );
}
