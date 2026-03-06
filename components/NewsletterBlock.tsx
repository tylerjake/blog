"use client";
import { useState } from "react";

export default function NewsletterBlock() {
    const [email, setEmail] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const [focused, setFocused] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;
        setSubmitted(true);
    };

    return (
        <section
            style={{
                margin: "4rem 0",
                background: "var(--bg-2)",
                border: "1px solid var(--border)",
                borderTop: "2px solid var(--accent)",
                padding: "3rem",
                position: "relative",
                overflow: "hidden",
                transition: "border-color 0.3s",
            }}
        >
            {/* Background ∞ */}
            <span
                style={{
                    position: "absolute",
                    right: "-1rem",
                    bottom: "-2rem",
                    fontFamily: "var(--font-display)",
                    fontSize: "10rem",
                    fontWeight: 900,
                    color: "transparent",
                    WebkitTextStroke: "1px var(--border)",
                    pointerEvents: "none",
                    lineHeight: 1,
                    userSelect: "none",
                    transition: "opacity 0.5s",
                    opacity: submitted ? 0 : 1,
                }}
            >
                ∞
            </span>

            {/* SUCCESS STATE */}
            {submitted ? (
                <div style={{ position: "relative", zIndex: 1 }}>
                    <div
                        style={{
                            fontSize: "0.6rem",
                            letterSpacing: "0.2em",
                            textTransform: "uppercase",
                            color: "var(--accent)",
                            marginBottom: "1rem",
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                        }}
                    >
                        <span
                            style={{
                                width: "1.5rem",
                                height: "1px",
                                background: "var(--accent)",
                                display: "inline-block",
                            }}
                        />
                        Transmission received
                    </div>
                    <h2
                        style={{
                            fontFamily: "var(--font-display)",
                            fontSize: "2rem",
                            fontWeight: 900,
                            letterSpacing: "-0.03em",
                            lineHeight: 1.1,
                            color: "var(--text)",
                            marginBottom: "0.75rem",
                        }}
                    >
                        You're on the list.{" "}
                        <span style={{ fontStyle: "italic", color: "var(--accent)" }}>
                            Welcome.
                        </span>
                    </h2>
                    <p
                        style={{
                            fontSize: "0.78rem",
                            color: "var(--text-muted)",
                            lineHeight: 1.8,
                        }}
                    >
                        First dispatch arrives next week. Check your spam folder if you don't see it.
                    </p>
                </div>
            ) : (
                <div style={{ maxWidth: "480px", position: "relative", zIndex: 1 }}>
                    <div
                        style={{
                            fontSize: "0.6rem",
                            letterSpacing: "0.2em",
                            textTransform: "uppercase",
                            color: "var(--accent)",
                            marginBottom: "1rem",
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                        }}
                    >
                        <span
                            style={{
                                width: "1.5rem",
                                height: "1px",
                                background: "var(--accent)",
                                display: "inline-block",
                            }}
                        />
                        Dispatch List
                    </div>

                    <h2
                        style={{
                            fontFamily: "var(--font-display)",
                            fontSize: "2rem",
                            fontWeight: 900,
                            letterSpacing: "-0.03em",
                            lineHeight: 1.1,
                            marginBottom: "1rem",
                            color: "var(--text)",
                        }}
                    >
                        Weekly dispatches,{" "}
                        <span style={{ fontStyle: "italic", color: "var(--accent)" }}>
                            no noise.
                        </span>
                    </h2>

                    <p
                        style={{
                            fontSize: "0.78rem",
                            color: "var(--text-muted)",
                            lineHeight: 1.8,
                            marginBottom: "1.5rem",
                        }}
                    >
                        One email per week. Always a single piece — an essay, a deep dive, an
                        argument. No news roundups. No sponsor messages. Just signal.
                    </p>

                    <form onSubmit={handleSubmit} style={{ display: "flex", gap: "0" }}>
                        <input
                            type="email"
                            required
                            placeholder="your@email.io"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            style={{
                                flex: 1,
                                background: "var(--bg-3)",
                                border: `1px solid ${focused ? "var(--accent)" : "var(--border-bright)"}`,
                                borderRight: "none",
                                padding: "0.7rem 1rem",
                                color: "var(--text)",
                                fontFamily: "var(--font-mono)",
                                fontSize: "0.75rem",
                                outline: "none",
                                transition: "border-color 0.2s",
                            }}
                            onFocus={() => setFocused(true)}
                            onBlur={() => setFocused(false)}
                        />
                        <button
                            type="submit"
                            style={{
                                background: "var(--accent)",
                                color: "var(--bg)",
                                border: "none",
                                padding: "0.7rem 1.2rem",
                                fontFamily: "var(--font-mono)",
                                fontSize: "0.65rem",
                                letterSpacing: "0.12em",
                                textTransform: "uppercase",
                                cursor: "pointer",
                                fontWeight: 700,
                                whiteSpace: "nowrap",
                            }}
                            onMouseEnter={(e) =>
                                ((e.target as HTMLElement).style.background = "#d4ff55")
                            }
                            onMouseLeave={(e) =>
                                ((e.target as HTMLElement).style.background = "var(--accent)")
                            }
                        >
                            Subscribe →
                        </button>
                    </form>

                    <p
                        style={{
                            marginTop: "0.75rem",
                            fontSize: "0.6rem",
                            color: "var(--text-dim)",
                            letterSpacing: "0.06em",
                        }}
                    >
                        No spam. Unsubscribe at any time. 847 readers.
                    </p>
                </div>
            )}
        </section>
    );
}
