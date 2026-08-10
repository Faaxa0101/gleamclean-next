"use client";

export function AnnouncementStrip({ items }: { items: readonly string[] }) {
  const doubled = [...items, ...items];

  return (
    <aside className="announcement-strip" aria-label="Услуги">
      <div className="announcement-track">
        {doubled.map((text, i) => (
          <span key={i}>
            {text}
            {i < doubled.length - 1 && (
              <span className="announcement-sep"> · </span>
            )}
          </span>
        ))}
      </div>
    </aside>
  );
}
