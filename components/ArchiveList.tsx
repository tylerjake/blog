"use client";
import { useState, useMemo } from "react";
import Link from "next/link";

type Post = {
    filename: string;
    title: string;
    excerpt?: string | null;
    category?: string | null;
    date?: string | null;
    readingTime?: number | null;
    author?: string | null;
};

const CATEGORY_COLOR: Record<string, string> = {
    AI: "#3c6fff",
    Space: "#3c8fff",
    Cyberculture: "#3cff8f",
    Biotech: "#ff3c6f",
    Quantum: "#aaaaaa",
    Design: "#c83cff",
    Philosophy: "#ffc23c",
};

function formatShortDate(d?: string | null) {
    if (!d) return "";
    const date = new Date(d);
    return date.toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
    });
}

export default function ArchiveList({ posts }: { posts: Post[] }) {
    const [query, setQuery] = useState("");
    const [activeCategory, setActiveCategory] = useState("All");

    const categories = useMemo(() => {
        const cats = new Set(posts.map((p) => p.category).filter(Boolean) as string[]);
        return ["All", ...Array.from(cats).sort()];
    }, [posts]);

    const filtered = useMemo(() => {
        return posts.filter((p) => {
            const matchQuery =
                !query ||
                p.title.toLowerCase().includes(query.toLowerCase()) ||
                (p.excerpt ?? "").toLowerCase().includes(query.toLowerCase());
            const matchCat =
                activeCategory === "All" || p.category === activeCategory;
            return matchQuery && matchCat;
        });
    }, [posts, query, activeCategory]);

    return (
        <div>
            {/* SEARCH + FILTER BAR */}
            <div
                style={{
                    display: "flex",
                    gap: "1rem",
                    alignItems: "center",
                    padding: "2rem 0",
                    borderBottom: "1px solid var(--border)",
                    flexWrap: "wrap",
                }}
            >
                {/* Search */}
                <div style={{ position: "relative", flex: "1", minWidth: "200px" }}>
                    <span
                        style={{
                            position: "absolute",
                            left: "0.8rem",
                            top: "50%",
                            transform: "translateY(-50%)",
                            color: "var(--text-dim)",
                            fontSize: "0.7rem",
                            pointerEvents: "none",
                        }}
                    >
                        ⌕
                    </span>
                    <input
                        type="text"
                        placeholder="Search dispatches..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        style={{
                            width: "100%",
                            background: "var(--bg-2)",
                            border: "1px solid var(--border-bright)",
                            padding: "0.6rem 0.8rem 0.6rem 2rem",
                            color: "var(--text)",
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.72rem",
                            outline: "none",
                            transition: "border-color 0.2s",
                        }}
                        onFocus={(e) =>
                            (e.target.style.borderColor = "var(--accent)")
                        }
                        onBlur={(e) =>
                            (e.target.style.borderColor = "var(--border-bright)")
                        }
                    />
                </div>

                {/* Category pills */}
                <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`cat-pill${activeCategory === cat ? " active" : ""}`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* RESULTS COUNT */}
            <div
                style={{
                    padding: "1rem 0",
                    fontSize: "0.6rem",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "var(--text-dim)",
                    borderBottom: "1px solid var(--border)",
                }}
            >
                {filtered.length} dispatch{filtered.length !== 1 ? "es" : ""}
                {query && (
                    <span style={{ marginLeft: "0.5rem", color: "var(--text-muted)" }}>
                        for "{query}"
                    </span>
                )}
            </div>

            {/* LIST */}
            <div>
                {filtered.length === 0 ? (
                    <div
                        style={{
                            padding: "4rem 0",
                            color: "var(--text-muted)",
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.75rem",
                            textAlign: "center",
                        }}
                    >
                        No results found.
                    </div>
                ) : (
                    filtered.map((post, i) => {
                        const catColor =
                            post.category
                                ? CATEGORY_COLOR[post.category] ?? "var(--accent)"
                                : "var(--accent)";

                        return (
                            <Link
                                key={post.filename}
                                href={`/post/${post.filename}`}
                                style={{
                                    display: "grid",
                                    gridTemplateColumns: "3rem 120px 1fr auto",
                                    gap: "2rem",
                                    alignItems: "center",
                                    padding: "1.5rem 0",
                                    borderBottom: "1px solid var(--border)",
                                    textDecoration: "none",
                                    transition: "background 0.15s",
                                    position: "relative",
                                }}
                                onMouseEnter={(e) => {
                                    (e.currentTarget as HTMLElement).style.background = "transparent";
                                    const title = e.currentTarget.querySelector(".archive-title") as HTMLElement;
                                    if (title) title.style.color = "var(--accent)";
                                    const num = e.currentTarget.querySelector(".archive-num") as HTMLElement;
                                    if (num) num.style.color = "var(--accent)";
                                }}
                                onMouseLeave={(e) => {
                                    (e.currentTarget as HTMLElement).style.background = "transparent";
                                    const title = e.currentTarget.querySelector(".archive-title") as HTMLElement;
                                    if (title) title.style.color = "var(--text)";
                                    const num = e.currentTarget.querySelector(".archive-num") as HTMLElement;
                                    if (num) num.style.color = "var(--text-dim)";
                                }}
                            >
                                {/* Number */}
                                <span
                                    className="archive-num"
                                    style={{
                                        fontFamily: "var(--font-mono)",
                                        fontSize: "0.65rem",
                                        color: "var(--text-dim)",
                                        transition: "color 0.2s",
                                        letterSpacing: "0.05em",
                                    }}
                                >
                                    {String(filtered.length - i).padStart(2, "0")}
                                </span>

                                {/* Category + Date */}
                                <div>
                                    {post.category && (
                                        <div
                                            style={{
                                                fontSize: "0.55rem",
                                                letterSpacing: "0.15em",
                                                textTransform: "uppercase",
                                                color: catColor,
                                                marginBottom: "0.3rem",
                                            }}
                                        >
                                            {post.category}
                                        </div>
                                    )}
                                    <div
                                        style={{
                                            fontSize: "0.6rem",
                                            color: "var(--text-dim)",
                                            fontFamily: "var(--font-mono)",
                                        }}
                                    >
                                        {formatShortDate(post.date)}
                                    </div>
                                </div>

                                {/* Title + Excerpt */}
                                <div>
                                    <div
                                        className="archive-title"
                                        style={{
                                            fontFamily: "var(--font-display)",
                                            fontSize: "1.1rem",
                                            fontWeight: 700,
                                            letterSpacing: "-0.02em",
                                            lineHeight: 1.2,
                                            color: "var(--text)",
                                            marginBottom: "0.4rem",
                                            transition: "color 0.2s",
                                        }}
                                    >
                                        {post.title}
                                    </div>
                                    {post.excerpt && (
                                        <div
                                            style={{
                                                fontSize: "0.72rem",
                                                color: "var(--text-muted)",
                                                lineHeight: 1.6,
                                                display: "-webkit-box",
                                                WebkitLineClamp: 2,
                                                WebkitBoxOrient: "vertical",
                                                overflow: "hidden",
                                            }}
                                        >
                                            {post.excerpt}
                                        </div>
                                    )}
                                </div>

                                {/* Reading time + Author */}
                                <div
                                    style={{
                                        textAlign: "right",
                                        flexShrink: 0,
                                    }}
                                >
                                    {post.readingTime && (
                                        <div
                                            style={{
                                                fontFamily: "var(--font-mono)",
                                                fontSize: "0.6rem",
                                                color: "var(--text-dim)",
                                                marginBottom: "0.3rem",
                                            }}
                                        >
                                            {post.readingTime} min
                                        </div>
                                    )}
                                    {post.author && (
                                        <div
                                            style={{
                                                fontSize: "0.6rem",
                                                color: "var(--text-dim)",
                                                fontFamily: "var(--font-mono)",
                                            }}
                                        >
                                            {post.author}
                                        </div>
                                    )}
                                </div>
                            </Link>
                        );
                    })
                )}
            </div>
        </div>
    );
}
