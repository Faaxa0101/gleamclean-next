"use client";

import Reveal from "./reveal";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div
        className="hero-bg-image"
        style={{ backgroundImage: "url(/gleam-clean.svg)" }}
        aria-hidden="true"
      />

      <div className="hero-inner">
        <div className="hero-content">
          <Reveal>
            <div className="hero-text">
              <span className="section-label" style={{ color: "#FFFFFF" }}>GleamClean</span>
              <h1 id="hero-heading">
                <span style={{ background: "#192d45", color: "#FFFFFF", padding: "6px 16px", borderRadius: "8px", display: "inline-block" }}>
                  Професионално ЕКО Почистване в София
                </span>
              </h1>
              <p>
                Сертифицирани еко препарати. Без химия, без мирис, без
                компромиси.<br className="hero-br" /> Връщаме ви свободното
                време и дома, в който наистина дишате.
              </p>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="hero-ctas">
              <a href="tel:0889544664" className="btn-primary btn-lg">
                0889 544 664
              </a>
              <Link href="/kontakt#contact-form" className="btn-secondary btn-lg" style={{ background: "#1A7A4C", borderColor: "#1A7A4C", color: "#FFFFFF" }}>Направете запитване</Link>
            </div>
          </Reveal>

          <div className="hero-reviews" style={{ marginTop: "28px", display: "flex", justifyContent: "center" }}>
            <a href="https://share.google/CAinTtcWQmux39WZd" target="_blank" rel="noopener noreferrer">
              <img src="/googlereviews.svg" alt="Google Reviews" style={{ height: "72px", width: "auto" }} />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
