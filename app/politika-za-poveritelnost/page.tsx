import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Политика за поверителност, GleamClean",
  description: "Политика за поверителност и защита на личните данни на GleamClean. GDPR съвместима.",
  alternates: {
    canonical: "/politika-za-poveritelnost",
  },
};

export default function PrivacyPage() {
  return (
    <section style={{ marginTop: "129px", background: "#FFFFFF", padding: "64px 0", color: "#0B1D3A" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "0 24px", lineHeight: 1.7 }}>
        <h1 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, marginBottom: "32px", color: "#0B1D3A" }}>Политика за поверителност</h1>
        <p style={{ marginBottom: "16px" }}>Настоящата Политика за поверителност описва как GleamClean събира, използва и защитава личните данни на своите клиенти и посетители на уебсайта.</p>

        <h2 style={{ fontSize: "1.5rem", fontWeight: 600, marginTop: "32px", marginBottom: "12px", color: "#0B1D3A" }}>1. Администратор на лични данни</h2>
        <p>GleamClean, с адрес гр. София, email: office@gleamclean.bg, телефон: 0889 544 664.</p>

        <h2 style={{ fontSize: "1.5rem", fontWeight: 600, marginTop: "32px", marginBottom: "12px", color: "#0B1D3A" }}>2. Какви данни събираме</h2>
        <ul style={{ paddingLeft: "20px" }}>
          <li>Име и фамилия</li>
          <li>Телефонен номер</li>
          <li>Email адрес</li>
          <li>Адрес за извършване на услугата</li>
          <li>Информация за типа и обема на почистване</li>
        </ul>

        <h2 style={{ fontSize: "1.5rem", fontWeight: 600, marginTop: "32px", marginBottom: "12px", color: "#0B1D3A" }}>3. Цели на обработка</h2>
        <p>Личните данни се обработват за: изготвяне на оферти, изпълнение на договорени услуги, комуникация с клиента, издаване на фактури.</p>

        <h2 style={{ fontSize: "1.5rem", fontWeight: 600, marginTop: "32px", marginBottom: "12px", color: "#0B1D3A" }}>4. Срок на съхранение</h2>
        <p>Данните се съхраняват за срок от 5 години след последната услуга, съгласно счетоводното законодателство.</p>

        <h2 style={{ fontSize: "1.5rem", fontWeight: 600, marginTop: "32px", marginBottom: "12px", color: "#0B1D3A" }}>5. Вашите права</h2>
        <p>Имате право на достъп, коригиране, изтриване, ограничаване на обработката и преносимост на данните. За искания: office@gleamclean.bg.</p>

        <h2 style={{ fontSize: "1.5rem", fontWeight: 600, marginTop: "32px", marginBottom: "12px", color: "#0B1D3A" }}>6. Бисквитки и проследяване</h2>
        <p>Уебсайтът използва бисквитки за анализ на трафика (Google Analytics) и маркетинг (Google Ads) с вашето предварително съгласие. Без съгласие се зареждат само задължителните бисквитки, необходими за функционирането на сайта. Използваме Google Consent Mode v2, който гарантира, че проследяващите бисквитки не се активират преди да дадете съгласие. За пълна информация вижте нашата{" "}
          <a href="/biskvitki" style={{ color: "#1344B8", textDecoration: "underline" }}>Политика за бисквитки</a>.</p>

        <h2 style={{ fontSize: "1.5rem", fontWeight: 600, marginTop: "32px", marginBottom: "12px", color: "#0B1D3A" }}>7. Жалби</h2>
        <p>Имате право да подадете жалба до Комисията за защита на личните данни (cpdp.bg).</p>

        <p style={{ marginTop: "40px", fontSize: "0.875rem", color: "#6B7280" }}>Последна актуализация: Юни 2026</p>
      </div>
    </section>
  );
}
