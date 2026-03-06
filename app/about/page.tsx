"use client";
import React from "react";
import Link from "next/link";

const CONTRIBUTORS = [
    { initials: "YS", name: "Yara Singh", focus: "AI & Machine Learning" },
    { initials: "MC", name: "Marcus Chen", focus: "Space & Cosmology" },
    { initials: "PN", name: "Priya Nair", focus: "Biotechnology" },
    { initials: "EC", name: "Ethan Cross", focus: "Cyberculture & Privacy" },
    { initials: "RY", name: "Rio Yamamoto", focus: "Emerging Technologies" },
    { initials: "MT", name: "Mia Thornton", focus: "Design & Philosophy" },
];

const VALUES = [
    {
        glyph: "01",
        title: "Depth over speed",
        desc: "We don't write about things until we understand them. This takes time. That's the point.",
    },
    {
        glyph: "02",
        title: "Argument over summary",
        desc: "Every piece has a thesis. Something we believe, that can be disagreed with.",
    },
    {
        glyph: "03",
        title: "Complexity without obscurity",
        desc: "The ideas are hard. The prose doesn't have to be.",
    },
    {
        glyph: "04",
        title: "No noise",
        desc: "No news roundups. No hot takes. No sponsored content. Signal only.",
    },
];


export default function AboutPage() {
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
                        padding: "8rem 2rem 6rem",
                    }}
                >
                    <div
                        style={{
                            fontSize: "0.6rem",
                            letterSpacing: "0.25em",
                            textTransform: "uppercase",
                            color: "var(--accent)",
                            marginBottom: "2rem",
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
                        About This Publication
                    </div>

                    <h1
                        style={{
                            fontFamily: "var(--font-display)",
                            fontSize: "clamp(3rem, 8vw, 7rem)",
                            fontWeight: 900,
                            lineHeight: 0.9,
                            letterSpacing: "-0.04em",
                            marginBottom: "3rem",
                            maxWidth: "700px",
                        }}
                    >
                        We write about the future{" "}
                        <em style={{ color: "var(--accent)" }}>before it arrives.</em>
                    </h1>

                    <div
                        style={{
                            maxWidth: "600px",
                            display: "grid",
                            gap: "1.5rem",
                            fontSize: "0.85rem",
                            lineHeight: 1.9,
                            color: "var(--text-muted)",
                        }}
                    >
                        <p>
                            VOID is an independent editorial publication. We cover the
                            technologies and ideas restructuring human civilization — AI,
                            space, biotech, quantum computing, and the cultures that form
                            around them.
                        </p>
                        <p>
                            We are not a news outlet. We don't chase the daily churn. We
                            pick subjects that matter over the long arc and write about them
                            with the time and rigor they deserve.
                        </p>
                        <p>
                            The name is deliberate. The void is where things emerge from. It
                            is also what faces us if we get this wrong.
                        </p>
                    </div>

                    {/* Giant VOID background */}
                    <span
                        style={{
                            position: "absolute",
                            right: "-2rem",
                            bottom: "-3rem",
                            fontFamily: "var(--font-display)",
                            fontSize: "22vw",
                            fontWeight: 900,
                            fontStyle: "italic",
                            color: "transparent",
                            WebkitTextStroke: "1px var(--border)",
                            pointerEvents: "none",
                            lineHeight: 1,
                            userSelect: "none",
                        }}
                    >
                        VOID
                    </span>
                </div>
            </div>

            {/* VALUES */}
            <div
                style={{
                    maxWidth: "1400px",
                    margin: "0 auto",
                    padding: "6rem 2rem",
                    borderBottom: "1px solid var(--border)",
                }}
            >
                <div
                    style={{
                        fontSize: "0.6rem",
                        letterSpacing: "0.2em",
                        textTransform: "uppercase",
                        color: "var(--text-muted)",
                        marginBottom: "3rem",
                    }}
                >
                    Editorial principles
                </div>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                        gap: "1px",
                        background: "var(--border)",
                        border: "1px solid var(--border)",
                    }}
                >
                    {VALUES.map((v) => (
                        <div
                            key={v.glyph}
                            className="value-card"
                        >
                            <div
                                style={{
                                    fontFamily: "var(--font-mono)",
                                    fontSize: "0.65rem",
                                    color: "var(--accent)",
                                    letterSpacing: "0.1em",
                                }}
                            >
                                {v.glyph}
                            </div>
                            <h2
                                style={{
                                    fontFamily: "var(--font-display)",
                                    fontSize: "1.3rem",
                                    fontWeight: 700,
                                    letterSpacing: "-0.02em",
                                    lineHeight: 1.2,
                                }}
                            >
                                {v.title}
                            </h2>
                            <p
                                style={{
                                    fontSize: "0.78rem",
                                    color: "var(--text-muted)",
                                    lineHeight: 1.8,
                                }}
                            >
                                {v.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* CONTRIBUTORS */}
            <div
                style={{
                    maxWidth: "1400px",
                    margin: "0 auto",
                    padding: "6rem 2rem",
                    borderBottom: "1px solid var(--border)",
                }}
            >
                <div
                    style={{
                        fontSize: "0.6rem",
                        letterSpacing: "0.2em",
                        textTransform: "uppercase",
                        color: "var(--text-muted)",
                        marginBottom: "3rem",
                    }}
                >
                    Contributors
                </div>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                        gap: "1px",
                        background: "var(--border)",
                        border: "1px solid var(--border)",
                    }}
                >
                    {CONTRIBUTORS.map((c) => (
                        <div
                            key={c.name}
                            style={{
                                background: "var(--bg)",
                                padding: "2rem",
                                display: "flex",
                                flexDirection: "column",
                                gap: "0.8rem",
                            }}
                        >
                            <div
                                style={{
                                    width: "44px",
                                    height: "44px",
                                    borderRadius: "50%",
                                    background:
                                        "linear-gradient(135deg, rgba(200,245,66,0.1), var(--bg-3))",
                                    border: "1px solid var(--border-bright)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontFamily: "var(--font-display)",
                                    fontSize: "0.9rem",
                                    fontStyle: "italic",
                                    color: "var(--accent)",
                                }}
                            >
                                {c.initials}
                            </div>
                            <div
                                style={{
                                    fontFamily: "var(--font-mono)",
                                    fontSize: "0.75rem",
                                    color: "var(--text)",
                                }}
                            >
                                {c.name}
                            </div>
                            <div
                                style={{
                                    fontSize: "0.65rem",
                                    color: "var(--text-dim)",
                                    letterSpacing: "0.04em",
                                }}
                            >
                                {c.focus}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* CTA */}
            <div
                style={{
                    maxWidth: "1400px",
                    margin: "0 auto",
                    padding: "6rem 2rem",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    gap: "2rem",
                }}
            >
                <p
                    style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
                        fontWeight: 700,
                        fontStyle: "italic",
                        letterSpacing: "-0.02em",
                        lineHeight: 1.2,
                        maxWidth: "600px",
                    }}
                >
                    "The best way to predict the future is to refuse to pretend you
                    already know what it is."
                </p>
                <Link
                    href="/"
                    style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        background: "var(--accent)",
                        color: "var(--bg)",
                        padding: "0.8rem 1.8rem",
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.65rem",
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        fontWeight: 700,
                        textDecoration: "none",
                    }}
                >
                    Read the dispatches →
                </Link>
            </div>
        </main>
    );
}
