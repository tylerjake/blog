import React from "react";
import Link from "next/link";
import client from "../tina/__generated__/client";
import PostsGrid from "../components/PostsGrid";
import NewsletterBlock from "../components/NewsletterBlock";
import ParticleBackground from "../components/ParticleBackground";
import AnimatedStat from "../components/AnimatedStat";

export const dynamic = 'force-dynamic';

const TICKER_ITEMS = [
  { label: "AI · MACHINE INTELLIGENCE", href: "/category/AI" },
  { label: "SPACE EXPLORATION", href: "/category/Space" },
  { label: "CYBERCULTURE", href: "/category/Cyberculture" },
  { label: "BIOTECHNOLOGY", href: "/category/Biotech" },
  { label: "QUANTUM COMPUTING", href: "/category/Quantum" },
  { label: "DESIGN FUTURES", href: "/category/Design" },
  { label: "PHILOSOPHY OF MIND", href: "/category/Philosophy" },
];

const STATS = [
  { value: "15+", label: "Dispatches" },
  { value: "7", label: "Categories" },
  { value: "∞", label: "Curiosity" },
  { value: "847", label: "Readers" },
];

export default async function HomePage() {
  const posts = await client.queries.postConnection({
    sort: "date",
    first: 50,
  });

  const edges = [...(posts.data?.postConnection?.edges ?? [])].reverse();

  const postData = edges
    .map((e) => e?.node)
    .filter(Boolean)
    .map((node) => ({
      filename: node!._sys.filename,
      title: node!.title,
      excerpt: node!.excerpt,
      category: node!.category,
      date: node!.date,
      readingTime: node!.readingTime,
      author: node!.author,
    }));

  return (
    <main>
      {/* TICKER */}
      <div className="ticker">
        <div className="ticker-inner">
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <Link key={i} href={item.href} className="ticker-item" style={{ textDecoration: 'none' }}>
              <span className="ticker-dot" />
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      {/* HERO — with particle constellation background */}
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <ParticleBackground />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <section className="hero animate-in">
            <div className="hero-eyebrow">dispatches from the edge</div>
            <h1 className="hero-title">
              The future is<br />
              <em>already here</em>
            </h1>
            <p className="hero-desc">
              Technology dispatches from the frontier. We track AI, space, biotech,
              quantum and cyberculture — weekly deep dives into the ideas reshaping civilization.
            </p>
            <span className="hero-bg-number">01</span>
          </section>
        </div>
      </div>

      <div className="container">
        {/* STATS ROW */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "1px",
            background: "var(--border)",
            border: "1px solid var(--border)",
            borderTop: "none",
            marginBottom: "4rem",
          }}
        >
          {STATS.map((s) => (
            <AnimatedStat key={s.label} target={s.value} label={s.label} />
          ))}
        </div>

        {/* SECTION HEADER */}
        <div className="section-header">
          <span className="section-title">Latest Dispatches</span>
          <span className="section-count">{postData.length} posts</span>
        </div>

        {postData.length === 0 ? (
          <div style={{ padding: "4rem 0", color: "var(--text-muted)", fontSize: "0.8rem" }}>
            No posts yet.{" "}
            <Link href="/admin" style={{ color: "var(--accent)" }}>
              Add your first post →
            </Link>
          </div>
        ) : (
          <PostsGrid posts={postData} />
        )}

        {/* NEWSLETTER */}
        <NewsletterBlock />
      </div>
    </main>
  );
}
