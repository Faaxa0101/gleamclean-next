import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Общи условия, GleamClean",
  description: "Общи условия за ползване на услугите на GleamClean. Професионално почистване в София.",
  alternates: {
    canonical: "/obshti-uslovia",
  },
};

export default function TermsPage() {
  return (
    <section style={{ marginTop: "129px", background: "#FFFFFF", padding: "64px 0", color: "#0B1D3A" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "0 24px", lineHeight: 1.7 }}>
        <h1 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, marginBottom: "32px", color: "#0B1D3A" }}>Общи условия</h1>

        <h2 style={{ fontSize: "1.5rem", fontWeight: 600, marginTop: "32px", marginBottom: "12px", color: "#0B1D3A" }}>1. Предмет</h2>
        <p>GleamClean предоставя професионални услуги по почистване на домове, офиси и търговски обекти. Настоящите условия уреждат отношенията между GleamClean и клиента.</p>

        <h2 style={{ fontSize: "1.5rem", fontWeight: 600, marginTop: "32px", marginBottom: "12px", color: "#0B1D3A" }}>2. Цени и плащане</h2>
        <p>Цените са в евро и се определят на база квадратура и вид услуга. Плащането се извършва в брой или по банков път след извършване на услугата, освен ако не е договорено друго.</p>

        <h2 style={{ fontSize: "1.5rem", fontWeight: 600, marginTop: "32px", marginBottom: "12px", color: "#0B1D3A" }}>3. Отмяна и промяна</h2>
        <p>Клиентът може да отмени или промени часа на посещение без такса до 24 часа преди уговорения час. При по-късна отмяна се дължи 50% от стойността.</p>

        <h2 style={{ fontSize: "1.5rem", fontWeight: 600, marginTop: "32px", marginBottom: "12px", color: "#0B1D3A" }}>4. Гаранция</h2>
        <p>Ако клиентът не е доволен от резултата, GleamClean ще извърши повторно почистване безплатно в рамките на 24 часа.</p>

        <h2 style={{ fontSize: "1.5rem", fontWeight: 600, marginTop: "32px", marginBottom: "12px", color: "#0B1D3A" }}>5. Отговорност</h2>
        <p>GleamClean носи пълна отговорност за качеството на услугата. Всички служители са застраховани.</p>

        <p style={{ marginTop: "40px", fontSize: "0.875rem", color: "#6B7280" }}>Последна актуализация: Юни 2026</p>
      </div>
    </section>
  );
}
