"use client";

/**
 * ConsentSettingsButton — triggers the consent banner to re-display
 * so users can change their cookie preferences. GDPR Art. 7(3): withdrawing
 * consent must be as easy as giving it.
 *
 * This button clears the saved consent and dispatches an event that
 * GoogleConsent listens for, re-showing the banner in the current page.
 */
export default function ConsentSettingsButton() {
  const handleClick = () => {
    localStorage.removeItem("cookie-consent");
    window.dispatchEvent(new Event("gleamclean:show-consent"));
  };

  return (
    <div
      style={{
        marginTop: "24px",
        padding: "16px 20px",
        background: "#F9FAFB",
        borderRadius: "12px",
        border: "1px solid #E5E7EB",
      }}
    >
      <p style={{ margin: "0 0 12px", fontSize: "0.9rem", color: "#374151" }}>
        Можете да промените предпочитанията си за бисквитки по всяко време:
      </p>
      <button
        onClick={handleClick}
        style={{
          padding: "10px 20px",
          background: "#1344B8",
          color: "#FFFFFF",
          border: "none",
          borderRadius: "8px",
          fontWeight: 600,
          fontSize: "0.9rem",
          cursor: "pointer",
        }}
      >
        Управление на бисквитките
      </button>
    </div>
  );
}
