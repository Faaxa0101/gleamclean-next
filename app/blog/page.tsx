import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "../_components/blog-data";

export const metadata: Metadata = {
  title: "Блог, Съвети за почистване | GleamClean София",
  description: "Професионални съвети за почистване на дома и офиса. Научете как да премахнете мухъл, петна, котлен камък и много повече с еко методи от GleamClean.",
  alternates: {
    canonical: "/blog",
  },
};

const groupByMonth = (posts: typeof blogPosts) => {
  const groups: Record<string, typeof blogPosts> = {};
  for (const p of posts) {
    const key = new Date(p.date).toLocaleDateString("bg-BG", { year: "numeric", month: "long" });
    if (!groups[key]) groups[key] = [];
    groups[key].push(p);
  }
  return groups;
};

export default function BlogPage() {
  const grouped = groupByMonth(blogPosts);

  return (
    <>
      <section style={{ marginTop: "129px", background: "#192d45", padding: "64px 0" }}>
        <div style={{ maxWidth: "1080px", margin: "0 auto", padding: "0 24px" }}>
          <span style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", display: "block", marginBottom: "12px" }}>Блог</span>
          <h1 style={{ color: "#FFFFFF", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, marginBottom: "16px" }}>Съвети за почистване</h1>
          <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "1.125rem", maxWidth: "560px" }}>
            Професионални съвети, трикове и ръководства за почистване на дома и офиса. Научете как да поддържате дома си безупречен с еко методи.
          </p>
        </div>
      </section>

      <section style={{ background: "#FFFFFF", padding: "56px 0" }}>
        <div style={{ maxWidth: "780px", margin: "0 auto", padding: "0 24px" }}>
          {Object.entries(grouped).map(([month, posts]) => (
            <div key={month} style={{ marginBottom: "40px" }}>
              <h2 style={{ fontSize: "1.1rem", fontWeight: 600, color: "#1344B8", marginBottom: "16px", textTransform: "capitalize" }}>
                {month}
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {posts.map((post) => (
                  <Link key={post.slug} href={`/blog/${post.slug}`} className="blog-card"
                    style={{
                      display: "block", padding: "24px", background: "#F9FAFB", borderRadius: "12px",
                      textDecoration: "none", color: "inherit",
                      border: "1px solid #F3F4F6",
                      transition: "box-shadow 200ms var(--ease-out), border-color 200ms var(--ease-out)",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "16px", marginBottom: "8px" }}>
                      <h3 style={{ fontSize: "1.05rem", fontWeight: 600, color: "#0B1D3A", lineHeight: 1.35, margin: 0 }}>
                        {post.title}
                      </h3>
                      <span style={{ fontSize: "0.78rem", color: "#9CA3AF", whiteSpace: "nowrap", flexShrink: 0, marginTop: "2px" }}>
                        {new Date(post.date).toLocaleDateString("bg-BG", { day: "numeric", month: "long" })}
                      </span>
                    </div>
                    <p style={{ fontSize: "0.9rem", color: "#6B7280", lineHeight: 1.5, margin: 0 }}>
                      {post.excerpt}
                    </p>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "4px", marginTop: "12px", fontSize: "0.85rem", fontWeight: 600, color: "#1A7A4C" }}>
                      Прочети повече <i className="ph ph-arrow-right" style={{ fontSize: "14px" }} />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
