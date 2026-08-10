"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { usePathname } from "next/navigation";
import { navItems } from "./data";

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [expandedMobile, setExpandedMobile] = useState<Set<string>>(new Set());
  const [clickedDropdown, setClickedDropdown] = useState<string | null>(null);
  const clickTimers = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  // Close dropdown when clicking outside
  useEffect(() => {
    if (!clickedDropdown) return;
    const close = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('.has-dropdown')) setClickedDropdown(null);
    };
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, [clickedDropdown]);

  const closeMobileNav = useCallback(() => setMobileOpen(false), []);

  const toggleMobileSub = (label: string) => {
    setExpandedMobile((prev) => {
      const next = new Set(prev);
      if (next.has(label)) next.delete(label);
      else next.add(label);
      return next;
    });
  };

  const handleDropdownClick = (e: React.MouseEvent, label: string, href: string) => {
    const timer = clickTimers.current.get(label);
    if (timer) {
      // Double click — navigate
      clearTimeout(timer);
      clickTimers.current.delete(label);
      setClickedDropdown(null);
      window.location.href = href;
      return;
    }
    // Single click — show dropdown
    e.preventDefault();
    setClickedDropdown(label);
    // Reset after 500ms so single clicks keep working
    clickTimers.current.set(label, setTimeout(() => {
      clickTimers.current.delete(label);
    }, 500));
  };

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`} role="banner">
      <div className="header-inner">
        <a href="/" className="logo">
          <img src="/white-logo.svg" alt="GleamClean" />
        </a>

        <nav aria-label="Основна навигация">
          <ul className="nav-list">
            {navItems.map((item) => (
              <li
                key={item.href}
                className={`nav-item${item.children ? " has-dropdown" : ""}${clickedDropdown === item.label ? " dropdown-open" : ""}`}
              >
                <a
                  href={item.href}
                  className={`nav-link${pathname === item.href ? " active" : ""}`}
                  onClick={item.children ? (e) => handleDropdownClick(e, item.label, item.href) : undefined}
                  {...(pathname === item.href ? { "aria-current": "page" as const } : {})}
                >
                  {item.label}
                  {item.children && <i className="ph ph-caret-down nav-chevron" aria-hidden="true" />}
                </a>
                {item.children && (
                  <div className="nav-dropdown">
                    {item.children.map((child) => (
                      <a
                        key={child.href}
                        href={child.href}
                        className={`nav-dropdown-link${pathname === child.href ? " active" : ""}`}
                      >
                        {child.label}
                      </a>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-controls">
          <a href="tel:0889544664" className="header-phone">
            <i className="ph ph-phone" />
            0889 544 664
          </a>

          <button
            className={`hamburger${mobileOpen ? " active" : ""}`}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Затвори меню" : "Отвори меню"}
            aria-expanded={mobileOpen}
            type="button"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      <div className={`mobile-nav${mobileOpen ? " open" : ""}`} aria-hidden={!mobileOpen}>
        <button
          className="mobile-nav-close"
          onClick={closeMobileNav}
          aria-label="Затвори меню"
          type="button"
        >
          <i className="ph ph-x" style={{ fontSize: "22px", color: "#FFFFFF" }} />
        </button>
        <nav className="mobile-nav-list" aria-label="Мобилна навигация">
          {navItems.map((item) => (
            <div key={item.href} className="mobile-nav-item-wrap">
              <div className="mobile-nav-row">
                <a
                  href={item.href}
                  className="mobile-nav-link"
                  onClick={item.children ? (e) => {
                    e.preventDefault();
                    toggleMobileSub(item.label);
                  } : closeMobileNav}
                  onDoubleClick={item.children ? () => {
                    closeMobileNav();
                    window.location.href = item.href;
                  } : undefined}
                >
                  {item.label}
                </a>
                {item.children && (
                  <button
                    className={`mobile-nav-toggle${expandedMobile.has(item.label) ? " open" : ""}`}
                    onClick={(e) => { e.preventDefault(); toggleMobileSub(item.label); }}
                    aria-label={`Разшири ${item.label}`}
                    type="button"
                  >
                    <i className="ph ph-caret-down" />
                  </button>
                )}
              </div>
              {item.children && (
                <div className={`mobile-nav-sub${expandedMobile.has(item.label) ? " open" : ""}`}>
                  {item.children.map((child) => (
                    <a
                      key={child.href}
                      href={child.href}
                      className="mobile-nav-sublink"
                      onClick={closeMobileNav}
                    >
                      {child.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        <a href="/kontakt#contact-form" className="mobile-nav-cta" style={{ background: "#1344B8", marginBottom: "12px" }} onClick={closeMobileNav}>
          <i className="ph ph-paper-plane-tilt" />
          Запитване
        </a>
        <a href="tel:0889544664" className="mobile-nav-cta" onClick={closeMobileNav}>
          <i className="ph ph-phone" />
          Свържи се с нас
        </a>
      </div>
    </header>
  );
}
