import { testimonials } from './data';
import Reveal from './reveal';

export default function Testimonials() {
  return (
    <section className="testimonial-feature">
      <div className="container-wide">
        <Reveal>
          <span className="section-label">Какво казват клиентите ни</span>
        </Reveal>

        <Reveal className="testimonial-grid" stagger delay={100}>
          {testimonials.map((t) => (
            <figure key={t.name} className="testimonial-card">
              <div className="testimonial-stars" aria-label={`${t.stars} от 5 звезди`}>
                {Array.from({ length: t.stars }, (_, i) => (
                  <span key={i} aria-hidden="true">★</span>
                ))}
              </div>

              <blockquote>{t.quote}</blockquote>

              <figcaption className="testimonial-attribution">
                <div>
                  <span className="testimonial-name">{t.name}</span>
                  <span className="testimonial-location">{t.location}</span>
                </div>
              </figcaption>
            </figure>
          ))}
        </Reveal>

        <div style={{ textAlign: "center", marginTop: "32px" }}>
          <a
            href="https://share.google/0EXEmySlUmPURo8Jx"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              padding: "14px 28px",
              background: "#1344B8",
              color: "#FFFFFF",
              borderRadius: "9999px",
              fontWeight: 600,
              fontSize: "1rem",
              textDecoration: "none",
              transition: "background 200ms var(--ease-out)",
            }}
          >
            Оставете Отзив
          </a>
        </div>
      </div>
    </section>
  );
}
