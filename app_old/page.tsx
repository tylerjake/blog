import React from "react";
import Link from "next/link";
import client from "../tina/__generated__/client";
import PostCard from "../components/PostCard";

const TICKER_ITEMS = [
  "AI · MACHINE INTELLIGENCE",
  "SPACE EXPLORATION",
  "CYBERCULTURE",
  "BIOTECHNOLOGY",
  "QUANTUM COMPUTING",
  "DESIGN FUTURES",
  "PHILOSOPHY OF MIND",
  "DIGITAL EXISTENCE",
];

export default async function HomePage() {
  const posts = await client.queries.postConnection({
    sort: "date",
    last: 20,
  });

  const edges = posts.data?.postConnection?.edges ?? [];
  const allPosts = [...edges].reverse();

  return (
    <main>
      {/* TICKER */}
      <div className="ticker">
        <div className="ticker-inner">
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className="ticker-item">
              <span className="ticker-dot" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* HERO */}
      <div className="container">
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

      {/* POSTS */}
      <div className="container">
        <div className="section-header">
          <span className="section-title">Latest Dispatches</span>
          <span className="section-count">{allPosts.length} posts</span>
        </div>

        {allPosts.length === 0 ? (
          <div style={{ padding: "4rem 0", color: "var(--text-muted)", fontSize: "0.8rem" }}>
            No posts yet.{" "}
            <Link href="/admin" style={{ color: "var(--accent)" }}>
              Add your first post →
            </Link>
          </div>
        ) : (
          <section className="posts-section">
            <div className="posts-grid">
              {allPosts.map((edge, i) => {
                const node = edge?.node;
                if (!node) return null;
                let size: "featured" | "regular" | "medium" | "small" = "medium";
                if (i === 0) size = "featured";
                else if (i === 1) size = "regular";
                else if (i % 3 === 2) size = "small";
                else size = "medium";

                return (
                  <PostCard
                    key={node._sys.filename}
                    index={i + 1}
                    filename={node._sys.filename}
                    title={node.title}
                    excerpt={node.excerpt ?? undefined}
                    category={node.category ?? undefined}
                    date={node.date ?? undefined}
                    readingTime={node.readingTime ?? undefined}
                    author={node.author ?? undefined}
                    size={size}
                    isFirst={i === 0}
                  />
                );
              })}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
