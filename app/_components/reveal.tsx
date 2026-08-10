"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  /** Delay in ms before the element becomes visible. */
  delay?: number;
  /** When true, each child gets an auto-incrementing stagger delay (100ms per child). */
  stagger?: boolean;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  stagger,
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const timer = setTimeout(() => setVisible(true), delay);
          observer.unobserve(node);
          return () => clearTimeout(timer);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [delay]);

  /* Staggered mode: outer div carries layout class, children each get reveal + staggered transitionDelay */
  if (stagger) {
    const kids = Array.isArray(children) ? children : [children];
    return (
      <div ref={ref} className={className}>
        {kids.map((child, i) => (
          <div
            key={i}
            className={`reveal ${visible ? "visible" : ""}`}
            style={{ transitionDelay: `${i * 100}ms` }}
          >
            {child}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

export default Reveal;
