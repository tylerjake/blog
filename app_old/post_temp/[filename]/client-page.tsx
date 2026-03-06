"use client";
import React from "react";
import { useTina } from "tinacms/dist/react";
import { TinaMarkdown } from "tinacms/dist/rich-text";
import Link from "next/link";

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

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function PostClientPage(props: any) {
    const { data } = useTina({
        query: props.query,
        variables: props.variables,
        data: props.data,
    });

    const post = data.post;
    const coverClass = post.category
        ? CATEGORY_COVER[post.category] ?? "cover-default"
        : "cover-default";
    const glyph = post.category
        ? CATEGORY_GLYPH[post.category] ?? "∅"
        : "∅";

    return (
        <main>
            <div className="post-page">
                <Link href="/" className="back-link">
                    Back to archive
                </Link>

                <article>
                    <header className="post-hero">
                        <div className="post-hero-tag">
                            {post.category && <span>{post.category}</span>}
                        </div>
                        <h1 className="post-hero-title">{post.title}</h1>
                        <div className="post-hero-meta">
                            {post.date && <span>{formatDate(post.date)}</span>}
                            {post.author && <span>by {post.author}</span>}
                            {post.readingTime && <span>{post.readingTime} min read</span>}
                        </div>

                        <div className="post-hero-cover">
                            <div className={`post-cover-inner ${coverClass}`} style={{ height: "100%" }}>
                                <div className="cover-grid-pattern">
                                    <span className="cover-glyph" style={{ fontSize: "8rem" }}>{glyph}</span>
                                </div>
                            </div>
                        </div>

                        {post.excerpt && (
                            <p style={{
                                fontFamily: "var(--font-display)",
                                fontStyle: "italic",
                                fontSize: "1.15rem",
                                color: "var(--text-muted)",
                                lineHeight: 1.6,
                                borderLeft: "2px solid var(--accent)",
                                paddingLeft: "1.2rem",
                            }}>
                                {post.excerpt}
                            </p>
                        )}
                    </header>

                    <div className="post-body">
                        <TinaMarkdown content={post.body} />
                    </div>
                </article>

                <div style={{
                    marginTop: "5rem",
                    paddingTop: "2rem",
                    borderTop: "1px solid var(--border)",
                    textAlign: "center",
                }}>
                    <Link href="/" className="back-link" style={{ justifyContent: "center" }}>
                        Back to all dispatches
                    </Link>
                </div>
            </div>
        </main>
    );
}
