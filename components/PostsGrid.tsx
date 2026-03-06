"use client";
import { useState } from "react";
import PostCard from "./PostCard";

type Post = {
    filename: string;
    title: string;
    excerpt?: string | null;
    category?: string | null;
    date?: string | null;
    readingTime?: number | null;
    author?: string | null;
};

const CATEGORIES = ["All", "AI", "Space", "Biotech", "Quantum", "Cyberculture", "Design", "Philosophy"];

export default function PostsGrid({ posts }: { posts: Post[] }) {
    const [active, setActive] = useState("All");
    const [hovered, setHovered] = useState<string | null>(null);

    const filtered = active === "All"
        ? posts
        : posts.filter((p) => p.category === active);

    return (
        <>
            {/* Category Filter */}
            <div className="categories">
                {CATEGORIES.map((cat) => (
                    <button
                        key={cat}
                        className={`cat-pill${active === cat ? " active" : ""}`}
                        onClick={() => setActive(cat)}
                    >
                        {cat}
                        {cat !== "All" && (
                            <span style={{ marginLeft: "0.4rem", color: "inherit", opacity: 0.6 }}>
                                ({posts.filter(p => p.category === cat).length})
                            </span>
                        )}
                    </button>
                ))}
            </div>

            {/* Posts Grid */}
            <section className="posts-section">
                {filtered.length === 0 ? (
                    <div
                        style={{
                            padding: "4rem 0",
                            color: "var(--text-muted)",
                            fontSize: "0.8rem",
                            fontFamily: "var(--font-mono)",
                        }}
                    >
                        No posts in this category.
                    </div>
                ) : (
                    <div className="posts-grid">
                        {filtered.map((post, i) => {
                            let size: "featured" | "regular" | "medium" | "small" = "medium";
                            if (i === 0 && active === "All") size = "featured";
                            else if (i === 1 && active === "All") size = "regular";
                            else if (i % 3 === 2) size = "small";
                            else size = "medium";

                            return (
                                <PostCard
                                    key={post.filename}
                                    index={i + 1}
                                    filename={post.filename}
                                    title={post.title}
                                    excerpt={post.excerpt ?? undefined}
                                    category={post.category ?? undefined}
                                    date={post.date ?? undefined}
                                    readingTime={post.readingTime ?? undefined}
                                    author={post.author ?? undefined}
                                    size={size}
                                    isFirst={i === 0 && active === "All"}
                                />
                            );
                        })}
                    </div>
                )}
            </section>
        </>
    );
}
