import React from "react";
import client from "../../tina/__generated__/client";
import ArchiveList from "../../components/ArchiveList";

export const metadata = {
    title: "Archive — VOID Journal",
    description: "All dispatches from VOID — technology, AI, space, biotech, and the future.",
};

export const dynamic = 'force-dynamic';

export default async function ArchivePage() {
    const posts = await client.queries.postConnection({ last: 50 });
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
            <div
                style={{
                    borderBottom: "1px solid var(--border)",
                    background: "var(--bg-2)",
                }}
            >
                <div
                    style={{
                        maxWidth: "1200px",
                        margin: "0 auto",
                        padding: "5rem 2rem 3rem",
                        position: "relative",
                        zIndex: 1,
                    }}
                >
                    <div
                        style={{
                            fontSize: "0.6rem",
                            letterSpacing: "0.25em",
                            textTransform: "uppercase",
                            color: "var(--accent)",
                            marginBottom: "1.5rem",
                            display: "flex",
                            alignItems: "center",
                            gap: "0.8rem",
                        }}
                    >
                        <span
                            style={{
                                width: "2rem",
                                height: "1px",
                                background: "var(--accent)",
                                display: "inline-block",
                            }}
                        />
                        Complete Archive
                    </div>
                    <h1
                        style={{
                            fontFamily: "var(--font-display)",
                            fontSize: "clamp(2rem, 5vw, 4rem)",
                            fontWeight: 900,
                            letterSpacing: "-0.03em",
                            lineHeight: 1,
                            marginBottom: "1rem",
                        }}
                    >
                        All Dispatches
                    </h1>
                    <p
                        style={{
                            fontSize: "0.8rem",
                            color: "var(--text-muted)",
                            lineHeight: 1.8,
                            maxWidth: "480px",
                        }}
                    >
                        The full index of VOID dispatches — sorted by recency, searchable
                        by keyword and category.
                    </p>

                    {/* Background glyph */}
                    <span
                        style={{
                            position: "absolute",
                            right: "2rem",
                            top: "50%",
                            transform: "translateY(-50%)",
                            fontFamily: "var(--font-display)",
                            fontSize: "clamp(12rem, 25vw, 24rem)",
                            fontWeight: 900,
                            color: "transparent",
                            WebkitTextStroke: "1px rgba(255,255,255,0.03)",
                            pointerEvents: "none",
                            lineHeight: 1,
                            userSelect: "none",
                            zIndex: -1,
                        }}
                    >
                        ***
                    </span>
                </div>
            </div>

            <div
                style={{
                    maxWidth: "1200px",
                    margin: "0 auto",
                    padding: "0 2rem 6rem",
                }}
            >
                <ArchiveList posts={postData} />
            </div>
        </main>
    );
}
