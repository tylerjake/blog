import Link from "next/link";

export default function NotFound() {
    return (
        <main>
            <div
                style={{
                    minHeight: "70vh",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    padding: "4rem 2rem",
                    position: "relative",
                    overflow: "hidden",
                }}
            >
                {/* Giant 404 */}
                <div
                    style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "clamp(8rem, 20vw, 18rem)",
                        fontWeight: 900,
                        fontStyle: "italic",
                        color: "transparent",
                        WebkitTextStroke: "1px var(--border-bright)",
                        lineHeight: 1,
                        marginBottom: "2rem",
                        userSelect: "none",
                        position: "relative",
                    }}
                >
                    404
                    <span
                        style={{
                            position: "absolute",
                            inset: 0,
                            WebkitTextStroke: "0px transparent",
                            WebkitTextFillColor: "transparent",
                            background: "linear-gradient(135deg, transparent 40%, rgba(200,245,66,0.08))",
                            WebkitBackgroundClip: "text",
                        }}
                    />
                </div>

                <div
                    style={{
                        fontSize: "0.6rem",
                        letterSpacing: "0.2em",
                        textTransform: "uppercase",
                        color: "var(--accent)",
                        marginBottom: "1rem",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.6rem",
                    }}
                >
                    <span style={{ width: "1.5rem", height: "1px", background: "var(--accent)", display: "inline-block" }} />
                    Dispatch Not Found
                </div>

                <h1
                    style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
                        fontWeight: 700,
                        letterSpacing: "-0.03em",
                        marginBottom: "1rem",
                        color: "var(--text)",
                    }}
                >
                    This frequency is silent.
                </h1>

                <p
                    style={{
                        fontSize: "0.8rem",
                        color: "var(--text-muted)",
                        maxWidth: "360px",
                        lineHeight: 1.8,
                        marginBottom: "2.5rem",
                    }}
                >
                    The page you're looking for has either been moved, deleted, or never
                    existed in this dimension.
                </p>

                <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
                    <Link
                        href="/"
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.5rem",
                            background: "var(--accent)",
                            color: "var(--bg)",
                            padding: "0.7rem 1.5rem",
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.65rem",
                            letterSpacing: "0.12em",
                            textTransform: "uppercase",
                            fontWeight: 700,
                            textDecoration: "none",
                            transition: "background 0.2s",
                        }}
                    >
                        ← Return Home
                    </Link>
                    <Link
                        href="/post"
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.5rem",
                            border: "1px solid var(--border-bright)",
                            color: "var(--text-muted)",
                            padding: "0.7rem 1.5rem",
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.65rem",
                            letterSpacing: "0.12em",
                            textTransform: "uppercase",
                            textDecoration: "none",
                            transition: "all 0.2s",
                        }}
                    >
                        Browse Archive
                    </Link>
                </div>
            </div>
        </main>
    );
}
