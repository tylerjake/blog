"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const SHORTCUTS = [
    { keys: ["g", "h"], desc: "Go to Home" },
    { keys: ["g", "a"], desc: "Go to Archive" },
    { keys: ["g", "b"], desc: "Go to About" },
    { keys: ["/"], desc: "Go to Archive / Search" },
    { keys: ["?"], desc: "Show this help" },
    { keys: ["Esc"], desc: "Dismiss" },
];

export default function KeyboardShortcuts() {
    const router = useRouter();
    const [showHelp, setShowHelp] = useState(false);

    useEffect(() => {
        let buffer = "";
        let timer: ReturnType<typeof setTimeout>;

        const onKeyDown = (e: KeyboardEvent) => {
            const tag = (e.target as HTMLElement).tagName;
            if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
            if ((e.target as HTMLElement).isContentEditable) return;

            if (e.key === "Escape") {
                setShowHelp(false);
                (document.activeElement as HTMLElement)?.blur();
                return;
            }

            if (e.key === "?" && !e.metaKey && !e.ctrlKey) {
                e.preventDefault();
                setShowHelp((v) => !v);
                return;
            }

            if (e.key === "/" && !e.metaKey && !e.ctrlKey) {
                e.preventDefault();
                router.push("/post");
                return;
            }

            buffer += e.key.toLowerCase();
            clearTimeout(timer);
            timer = setTimeout(() => { buffer = ""; }, 500);

            if (buffer === "gh") { router.push("/"); buffer = ""; }
            if (buffer === "ga") { router.push("/post"); buffer = ""; }
            if (buffer === "gb") { router.push("/about"); buffer = ""; }
        };

        window.addEventListener("keydown", onKeyDown);
        return () => {
            window.removeEventListener("keydown", onKeyDown);
            clearTimeout(timer);
        };
    }, [router]);

    if (!showHelp) return null;

    return (
        <>
            {/* Backdrop */}
            <div
                onClick={() => setShowHelp(false)}
                style={{
                    position: "fixed",
                    inset: 0,
                    background: "rgba(0,0,0,0.7)",
                    backdropFilter: "blur(4px)",
                    zIndex: 900,
                }}
            />

            {/* Modal */}
            <div
                style={{
                    position: "fixed",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    zIndex: 901,
                    width: "min(500px, 92vw)",
                    background: "var(--bg-2)",
                    border: "1px solid var(--border-bright)",
                    borderTop: "2px solid var(--accent)",
                    padding: "2.5rem",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: "2rem",
                    }}
                >
                    <div>
                        <div
                            style={{
                                fontSize: "0.55rem",
                                letterSpacing: "0.2em",
                                textTransform: "uppercase",
                                color: "var(--accent)",
                                marginBottom: "0.4rem",
                            }}
                        >
                            Keyboard Navigation
                        </div>
                        <h2
                            style={{
                                fontFamily: "var(--font-display)",
                                fontSize: "1.4rem",
                                fontWeight: 700,
                                letterSpacing: "-0.02em",
                            }}
                        >
                            Shortcuts
                        </h2>
                    </div>
                    <button
                        onClick={() => setShowHelp(false)}
                        style={{
                            background: "none",
                            border: "1px solid var(--border-bright)",
                            color: "var(--text-muted)",
                            width: "32px",
                            height: "32px",
                            cursor: "pointer",
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.8rem",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                        }}
                    >
                        ✕
                    </button>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
                    {SHORTCUTS.map((s, i) => (
                        <div
                            key={i}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                padding: "0.8rem 0",
                                borderBottom:
                                    i < SHORTCUTS.length - 1
                                        ? "1px solid var(--border)"
                                        : "none",
                            }}
                        >
                            <span
                                style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}
                            >
                                {s.desc}
                            </span>
                            <div style={{ display: "flex", gap: "0.3rem", flexShrink: 0 }}>
                                {s.keys.map((k, ki) => (
                                    <span
                                        key={ki}
                                        style={{
                                            fontFamily: "var(--font-mono)",
                                            fontSize: "0.65rem",
                                            padding: "0.2rem 0.5rem",
                                            background: "var(--bg-3)",
                                            border: "1px solid var(--border-bright)",
                                            color: "var(--accent)",
                                            letterSpacing: "0.05em",
                                        }}
                                    >
                                        {k}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <p
                    style={{
                        marginTop: "1.5rem",
                        fontSize: "0.6rem",
                        color: "var(--text-dim)",
                        letterSpacing: "0.06em",
                        fontFamily: "var(--font-mono)",
                    }}
                >
                    Press ? to toggle this panel · Esc to close
                </p>
            </div>
        </>
    );
}
