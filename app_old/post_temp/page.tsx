import React from "react";
import Link from "next/link";
import client from "../../tina/__generated__/client";
import PostCard from "../../components/PostCard";

export const metadata = {
    title: "Archive — VOID Journal",
    description: "All dispatches from the VOID journal"
};

export default async function PostArchivePage() {
    const posts = await client.queries.postConnection({
        sort: "date",
        last: 50,
    });

    const edges = [...(posts.data?.postConnection?.edges ?? [])].reverse();

    return (
        <main>
            <div className="container">
                <section className="hero" style={{ paddingBottom: "2rem" }}>
                    <div className="hero-eyebrow">full archive</div>
                    <h1 className="hero-title" style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}>
                        All <em>dispatches</em>
                    </h1>
                    <p className="hero-desc">{edges.length} entries in the archive.</p>
                </section>

                <div className="section-header">
                    <span className="section-title">Posts</span>
                    <span className="section-count">{edges.length} total</span>
                </div>

                {edges.length === 0 ? (
                    <div style={{ padding: "4rem 0", color: "var(--text-muted)", fontSize: "0.8rem" }}>
                        Empty archive.{" "}
                        <Link href="/admin" style={{ color: "var(--accent)" }}>
                            Add your first post →
                        </Link>
                    </div>
                ) : (
                    <section className="posts-section">
                        <div className="posts-grid">
                            {edges.map((edge, i) => {
                                const node = edge?.node;
                                if (!node) return null;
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
                                        size="medium"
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
