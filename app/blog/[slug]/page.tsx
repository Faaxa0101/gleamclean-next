import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, enrichContent } from "../../_components/blog-data";

const postServices: Record<string, [string, string]> = {
  "premahvane-mirizma-muhal-staya": ["/uslugi/dopulnitelni-uslugi", "дезинфекция с пара"],
  "pochistvane-muhal-banya": ["/uslugi/domove", "дълбоко почистване на баня"],
  "petna-maznina-kuhnenski-shkafove": ["/uslugi/domove", "почистване на кухни"],
  "pochistvane-fugi-banya": ["/uslugi/domove", "дълбоко почистване с пара"],
  "premahvane-kotlen-kamak-smestiel-dush": ["/uslugi/domove", "основно почистване на домове"],
  "silna-mirizma-hladilnik": ["/uslugi/domove", "почистване на кухни и уреди"],
  "petna-kilm": ["/uslugi/dopulnitelni-uslugi", "пране на килими"],
  "pochistvane-matrak-petna-mirizmi": ["/uslugi/dopulnitelni-uslugi", "пране на матраци"],
  "premahvane-prah-barzo": ["/uslugi/domove", "редовно почистване на домове"],
  "chistene-prozorci-bez-sledi": ["/uslugi/dopulnitelni-uslugi", "миене на прозорци"],
  "pochistvane-divan-petna": ["/uslugi/dopulnitelni-uslugi", "пране на дивани"],
  "kosmi-kilm-mebeli": ["/uslugi/domove", "почистване на домове с домашни любимци"],
  "pochistvane-furna-bez-agresivni-preparati": ["/uslugi/domove", "почистване на кухни"],
  "pochistvane-sled-remont": ["/uslugi/dopulnitelni-uslugi", "почистване след ремонт"],
  "premahvane-plesen-steni": ["/uslugi/dopulnitelni-uslugi", "дезинфекция с пара"],
};

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: `${post.title} | Блог | GleamClean София`,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${slug}`,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();
  const [serviceUrl, serviceLabel] = postServices[slug] || ["/uslugi", "нашите услуги"];
  const htmlContent = enrichContent(post.content, serviceUrl, serviceLabel);

  return (
    <>
      <article style={{ marginTop: "129px", padding: "64px 0", background: "#FFFFFF" }}>
        <div style={{ maxWidth: "720px", margin: "0 auto", padding: "0 24px" }}>
          <Link href="/blog" style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "#1344B8", fontSize: "0.9rem", fontWeight: 500, textDecoration: "none", marginBottom: "24px" }}>
            <i className="ph ph-arrow-left" style={{ fontSize: "14px" }} />
            Обратно към блога
          </Link>

          <span style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#1A7A4C", display: "block", marginBottom: "8px" }}>
            {new Date(post.date).toLocaleDateString("bg-BG", { day: "numeric", month: "long", year: "numeric" })}
          </span>
          <h1 style={{ color: "#0B1D3A", fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", fontWeight: 700, marginBottom: "16px", lineHeight: 1.2 }}>
            {post.title}
          </h1>
          <p style={{ color: "#6B7280", fontSize: "1.1rem", marginBottom: "32px", lineHeight: 1.6 }}>
            {post.excerpt}
          </p>

          <div style={{
            color: "#374151", fontSize: "1.05rem", lineHeight: 1.8,
          }}
            dangerouslySetInnerHTML={{
              __html: htmlContent
                .split("\n\n")
                .map((block) => {
                  if (block.startsWith("## ")) return `<h2 style="font-size:1.4rem;font-weight:700;color:#0B1D3A;margin:32px 0 12px;line-height:1.3">${block.slice(3)}</h2>`;
                  if (block.trim().match(/^[•●-]/)) return `<ul style="margin:0 0 20px;padding-left:20px"><li style="margin-bottom:6px">${block.replace(/^[•●-]\s*/, "")}</li></ul>`;
                  if (block === "---" || block.startsWith("---\n")) return "";
                  if (block.match(/^<div/)) return block;
                  return `<p style="margin-bottom:20px">${block}</p>`;
                })
                .join("\n"),
            }}
          />
        </div>
      </article>
    </>
  );
}
