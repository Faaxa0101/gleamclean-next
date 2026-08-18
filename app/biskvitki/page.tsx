import type { Metadata } from "next";
import ConsentSettingsButton from "./ConsentSettingsButton";

export const metadata: Metadata = {
  title: "Политика за бисквитки, GleamClean",
  description:
    "Политика за използване на бисквитки от GleamClean. Информация за Google Analytics, Google Ads и управление на съгласието. GDPR съвместима.",
  alternates: {
    canonical: "/biskvitki",
  },
};

export default function CookiesPage() {
  return (
    <section
      style={{
        marginTop: "129px",
        background: "#FFFFFF",
        padding: "64px 0",
        color: "#0B1D3A",
      }}
    >
      <div
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          padding: "0 24px",
          lineHeight: 1.7,
        }}
      >
        <h1
          style={{
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 700,
            marginBottom: "32px",
            color: "#0B1D3A",
          }}
        >
          Политика за бисквитки
        </h1>

        <p>
          Този уебсайт използва бисквитки и подобни технологии за анализ на
          трафика, маркетинг и правилното функциониране на сайта. С вашето
          съгласие обработваме данни чрез Google Analytics, Google Ads и други
          услуги на Google. Тази политика обяснява какви бисквитки използваме и
          как можете да ги управлявате.
        </p>

        <h2
          style={{
            fontSize: "1.5rem",
            fontWeight: 600,
            marginTop: "32px",
            marginBottom: "12px",
            color: "#0B1D3A",
          }}
        >
          Какво са бисквитките?
        </h2>
        <p>
          Бисквитките са малки текстови файлове, които се запазват на вашето
          устройство при посещение на уебсайт. Те се използват за запомняне на
          предпочитания, анализ на трафика и показване на персонализирани
          реклами.
        </p>

        <h2
          style={{
            fontSize: "1.5rem",
            fontWeight: 600,
            marginTop: "32px",
            marginBottom: "12px",
            color: "#0B1D3A",
          }}
        >
          Какви бисквитки използваме?
        </h2>

        <h3
          style={{
            fontSize: "1.1rem",
            fontWeight: 600,
            marginTop: "20px",
            marginBottom: "8px",
            color: "#0B1D3A",
          }}
        >
          1. Задължителни (необходими) бисквитки
        </h3>
        <p>
          Тези бисквитки са необходими за основното функциониране на уебсайта —
          например запазване на вашите предпочитания за бисквитки и сигурност.
          Те не могат да бъдат изключени. Не събират лични данни за маркетингови
          цели.
        </p>

        <h3
          style={{
            fontSize: "1.1rem",
            fontWeight: 600,
            marginTop: "20px",
            marginBottom: "8px",
            color: "#0B1D3A",
          }}
        >
          2. Аналитични бисквитки (с ваше съгласие)
        </h3>
        <p>
          Използваме <strong>Google Analytics 4 (GA4)</strong> чрез Google Tag
          Manager за анализ на трафика и поведението на потребителите. Тези
          данни ни помагат да подобрим съдържанието и функционалността на сайта.
          Google Analytics използва бисквитки като <code>_ga</code>,{" "}
          <code>_ga_*</code> и <code>_gid</code> за разграничаване на уникални
          потребители и сесии.
        </p>
        <p>
          При липса на съгласие, Google Analytics работи в режим без бисквитки
          (Consent Mode v2), използвайки моделирани данни без съхранение на
          идентификатори на вашето устройство.
        </p>

        <h3
          style={{
            fontSize: "1.1rem",
            fontWeight: 600,
            marginTop: "20px",
            marginBottom: "8px",
            color: "#0B1D3A",
          }}
        >
          3. Маркетингови и рекламни бисквитки (с ваше съгласие)
        </h3>
        <p>
          Използваме <strong>Google Ads</strong> за проследяване на
          конверсии и ремаркетинг. Тези услуги използват бисквитки като{" "}
          <code>_gcl_aw</code> (Google Ads Conversion Linker),{" "}
          <code>_gcl_gb</code> (за iOS проследяване) и{" "}
          <code>_gcl_dc</code> (Floodlight, при наличие на Display кампании)
          за измерване на ефективността на рекламите.
        </p>
        <p>
          Когато кликнете върху наша реклама в Google, към URL адреса се добавя
          параметър <strong>gclid</strong> (Google Click ID), който позволява
          отчитане на конверсията. Сайтът запазва gclid, gbraid, wbraid и gad_source
          в следните първостепенни бисквитки (срок 90 дни):{" "}
          <code>_gc_gclid</code>, <code>_gc_gbraid</code>,{" "}
          <code>_gc_wbraid</code>, <code>_gc_gad_source</code>.
          Тези бисквитки се задават само след вашето съгласие.
        </p>

        <h2
          style={{
            fontSize: "1.5rem",
            fontWeight: 600,
            marginTop: "32px",
            marginBottom: "12px",
            color: "#0B1D3A",
          }}
        >
          Google Consent Mode v2
        </h2>
        <p>
          Сайтът използва Google Consent Mode v2 — механизъм, който позволява на
          Google услугите да работят в съобразен с GDPR/DMA режим. Преди да
          дадете съгласие, всички рекламни и аналитични бисквитки са блокирани
          по подразбиране. Когато дадете съгласие, съответните услуги се
          активират. Когато откажете, услугите на Google продължават да работят
          в ограничен режим без съхранение на лични идентификатори.
        </p>

        <h2
          style={{
            fontSize: "1.5rem",
            fontWeight: 600,
            marginTop: "32px",
            marginBottom: "12px",
            color: "#0B1D3A",
          }}
        >
          Управление на бисквитките
        </h2>
        <p>
          Можете да управлявате или изтриете бисквитките чрез:
        </p>
        <ul style={{ paddingLeft: "20px" }}>
          <li>
            Банера за съгласие, който се показва при първо посещение на сайта.
          </li>
          <li>
            Настройките на вашия браузър — повечето браузъри позволяват
            блокиране или изтриване на бисквитки.
          </li>
          <li>
            <a
              href="https://adssettings.google.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#1344B8", textDecoration: "underline" }}
            >
              Настройките за реклами на Google
            </a>{" "}
            — за контрол на персонализираните реклами.
          </li>
        </ul>
        <p>
          Имайте предвид, че блокирането на бисквитки може да повлияе на
          функционалността на сайта.
        </p>

        <ConsentSettingsButton />

        <h2
          style={{
            fontSize: "1.5rem",
            fontWeight: 600,
            marginTop: "32px",
            marginBottom: "12px",
            color: "#0B1D3A",
          }}
        >
          Данни, които събираме
        </h2>
        <p>Чрез Google Analytics и Google Ads могат да бъдат събирани:</p>
        <ul style={{ paddingLeft: "20px" }}>
          <li>IP адрес (анонимизиран)</li>
          <li>Тип браузър и устройство</li>
          <li>Посетени страници и време на престой</li>
          <li>Източник на трафик (вкл. gclid от Google Ads)</li>
          <li>Демографски данни (обобщени, анонимни)</li>
        </ul>

        <h2
          style={{
            fontSize: "1.5rem",
            fontWeight: 600,
            marginTop: "32px",
            marginBottom: "12px",
            color: "#0B1D3A",
          }}
        >
          Вашите права
        </h2>
        <p>
          Съгласно GDPR имате право да достъпите, коригирате или изтриете
          личните си данни, както и да оттеглите съгласието си по всяко време.
          За повече информация вижте нашата{" "}
          <a
            href="/politika-za-poveritelnost"
            style={{ color: "#1344B8", textDecoration: "underline" }}
          >
            Политика за поверителност
          </a>
          .
        </p>

        <p
          style={{
            marginTop: "40px",
            fontSize: "0.875rem",
            color: "#6B7280",
          }}
        >
          Последна актуализация: Август 2026
        </p>
      </div>
    </section>
  );
}
