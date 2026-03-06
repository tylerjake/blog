"use client";
import { useState, useEffect } from "react";

const REACTIONS = [
    { emoji: "🔥", label: "Fire", key: "fire" },
    { emoji: "💡", label: "Insightful", key: "insight" },
    { emoji: "🤯", label: "Mind blown", key: "mindblown" },
    { emoji: "🧐", label: "Thought-provoking", key: "thinking" },
];

interface Props {
    filename: string;
}

export default function PostReactions({ filename }: Props) {
    const storageKey = `void-reactions-${filename}`;
    const [counts, setCounts] = useState<Record<string, number>>({
        fire: 0,
        insight: 0,
        mindblown: 0,
        thinking: 0,
    });
    const [voted, setVoted] = useState<string | null>(null);
    const [animating, setAnimating] = useState<string | null>(null);

    useEffect(() => {
        try {
            const stored = localStorage.getItem(storageKey);
            if (stored) {
                const parsed = JSON.parse(stored);
                setCounts(parsed.counts ?? counts);
                setVoted(parsed.voted ?? null);
            } else {
                // Seed with some base counts to feel alive
                const seed: Record<string, number> = {
                    fire: Math.floor(Math.random() * 30) + 5,
                    insight: Math.floor(Math.random() * 50) + 15,
                    mindblown: Math.floor(Math.random() * 20) + 3,
                    thinking: Math.floor(Math.random() * 25) + 8,
                };
                setCounts(seed);
            }
        } catch { /* ignore */ }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [storageKey]);

    const vote = (key: string) => {
        if (voted) return;

        const newCounts = { ...counts, [key]: counts[key] + 1 };
        setCounts(newCounts);
        setVoted(key);
        setAnimating(key);
        setTimeout(() => setAnimating(null), 600);

        try {
            localStorage.setItem(storageKey, JSON.stringify({ counts: newCounts, voted: key }));
        } catch { /* ignore */ }
    };

    return (
        <div
            style={{
                padding: "2rem 0",
                borderTop: "1px solid var(--border)",
                marginTop: "3rem",
            }}
        >
            <div
                style={{
                    fontSize: "0.6rem",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: "var(--text-dim)",
                    marginBottom: "1rem",
                }}
            >
                Reactions
            </div>

            <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
                {REACTIONS.map((r) => {
                    const isVoted = voted === r.key;
                    const isAnimating = animating === r.key;

                    return (
                        <button
                            key={r.key}
                            onClick={() => vote(r.key)}
                            aria-label={r.label}
                            title={r.label}
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "0.5rem",
                                padding: "0.5rem 0.9rem",
                                background: isVoted ? "var(--accent-glow)" : "var(--bg-2)",
                                border: `1px solid ${isVoted ? "var(--accent)" : "var(--border-bright)"}`,
                                color: isVoted ? "var(--accent)" : "var(--text-muted)",
                                cursor: voted ? "default" : "pointer",
                                fontFamily: "var(--font-mono)",
                                fontSize: "0.65rem",
                                transition: "all 0.2s",
                                transform: isAnimating ? "scale(1.15)" : "scale(1)",
                                opacity: voted && !isVoted ? 0.5 : 1,
                            }}
                        >
                            <span
                                style={{
                                    fontSize: "1.1rem",
                                    display: "block",
                                    transition: "transform 0.3s",
                                    transform: isAnimating ? "rotate(-15deg) scale(1.3)" : "none",
                                }}
                            >
                                {r.emoji}
                            </span>
                            <span>{counts[r.key]}</span>
                        </button>
                    );
                })}
            </div>

            {voted && (
                <div
                    style={{
                        marginTop: "0.75rem",
                        fontSize: "0.6rem",
                        color: "var(--accent)",
                        letterSpacing: "0.08em",
                        fontFamily: "var(--font-mono)",
                    }}
                >
                    ✓ Reaction recorded.
                </div>
            )}
        </div>
    );
}
