import React from "react";
import Link from "next/link";
import client from "../../../tina/__generated__/client";
import { notFound } from "next/navigation";

const CATEGORIES = ["AI", "Space", "Cyberculture", "Biotech", "Quantum", "Design", "Philosophy"];

const CATEGORY_DESC: Record<string, string> = {
    AI: "Machine intelligence, alignment, language models, and the systems reshaping what computation means.",
    Space: "Cosmology, exoplanets, space exploration, and humanity's relationship with the universe beyond Earth.",
    Cyberculture: "Digital identity, surveillance, cryptography, privacy, and the cultures forming inside networks.",
    Biotech: "Synthetic biology, gene editing, longevity research, and the engineering of living systems.",
    Quantum: "Quantum computing, post-quantum cryptography, and the frontier of computational physics.",
    Design: "Visual culture, urban design, UX ethics, and the philosophy of the built world.",
    Philosophy: "The conceptual frameworks underlying technology — consciousness, creativity, ethics, and meaning.",
};

const CATEGORY_GLYPH: Record<string, string> = {
    AI: "AI",
    Space: "∞",
    Cyberculture: "://",
    Biotech: "Ψ",
    Quantum: "Ω",
    Design: "◈",
    Philosophy: "φ",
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

function formatDate(d?: string | null) {
    if (!d) return "";
    return new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export async function generateStaticParams() {
    return CATEGORIES.map((cat) => ({ category: cat }));
}

export async function generateMetadata({ params }: { params: { category: string } }) {
    const cat = params.category;
    return {
        title: `${cat} — VOID Journal`,
        description: CATEGORY_DESC[cat] ?? `All dispatches filed under ${cat}.`,
    };
}

export default async function CategoryPage({ params }: { params: { category: string } }) {
    const { category } = params;

    if (!CATEGORIES.includes(category)) notFound();

    const posts = await client.queries.postConnection({ last: 50 });
    const all = (posts.data?.postConnection?.edges ?? [])
        .map((e) => e?.node)
        .filter(Boolean)
        .filter((n) => n!.category === category)
        .reverse();

    const color = CATEGORY_COLOR[category] ?? "var(--accent)";
    const glyph = CATEGORY_GLYPH[category] ?? "∅";
    const desc = CATEGORY_DESC[category] ?? "";

    return (
        <main>
            {/* HERO */}
            <div
                style={{
                    borderBottom: "1px solid var(--border)",
                    background: "var(--bg)",
                    position: "relative",
                    overflow: "hidden",
                }}
            >
                <div
                    style={{
                        maxWidth: "1400px",
                        margin: "0 auto",
                        padding: "6rem 2rem 4rem",
                        position: "relative",
                        zIndex: 1,
                    }}
                >
                    <div
                        style={{
                            fontSize: "0.55rem",
                            letterSpacing: "0.2em",
                            textTransform: "uppercase",
                            color: "var(--text-dim)",
                            marginBottom: "1rem",
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                        }}
                    >
                        <Link
                            href="/post"
                            style={{ color: "var(--text-dim)", textDecoration: "none" }}
                        >
                            Archive
                        </Link>
                        <span>/</span>
                        <span style={{ color }}>Category</span>
                    </div>

                    <h1
                        style={{
                            fontFamily: "var(--font-display)",
                            fontSize: "clamp(2.5rem, 7vw, 6rem)",
                            fontWeight: 900,
                            letterSpacing: "-0.04em",
                            lineHeight: 0.9,
                            color,
                            marginBottom: "1.5rem",
                            fontStyle: "italic",
                        }}
                    >
                        {category}
                    </h1>

                    <p
                        style={{
                            fontSize: "0.82rem",
                            color: "var(--text-muted)",
                            lineHeight: 1.8,
                            maxWidth: "500px",
                            marginBottom: "0",
                        }}
                    >
                        {desc}
                    </p>

                    {/* Background glyph */}
                    <span
                        style={{
                            position: "absolute",
                            right: "2rem",
                            top: "50%",
                            transform: "translateY(-50%)",
                            fontFamily: "var(--font-display)",
                            fontSize: "clamp(6rem, 18vw, 16rem)",
                            fontWeight: 900,
                            fontStyle: "italic",
                            color: "transparent",
                            WebkitTextStroke: `1px ${color}22`,
                            pointerEvents: "none",
                            lineHeight: 1,
                            userSelect: "none",
                        }}
                    >
                        {glyph}
                    </span>
                </div>
            </div>

            {/* POSTS LIST */}
            <div
                style={{
                    maxWidth: "1400px",
                    margin: "0 auto",
                    padding: "0 2rem 6rem",
                }}
            >
                {/* Count bar */}
                <div
                    style={{
                        padding: "1.5rem 0",
                        fontSize: "0.6rem",
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        color: "var(--text-dim)",
                        borderBottom: "1px solid var(--border)",
                    }}
                >
                    {all.length} dispatch{all.length !== 1 ? "es" : ""} filed under{" "}
                    <span style={{ color }}>{category}</span>
                </div>

                {all.length === 0 ? (
                    <div
                        style={{
                            padding: "4rem 0",
                            color: "var(--text-muted)",
                            fontSize: "0.8rem",
                            fontFamily: "var(--font-mono)",
                        }}
                    >
                        No posts in this category yet.
                    </div>
                ) : (
                    all.map((node, i) => (
                        <Link
                            key={node!._sys.filename}
                            href={`/post/${node!._sys.filename}`}
                            style={{
                                display: "grid",
                                gridTemplateColumns: "3rem 1fr auto",
                                gap: "2rem",
                                alignItems: "center",
                                padding: "1.5rem 0",
                                borderBottom: "1px solid var(--border)",
                                textDecoration: "none",
                            }}
                        >
                            <span
                                style={{
                                    fontFamily: "var(--font-mono)",
                                    fontSize: "0.65rem",
                                    color: "var(--text-dim)",
                                    letterSpacing: "0.05em",
                                }}
                            >
                                {String(all.length - i).padStart(2, "0")}
                            </span>

                            <div>
                                <div
                                    style={{
                                        fontFamily: "var(--font-display)",
                                        fontSize: "1.15rem",
                                        fontWeight: 700,
                                        letterSpacing: "-0.02em",
                                        lineHeight: 1.2,
                                        color: "var(--text)",
                                        marginBottom: "0.35rem",
                                        transition: "color 0.2s",
                                    }}
                                >
                                    {node!.title}
                                </div>
                                {node!.excerpt && (
                                    <div
                                        style={{
                                            fontSize: "0.72rem",
                                            color: "var(--text-muted)",
                                            lineHeight: 1.6,
                                            display: "-webkit-box",
                                            WebkitLineClamp: 1,
                                            WebkitBoxOrient: "vertical",
                                            overflow: "hidden",
                                        }}
                                    >
                                        {node!.excerpt}
                                    </div>
                                )}
                            </div>

                            <div style={{ textAlign: "right", flexShrink: 0 }}>
                                <div
                                    style={{
                                        fontFamily: "var(--font-mono)",
                                        fontSize: "0.6rem",
                                        color: "var(--text-dim)",
                                        marginBottom: "0.3rem",
                                    }}
                                >
                                    {formatDate(node!.date)}
                                </div>
                                {node!.readingTime && (
                                    <div
                                        style={{
                                            fontSize: "0.6rem",
                                            color: "var(--text-dim)",
                                            fontFamily: "var(--font-mono)",
                                        }}
                                    >
                                        {node!.readingTime} min
                                    </div>
                                )}
                            </div>
                        </Link>
                    ))
                )}
            </div>

            {/* OTHER CATEGORIES */}
            <div
                style={{
                    borderTop: "1px solid var(--border)",
                    background: "var(--bg-2)",
                    padding: "3rem 2rem",
                }}
            >
                <div
                    style={{
                        maxWidth: "1400px",
                        margin: "0 auto",
                    }}
                >
                    <div
                        style={{
                            fontSize: "0.6rem",
                            letterSpacing: "0.2em",
                            textTransform: "uppercase",
                            color: "var(--text-dim)",
                            marginBottom: "1.5rem",
                        }}
                    >
                        Other topics
                    </div>
                    <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                        {CATEGORIES.filter((c) => c !== category).map((c) => (
                            <Link
                                key={c}
                                href={`/category/${c}`}
                                style={{
                                    fontFamily: "var(--font-mono)",
                                    fontSize: "0.65rem",
                                    letterSpacing: "0.08em",
                                    textTransform: "uppercase",
                                    padding: "0.4rem 1rem",
                                    border: `1px solid ${CATEGORY_COLOR[c]}44`,
                                    color: CATEGORY_COLOR[c],
                                    textDecoration: "none",
                                    transition: "all 0.2s",
                                }}
                            >
                                {c}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </main>
    );
}
