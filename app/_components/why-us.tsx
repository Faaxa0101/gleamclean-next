"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "./reveal";
import { whyItems } from "./data";

export default function WhyUs() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 1;
    }
  }, []);

  // Lazy-load and play the video only when the section is near the
  // viewport (autoPlay would otherwise download it on every page load).
  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current || !textRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionHeight = rect.height;
      const windowH = window.innerHeight;
      const scrolled = windowH - rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / (windowH + sectionHeight)));
      setOffset(progress * 30 - 15);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section ref={sectionRef} className="why-section" aria-labelledby="why-heading">
      <div className="container-wide">
        <div className="why-grid">
          <div className="why-image" aria-hidden="true">
            <video
              ref={videoRef}
              src="/why-us-cleaning.mp4"
              poster="/why-us-poster.jpg"
              loop
              muted
              playsInline
              preload="none"
              style={{ width: "100%", maxWidth: "285px", borderRadius: "24px", display: "block", margin: "0 auto" }}
            />
          </div>

          <div ref={textRef} style={{ transform: `translateY(${offset}px)`, transition: "transform 100ms linear" }}>
            <span className="section-label" style={{ color: "#1A7A4C" }}>Защо GleamClean</span>
            <h2 id="why-heading" className="why-heading">
              Чистота, на която можете да разчитате
            </h2>

            <div className="why-list">
              <Reveal stagger>
                {whyItems.map((item) => (
                  <div className="why-item" key={item.title}>
                    <div className="why-check">
                      <i className="ph ph-check-circle" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="why-item-title">{item.title}</h3>
                      <p className="why-item-desc">{item.description}</p>
                    </div>
                  </div>
                ))}
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
