"use client";

import Link from "next/link";
import Reveal from "./reveal";
import { pricingPlans } from "./data";

export default function PricingGrid() {
  return (
    <section className="section section-alt" aria-labelledby="pricing-heading">
      <div className="container-wide">
        {/* Section header */}
        <Reveal>
          <div className="text-center" style={{ marginBottom: "3.5rem" }}>
            <span className="section-label">GleamClean Home Club</span>
            <h2
              id="pricing-heading"
              style={{
                fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
                marginBottom: "1rem",
              }}
            >
              Почистване без уговорки. Всеки месец.
            </h2>
            <p
              style={{
                fontSize: "1.0625rem",
                color: "var(--color-text-muted)",
                maxWidth: "560px",
                marginInline: "auto",
                lineHeight: 1.7,
              }}
            >
              Изберете плана, който отговаря на вашия дом. Без скрити такси, без
              дългосрочни договори, само кристална чистота всеки месец.
            </p>
          </div>
        </Reveal>

        {/* Pricing cards grid */}
        <Reveal stagger>
          <div className="pricing-grid">
            {pricingPlans.map((plan) => {
              const isFeatured = plan.featured === true;

              return (
                <div
                  key={plan.name}
                  className={`card-ring pricing-card ${
                    isFeatured ? "pricing-card-featured" : ""
                  }`}
                >
                  {/* "Най-предпочитан" badge */}
                  {isFeatured && (
                    <span className="eco-badge pricing-badge">
                      Най-предпочитан
                    </span>
                  )}

                  {/* Plan name */}
                  <h3
                    className="pricing-plan-name"
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.375rem",
                      fontWeight: 500,
                      marginBottom: "0.5rem",
                      color: "var(--color-text)",
                    }}
                  >
                    {plan.name}
                  </h3>

                  {/* Price */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      justifyContent: "center",
                      gap: "0.25rem",
                      marginBottom: "0.25rem",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "3.5rem",
                        fontWeight: 700,
                        fontFamily: "var(--font-display)",
                        lineHeight: 1,
                        color: "var(--color-text)",
                      }}
                    >
                      {plan.price}
                    </span>
                    <span
                      style={{
                        fontSize: "1rem",
                        fontWeight: 500,
                        color: "var(--color-text-muted)",
                      }}
                    >
                      лв.
                    </span>
                  </div>
                  <span
                    style={{
                      display: "block",
                      fontSize: "0.875rem",
                      color: "var(--color-text-muted)",
                      marginBottom: "1.5rem",
                    }}
                  >
                    /месец
                  </span>

                  {/* Description */}
                  <p
                    style={{
                      fontSize: "0.9375rem",
                      color: "var(--color-text-muted)",
                      lineHeight: 1.6,
                      marginBottom: "1.75rem",
                      maxWidth: "260px",
                      textWrap: "balance",
                    }}
                  >
                    {plan.description}
                  </p>

                  {/* CTA button */}
                  <Link
                    href={plan.href}
                    className={
                      isFeatured ? "btn-primary btn-sm" : "btn-secondary btn-sm"
                    }
                  >
                    {isFeatured ? "Започнете сега" : "Научете повече"}
                  </Link>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Bottom disclaimer */}
        <Reveal delay={200}>
          <p
            style={{
              textAlign: "center",
              fontSize: "0.8125rem",
              color: "var(--color-text-faint)",
              marginTop: "2.5rem",
              lineHeight: 1.6,
            }}
          >
            Автоматично таксуване всеки месец. Можете да прекратите или
            замразите абонамента си по всяко време, без неустойки.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
