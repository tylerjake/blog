"use client";
import React from "react";
import { useTina } from "tinacms/dist/react";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import Link from "next/link";
import ReadingProgress from "../../../components/ReadingProgress";
import TableOfContents from "../../../components/TableOfContents";
import ShareButtons from "../../../components/ShareButtons";
import PostReactions from "../../../components/PostReactions";
import ReadingModeToggle from "../../../components/ReadingModeToggle";

const CATEGORY_COVER: Record<string, string> = {
    AI: "cover-ai",
    Space: "cover-space",
    Cyberculture: "cover-cyber",
    Biotech: "cover-bio",
    Quantum: "cover-quantum",
    Design: "cover-design",
    Philosophy: "cover-philosophy",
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
    const date = new Date(d);
    return date.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
    });
}

const components = {
    Quote: (props: any) => {
        return (
            <div
                style={{
                    margin: "3rem 0",
                    padding: "2.5rem 2rem",
                    border: "1px solid var(--border)",
                    borderTop: "2px solid var(--accent)",
                    background: "var(--bg-2)",
                    position: "relative",
                    borderRadius: "var(--radius)",
                }}
            >
                <div
                    style={{
                        position: "absolute",
                        top: "-1.5rem",
                        left: "2rem",
                        fontSize: "3rem",
                        color: "var(--accent)",
                        opacity: 0.3,
                        fontFamily: "var(--font-display)",
                        lineHeight: 1,
                    }}
                >
                    “
                </div>
                <p
                    style={{
                        fontSize: "1.2rem",
                        fontFamily: "var(--font-display)",
                        fontStyle: "italic",
                        color: "var(--text)",
                        marginBottom: props.author ? "1.5rem" : "0",
                        position: "relative",
                        zIndex: 1,
                        whiteSpace: "pre-wrap",
                        lineHeight: 1.6,
                    }}
                >
                    {props.content}
                </p>
                {props.author && (
                    <div
                        style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.65rem",
                            letterSpacing: "0.15em",
                            textTransform: "uppercase",
                            color: "var(--accent)",
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                        }}
                    >
                        <span style={{ width: "1.5rem", height: "1px", background: "var(--accent)" }} />
                        {props.author}
                    </div>
                )}
            </div>
        );
    },
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function PostClientPage(props: any) {
    const { data } = useTina({
        query: props.query,
        variables: props.variables,
        data: props.data,
    });

    const post = data.post;
    const related = (props.related ?? []) as Array<{
        filename: string;
        title: string;
        category: string | null;
        readingTime: number | null;
    }>;

    const coverClass = post.category
        ? CATEGORY_COVER[post.category] ?? "cover-default"
        : "cover-default";
    const glyph = post.category
        ? CATEGORY_GLYPH[post.category] ?? "∅"
        : "∅";
    const catColor = post.category
        ? CATEGORY_COLOR[post.category] ?? "var(--accent)"
        : "var(--accent)";

    return (
        <>
            <ReadingProgress />

            <main>
                <div
                    style={{
                        maxWidth: "1100px",
                        margin: "0 auto",
                        padding: "3rem 2rem 6rem",
                        display: "flex",
                        gap: "4rem",
                        alignItems: "flex-start",
                    }}
                >
                    {/* MAIN CONTENT */}
                    <article style={{ flex: 1, minWidth: 0 }}>
                        <Link href="/" className="back-link">
                            Back to archive
                        </Link>

                        <header className="post-hero">
                            {/* Category + line */}
                            <div className="post-hero-tag" style={{ color: catColor }}>
                                <span>{post.category || "Uncategorized"}</span>
                            </div>

                            <h1 className="post-hero-title">{post.title}</h1>

                            <div className="post-hero-meta">
                                {post.date && <span>{formatDate(post.date)}</span>}
                                {post.author && (
                                    <span style={{ color: "var(--accent)" }}>· {post.author}</span>
                                )}
                                {post.readingTime && (
                                    <span style={{ marginLeft: "auto" }}>
                                        {post.readingTime} min read
                                    </span>
                                )}
                                <ReadingModeToggle />
                            </div>

                            {/* HERO COVER */}
                            <div className="post-hero-cover">
                                <div
                                    className={`post-cover-inner ${coverClass}`}
                                    style={{ height: "100%", position: "relative" }}
                                >
                                    <div className="cover-grid-pattern">
                                        {/* Animated dots */}
                                        <div
                                            style={{
                                                position: "absolute",
                                                inset: 0,
                                                backgroundImage:
                                                    "radial-gradient(circle, rgba(200,245,66,0.12) 1px, transparent 1px)",
                                                backgroundSize: "30px 30px",
                                            }}
                                        />
                                        <span
                                            className="cover-glyph"
                                            style={{ fontSize: "10rem", zIndex: 1 }}
                                        >
                                            {glyph}
                                        </span>
                                        {/* Category label */}
                                        <span
                                            style={{
                                                position: "absolute",
                                                top: "1.5rem",
                                                left: "1.5rem",
                                                fontFamily: "var(--font-mono)",
                                                fontSize: "0.6rem",
                                                letterSpacing: "0.15em",
                                                textTransform: "uppercase",
                                                color: catColor,
                                                zIndex: 1,
                                            }}
                                        >
                                            {post.category}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* EXCERPT as pull quote */}
                            {post.excerpt && (
                                <blockquote
                                    style={{
                                        fontFamily: "var(--font-display)",
                                        fontStyle: "italic",
                                        fontSize: "1.2rem",
                                        color: "var(--text)",
                                        lineHeight: 1.6,
                                        borderLeft: `2px solid ${catColor}`,
                                        paddingLeft: "1.5rem",
                                        margin: "0",
                                    }}
                                >
                                    {post.excerpt}
                                </blockquote>
                            )}
                        </header>

                        {/* BODY */}
                        <div className="post-body">
                            <TinaMarkdown content={post.body} components={components} />
                        </div>

                        {/* SHARE */}
                        <ShareButtons
                            title={post.title}
                            filename={props.variables?.relativePath?.replace(".md", "") ?? ""}
                        />

                        {/* REACTIONS */}
                        <PostReactions
                            filename={props.variables?.relativePath?.replace(".md", "") ?? ""}
                        />

                        {/* AUTHOR CARD */}
                        {post.author && (
                            <div
                                style={{
                                    marginTop: "4rem",
                                    paddingTop: "2rem",
                                    borderTop: "1px solid var(--border)",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "1.5rem",
                                }}
                            >
                                <div
                                    style={{
                                        width: "48px",
                                        height: "48px",
                                        borderRadius: "50%",
                                        background: `linear-gradient(135deg, ${catColor}33, var(--bg-3))`,
                                        border: `1px solid ${catColor}44`,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        fontFamily: "var(--font-display)",
                                        fontSize: "1.2rem",
                                        fontStyle: "italic",
                                        color: catColor,
                                        flexShrink: 0,
                                    }}
                                >
                                    {post.author[0]}
                                </div>
                                <div>
                                    <div
                                        style={{
                                            fontFamily: "var(--font-mono)",
                                            fontSize: "0.75rem",
                                            color: "var(--text)",
                                            marginBottom: "0.2rem",
                                        }}
                                    >
                                        {post.author}
                                    </div>
                                    <div
                                        style={{
                                            fontSize: "0.65rem",
                                            color: "var(--text-dim)",
                                            letterSpacing: "0.06em",
                                        }}
                                    >
                                        VOID Correspondent
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* RELATED POSTS */}
                        {related.length > 0 && (
                            <div style={{ marginTop: "4rem" }}>
                                <div
                                    style={{
                                        fontSize: "0.6rem",
                                        letterSpacing: "0.2em",
                                        textTransform: "uppercase",
                                        color: "var(--text-muted)",
                                        marginBottom: "1rem",
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "0.8rem",
                                        paddingBottom: "1rem",
                                        borderBottom: "1px solid var(--border)",
                                    }}
                                >
                                    <span
                                        style={{
                                            width: "1.5rem",
                                            height: "1px",
                                            background: "var(--text-muted)",
                                            display: "inline-block",
                                        }}
                                    />
                                    Related Dispatches
                                </div>
                                <div
                                    style={{
                                        display: "grid",
                                        gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                                        gap: "1px",
                                        background: "var(--border)",
                                        border: "1px solid var(--border)",
                                    }}
                                >
                                    {related.map((r) => (
                                        <Link
                                            key={r.filename}
                                            href={`/post/${r.filename}`}
                                            style={{
                                                background: "var(--bg)",
                                                padding: "1.5rem",
                                                display: "block",
                                                transition: "background 0.2s",
                                                textDecoration: "none",
                                            }}
                                            onMouseEnter={(e) =>
                                            ((e.currentTarget as HTMLElement).style.background =
                                                "var(--bg-2)")
                                            }
                                            onMouseLeave={(e) =>
                                            ((e.currentTarget as HTMLElement).style.background =
                                                "var(--bg)")
                                            }
                                        >
                                            {r.category && (
                                                <div
                                                    style={{
                                                        fontSize: "0.55rem",
                                                        letterSpacing: "0.15em",
                                                        textTransform: "uppercase",
                                                        color: CATEGORY_COLOR[r.category] ?? "var(--accent)",
                                                        marginBottom: "0.6rem",
                                                    }}
                                                >
                                                    {r.category}
                                                </div>
                                            )}
                                            <h3
                                                style={{
                                                    fontFamily: "var(--font-display)",
                                                    fontSize: "1rem",
                                                    fontWeight: 700,
                                                    lineHeight: 1.2,
                                                    letterSpacing: "-0.02em",
                                                    color: "var(--text)",
                                                    marginBottom: "0.5rem",
                                                }}
                                            >
                                                {r.title}
                                            </h3>
                                            {r.readingTime && (
                                                <div
                                                    style={{
                                                        fontSize: "0.6rem",
                                                        color: "var(--text-dim)",
                                                    }}
                                                >
                                                    {r.readingTime} min
                                                </div>
                                            )}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div
                            style={{
                                marginTop: "4rem",
                                paddingTop: "2rem",
                                borderTop: "1px solid var(--border)",
                            }}
                        >
                            <Link href="/" className="back-link">
                                ← All dispatches
                            </Link>
                        </div>
                    </article>

                    {/* SIDEBAR — ToC */}
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "1rem",
                            flexShrink: 0,
                            width: "220px",
                        }}
                        className="toc-sidebar"
                    >
                        <TableOfContents />
                    </div>
                </div>
            </main>

            <style>{`
        @media (max-width: 900px) {
          .toc-sidebar { display: none; }
        }
      `}</style>
        </>
    );
}
