import { navItems, services } from "./data";
import ConsentSettingsLink from "./consent-settings-link";

export function Footer() {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container-wide">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <a href="/" className="flex items-center gap-3">
              <img
                src="/white-logo.svg"
                alt="GleamClean"
                width={60}
                height={60}
              />
            </a>
            <p className="footer-tagline">
              Професионално почистване в София с екологични препарати. Доверете се на качество и грижа за вашия дом и бизнес.
            </p>
          </div>

          {/* Nav */}
          <div>
            <h4 className="footer-heading">Навигация</h4>
            <ul className="footer-links">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="footer-link">
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="/blog" className="footer-link">
                  Блог
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="footer-heading">Услуги</h4>
            <ul className="footer-links">
              {services.map((s) => (
                <li key={s.href}>
                  <a href={s.href} className="footer-link">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="footer-heading">Контакти</h4>
            <div className="flex flex-col gap-3">
              <p className="footer-contact-item">
                София, България
              </p>
              <a href="tel:0889544664" className="footer-contact-item footer-phone">
                0889 544 664
              </a>
              <a href="mailto:office@gleamclean.bg" className="footer-contact-item">
                office@gleamclean.bg
              </a>
              <div style={{ marginTop: "0.5rem" }}>
                <span style={{ fontWeight: 600, display: "block", marginBottom: "8px", color: "rgba(255,255,255,0.9)" }}>Работно време</span>
                <div style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.7)", lineHeight: 1.8 }}>
                  <div>Понеделник-Петък: 8:00-18:00</div>
                  <div>Събота: 9:00-14:00</div>
                  <div>Неделя: Почивен ден</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer-bottom">
          <div className="footer-bottom-links">
            <span>&copy; 2024 GleamClean. Всички права запазени.</span>
            <span className="footer-bottom-sep" aria-hidden="true" />
            <a href="/politika-za-poveritelnost" className="footer-link">
              Поверителност
            </a>
            <span className="footer-bottom-sep" aria-hidden="true" />
            <a href="/obshti-uslovia" className="footer-link">
              Общи условия
            </a>
            <span className="footer-bottom-sep" aria-hidden="true" />
            <a href="/biskvitki" className="footer-link">
              Бисквитки
            </a>
            <span className="footer-bottom-sep" aria-hidden="true" />
            <ConsentSettingsLink />
            <span className="footer-bottom-sep" aria-hidden="true" />
            <span>maistor.faaxa.com</span>
          </div>
          <div className="footer-eco">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3 14 5 10 7.17 6.5 9.5" />
            </svg>
            <span>Еко препарати</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
