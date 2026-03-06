"use client";
import { useState, useEffect } from "react";

export default function BackToTop() {
    const [visible, setVisible] = useState(false);
    const [clicking, setClicking] = useState(false);

    useEffect(() => {
        const onScroll = () => setVisible(window.scrollY > 600);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const scrollUp = () => {
        setClicking(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
        setTimeout(() => setClicking(false), 600);
    };

    return (
        <button
            onClick={scrollUp}
            aria-label="Back to top"
            style={{
                position: "fixed",
                bottom: "2rem",
                right: "2rem",
                width: "44px",
                height: "44px",
                background: clicking ? "var(--accent)" : "var(--bg-2)",
                border: `1px solid ${clicking ? "var(--accent)" : "var(--border-bright)"}`,
                color: clicking ? "var(--bg)" : "var(--text-muted)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "var(--font-mono)",
                fontSize: "1rem",
                zIndex: 500,
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(12px)",
                transition: "opacity 0.3s, transform 0.3s, background 0.2s, color 0.2s, border-color 0.2s",
                pointerEvents: visible ? "all" : "none",
            }}
        >
            ↑
        </button>
    );
}
