"use client";
import { useState } from "react";

interface ShareButtonsProps {
    title: string;
    filename: string;
}

export default function ShareButtons({ title, filename }: ShareButtonsProps) {
    const [copied, setCopied] = useState(false);

    const url =
        typeof window !== "undefined"
            ? `${window.location.origin}/post/${filename}`
            : `/post/${filename}`;

    const copyLink = async () => {
        try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // fallback
        }
    };

    const shareX = () => {
        const text = encodeURIComponent(`${title} — VOID Journal`);
        const link = encodeURIComponent(url);
        window.open(
            `https://twitter.com/intent/tweet?text=${text}&url=${link}`,
            "_blank",
            "noopener,noreferrer"
        );
    };

    const btnStyle = (active?: boolean): React.CSSProperties => ({
        display: "inline-flex",
        alignItems: "center",
        gap: "0.4rem",
        padding: "0.5rem 0.9rem",
        fontFamily: "var(--font-mono)",
        fontSize: "0.6rem",
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        cursor: "pointer",
        border: `1px solid ${active ? "var(--accent)" : "var(--border-bright)"}`,
        background: active ? "var(--accent-glow)" : "transparent",
        color: active ? "var(--accent)" : "var(--text-muted)",
        transition: "all 0.2s",
    });

    return (
        <div
            style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                padding: "1.5rem 0",
                borderTop: "1px solid var(--border)",
                borderBottom: "1px solid var(--border)",
                marginTop: "3rem",
                marginBottom: "2rem",
            }}
        >
            <span
                style={{
                    fontSize: "0.6rem",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: "var(--text-dim)",
                    marginRight: "0.5rem",
                }}
            >
                Share
            </span>

            <button
                onClick={copyLink}
                style={btnStyle(copied)}
                onMouseEnter={(e) => {
                    if (!copied)
                        (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)";
                }}
                onMouseLeave={(e) => {
                    if (!copied)
                        (e.currentTarget as HTMLElement).style.borderColor =
                            "var(--border-bright)";
                }}
            >
                {copied ? "✓ Copied" : "⎘ Copy link"}
            </button>

            <button
                onClick={shareX}
                style={btnStyle()}
                onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)";
                    (e.currentTarget as HTMLElement).style.color = "var(--accent)";
                }}
                onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor =
                        "var(--border-bright)";
                    (e.currentTarget as HTMLElement).style.color = "var(--text-muted)";
                }}
            >
                𝕏 Post
            </button>
        </div>
    );
}
