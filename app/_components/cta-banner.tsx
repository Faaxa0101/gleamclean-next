import Link from "next/link";
import Reveal from "./reveal";

export default function CTABanner() {
  return (
    <section className="cta-banner" aria-labelledby="cta-heading">
      <div className="container-narrow">
        <Reveal>
          <h2 id="cta-heading">
            Готови ли сте за дом, в който наистина можете да дишате?
          </h2>
          <p>Заявете първото си почистване днес.</p>
          <Link href="/kontakt" className="btn-primary btn-lg" style={{ background: "#1A7A4C", color: "#FFFFFF" }}>
            Заявете сега
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
