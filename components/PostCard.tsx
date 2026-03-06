"use client";
import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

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

export type PostCardSize = "featured" | "regular" | "medium" | "small";

interface PostCardProps {
    index: number;
    filename: string;
    title: string;
    excerpt?: string;
    category?: string;
    date?: string;
    readingTime?: number;
    author?: string;
    size?: PostCardSize;
    isFirst?: boolean;
}

function formatDate(d?: string) {
    if (!d) return "";
    const date = new Date(d);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default function PostCard({
    index,
    filename,
    title,
    excerpt,
    category,
    date,
    readingTime,
    author,
    size = "regular",
    isFirst = false,
}: PostCardProps) {
    const coverClass = category ? CATEGORY_COVER[category] ?? "cover-default" : "cover-default";
    const glyph = category ? CATEGORY_GLYPH[category] ?? "∅" : "∅";
    const router = useRouter();

    const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
        const { currentTarget, clientX, clientY } = e;
        const { left, top } = currentTarget.getBoundingClientRect();
        currentTarget.style.setProperty("--x", `${clientX - left}px`);
        currentTarget.style.setProperty("--y", `${clientY - top}px`);
    };

    return (
        <Link
            href={`/post/${filename}`}
            className={`post-card ${size} spotlight-card`}
            style={{ display: 'flex', flexDirection: 'column' }}
            onMouseMove={handleMouseMove}
        >
            {isFirst && <span className="featured-tag">Featured</span>}
            <span className="post-index">#{String(index).padStart(2, "0")}</span>

            <div className="post-cover">
                <div className={`post-cover-inner ${coverClass}`}>
                    <div className="cover-grid-pattern">
                        <span className="cover-glyph">{glyph}</span>
                    </div>
                </div>
            </div>

            <div className="post-meta">
                {category && (
                    <span
                        className="post-category clickable-category"
                        onClick={(e) => {
                            e.preventDefault();
                            router.push(`/category/${category}`);
                        }}
                        style={{ position: 'relative', zIndex: 2 }}
                    >
                        {category}
                    </span>
                )}
                {date && <span className="post-date">{formatDate(date)}</span>}
                {readingTime && <span className="post-reading">{readingTime} min</span>}
            </div>

            <h2 className="post-title">{title}</h2>

            {excerpt && <p className="post-excerpt">{excerpt}</p>}

            {author && (
                <div className="post-author">{author}</div>
            )}
        </Link>
    );
}
