import Reveal from "./reveal";

const steps = [
  {
    num: "01",
    icon: "ph-phone",
    title: "Обадете се или направете запитване",
    desc: "Свържете се с нас за безплатен оглед. Ще обсъдим нуждите ви и ще определим най-добрия план за почистване.",
  },
  {
    num: "02",
    icon: "ph-file-text",
    title: "Получете точна оферта",
    desc: "Изпращаме ви детайлна оферта с фиксирана цена. Без скрити такси, без изненади. Пълна прозрачност.",
  },
  {
    num: "03",
    icon: "ph-sparkle",
    title: "Насладете се на резултата",
    desc: "Отпуснете се и се насладете на безупречно чист дом или офис. Ние се грижим за чистотата, вие за важните неща.",
  },
];

export default function Steps() {
  return (
    <section className="steps-section" aria-label="Как работи">
      <div className="container-wide">
        <div style={{ textAlign: "center", marginBottom: "16px" }}>
          <span className="section-label">Как работи</span>
          <h2 style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", fontWeight: 700, color: "#0B1D3A" }}>
            Три лесни стъпки до чистия дом
          </h2>
        </div>

        <Reveal>
          <div className="steps-grid">
            {steps.map((step) => (
              <div key={step.num} className="step-card">
                <div className="step-number">{step.num}</div>
                <div className="step-icon">
                  <i className={`ph ${step.icon}`} aria-hidden="true" />
                </div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
