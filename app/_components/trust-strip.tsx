import Reveal from "./reveal";

const trustSections = [
  {
    icon: "ph-sparkle",
    label: "Гаранция за качество",
    desc: "Не сте доволни? Почистваме отново безплатно в рамките на 24 часа.",
    bg: "light-blue",
  },
  {
    icon: "ph-drop-half",
    label: "Сертифицирани еко препарати",
    desc: "Tana Professional + Green Care Professional, без допълнително заплащане",
    bg: "green",
  },
  {
    icon: "ph-clock-user",
    label: "Гъвкаво планиране",
    desc: "Записвате час онлайн за 60 секунди. Промени? Без такси до 24ч преди посещение.",
    bg: "dark-blue",
  },
];

export default function TrustStrip() {
  return (
    <section className="trust-row" aria-label="Защо да ни се доверите">
      {trustSections.map((section) => (
        <div
          key={section.label}
          className={`trust-card trust-card--${section.bg}`}
        >
          <Reveal>
            <div className="trust-icon" aria-hidden="true">
              <i className={`ph ${section.icon}`} />
            </div>
            <div className="trust-label">{section.label}</div>
            <div className="trust-desc">{section.desc}</div>
          </Reveal>
        </div>
      ))}
    </section>
  );
}
