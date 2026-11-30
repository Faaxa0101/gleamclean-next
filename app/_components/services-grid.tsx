import Reveal from "./reveal";
import Link from "next/link";

const categories = [
  {
    title: "Почистване на домове",
    href: "/uslugi/domove",
    icon: "ph-house",
    items: [
      { label: "Основно почистване", price: "от 3€/кв", href: "/uslugi/domove#osnovno" },
      { label: "Дълбоко почистване", price: "от 5€/кв", href: "/uslugi/domove#dalboko" },
      { label: "Почистване на дивани", price: "от 15€", href: "/uslugi/domove#divani" },
      { label: "Абонаментно почистване", price: "от 60€", href: "/uslugi/domove#abonamentno" },
      { label: "Почистване след ремонт", price: "от 5€/кв", href: "/uslugi/domove" },
    ],
  },
  {
    title: "Почистване на офиси",
    href: "/uslugi/ofisi",
    icon: "ph-buildings",
    items: [
      { label: "Основно почистване", price: "от 3€/кв", href: "/uslugi/ofisi#osnovno" },
      { label: "Дълбоко почистване", price: "от 5€/кв", href: "/uslugi/ofisi#dalboko" },
      { label: "Абонаментно почистване", price: "от 60€", href: "/uslugi/ofisi#abonamentno" },
      { label: "Прозорци и витрини", price: "от 6€/кв", href: "/uslugi/ofisi#prozorci" },
      { label: "Пране на мокети", price: "от 4€/кв", href: "/uslugi/ofisi#moketi" },
    ],
  },
  {
    title: "Допълнителни Услуги",
    href: "/uslugi/dopulnitelni-uslugi",
    icon: "ph-broom",
    items: [
      { label: "Дезинфекция с пара (срещу допълнително заплащане)", price: "от 80€", href: "/uslugi/dopulnitelni-uslugi#ozon" },
      { label: "Пране на дивани", price: "от 15€", href: "/uslugi/domove#divani" },
      { label: "Пране на матраци", price: "от 20€", href: "/uslugi/dopulnitelni-uslugi#obshto" },
      { label: "Миене на прозорци", price: "от 6€/кв", href: "/uslugi/domove#prozorci" },
      { label: "Пране на мокети", price: "от 4€/кв", href: "/uslugi/ofisi#moketi" },
    ],
  },
];

export default function ServicesGrid() {
  return (
    <section className="section services-section" aria-labelledby="services-heading">
      <div className="container-wide">
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <span className="section-label">Услуги</span>
          <h2 id="services-heading" className="services-heading">
            Какво почистваме
          </h2>
        </div>

        <Reveal>
          <div className="svc-table">
            {categories.map((cat) => (
              <div key={cat.title} className="svc-column">
                <Link href={cat.href} className="svc-col-header">
                  <span className="svc-col-icon">
                    <i className={`ph ${cat.icon}`} aria-hidden="true" />
                  </span>
                  <span>{cat.title}</span>
                </Link>
                {cat.items.map((item, i) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="svc-row"
                    style={{ animationDelay: `${i * 60}ms` }}
                  >
                    <span className="svc-row-label">{item.label}</span>
                    <span className="svc-row-price">{item.price}</span>
                    <span className="svc-row-arrow">→</span>
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </Reveal>

        <div className="steps-sub" style={{ marginTop: "48px" }}>
          <h2 style={{ color: "#FFFFFF", fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 700, marginBottom: "28px", textAlign: "center" }}>
            Три лесни стъпки до чистия дом
          </h2>
          <div className="steps-grid-sub">
            {[
              { num: "1", title: "Заявете безплатен оглед", desc: "Обадете ни се или попълнете формата. Идваме и оценяваме безплатно." },
              { num: "2", title: "Получете точна оферта", desc: "Изпращаме детайлна оферта с фиксирана цена до 1 час." },
              { num: "3", title: "Насладете се на резултата", desc: "Екипът идва в уговорения час. Вие се отпускате, ние чистим." },
            ].map((p) => (
              <div key={p.num} className="step-card-sub">
                <div className="step-num-sub">{p.num}</div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
