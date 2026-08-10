import Reveal from "./reveal";

const stats = [
  { value: "500+", label: "Доволни клиенти в София" },
  { value: "5+", label: "Години опит в почистването" },
  { value: "100%", label: "Еко препарати във всяко почистване" },
  { value: "24ч", label: "Гаранция за повторно почистване" },
];

export default function StatsProof() {
  return (
    <section className="section stats-section" aria-label="Резултати">
      <div className="container-wide">
        <Reveal>
          <div className="stats-grid">
            {stats.map((stat) => (
              <div key={stat.label} className="stat-card">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
