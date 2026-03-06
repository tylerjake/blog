"use client";
import { useState, useEffect } from "react";

export default function ReadingModeToggle() {
    const [active, setActive] = useState(false);

    useEffect(() => {
        const root = document.documentElement;
        if (active) {
            root.setAttribute("data-reading-mode", "true");
        } else {
            root.removeAttribute("data-reading-mode");
        }
        return () => root.removeAttribute("data-reading-mode");
    }, [active]);

    return (
        <button
            onClick={() => setActive((v) => !v)}
            title="Toggle reading mode (comfortable typography)"
            style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                padding: "0.45rem 0.8rem",
                fontFamily: "var(--font-mono)",
                fontSize: "0.58rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                cursor: "pointer",
                border: `1px solid ${active ? "var(--accent)" : "var(--border-bright)"}`,
                background: active ? "rgba(200,245,66,0.08)" : "transparent",
                color: active ? "var(--accent)" : "var(--text-dim)",
                transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
                if (!active) (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)";
            }}
            onMouseLeave={(e) => {
                if (!active) (e.currentTarget as HTMLElement).style.borderColor = "var(--border-bright)";
            }}
        >
            <span style={{ fontSize: "0.9rem" }}>{active ? "◉" : "◎"}</span>
            {active ? "Standard" : "Read"}
        </button>
    );
}
