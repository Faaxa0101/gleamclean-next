"use client";

import { useState } from "react";
import Reveal from "./reveal";

interface FaqItem {
  q: string;
  a: string;
}

export default function Faq({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="faq-section" aria-labelledby="faq-heading">
      <div className="container-narrow">
        <span className="section-label" style={{ textAlign: "center", display: "block", fontSize: "0.875rem", marginBottom: "16px" }}>
          Често задавани въпроси
        </span>
        <h2 id="faq-heading" style={{ textAlign: "center", marginBottom: "48px", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700 }}>
          Имате въпроси? Ние имаме отговори.
        </h2>

        <Reveal>
          <div className="faq-list">
            {items.map((item, i) => (
              <div
                key={i}
                className={`faq-item${openIndex === i ? " open" : ""}`}
              >
                <button
                  className="faq-question"
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  aria-expanded={openIndex === i}
                >
                  <span>{item.q}</span>
                  <div className="faq-icon">
                    <i className={`ph ${openIndex === i ? "ph-minus" : "ph-plus"}`} />
                  </div>
                </button>
                <div className="faq-answer">
                  <div className="faq-answer-content">{item.a}</div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
