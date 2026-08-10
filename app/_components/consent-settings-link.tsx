"use client";

/**
 * ConsentSettingsLink — a client-side link/button that triggers the consent
 * banner to re-display so users can change their cookie preferences.
 *
 * GDPR Article 7(3): withdrawing consent must be as easy as giving it.
 */
export default function ConsentSettingsLink() {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.dispatchEvent(new Event("gleamclean:show-consent"));
  };

  return (
    <a href="#" onClick={handleClick} className="footer-link">
      Настройки на бисквитки
    </a>
  );
}
