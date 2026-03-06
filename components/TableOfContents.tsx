"use client";
import { useEffect, useState } from "react";

interface Heading {
    id: string;
    text: string;
    level: number;
}

export default function TableOfContents() {
    const [headings, setHeadings] = useState<Heading[]>([]);
    const [activeId, setActiveId] = useState<string>("");

    useEffect(() => {
        // Collect headings from post body
        const els = Array.from(
            document.querySelectorAll(".post-body h2, .post-body h3")
        ) as HTMLElement[];

        const items: Heading[] = els.map((el, i) => {
            const id = `heading-${i}`;
            el.id = id;
            return {
                id,
                text: el.textContent ?? "",
                level: parseInt(el.tagName.replace("H", "")),
            };
        });

        setHeadings(items);

        // Intersection observer for active heading
        const io = new IntersectionObserver(
            (entries) => {
                const visible = entries.filter((e) => e.isIntersecting);
                if (visible.length > 0) {
                    setActiveId(visible[0].target.id);
                }
            },
            { rootMargin: "-20% 0px -70% 0px" }
        );

        els.forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, []);

    if (headings.length < 2) return null;

    return (
        <aside
            style={{
                position: "sticky",
                top: "80px",
                maxHeight: "calc(100vh - 100px)",
                overflowY: "auto",
                padding: "1.5rem",
                background: "var(--bg-2)",
                border: "1px solid var(--border)",
                flexShrink: 0,
                width: "220px",
            }}
        >
            <div
                style={{
                    fontSize: "0.55rem",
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
                        width: "16px",
                        height: "1px",
                        background: "var(--accent)",
                        display: "inline-block",
                    }}
                />
                Contents
            </div>
            <nav>
                {headings.map((h) => (
                    <a
                        key={h.id}
                        href={`#${h.id}`}
                        onClick={(e) => {
                            e.preventDefault();
                            document.getElementById(h.id)?.scrollIntoView({ behavior: "smooth" });
                        }}
                        style={{
                            display: "block",
                            fontSize: "0.68rem",
                            lineHeight: 1.5,
                            color: activeId === h.id ? "var(--accent)" : "var(--text-dim)",
                            paddingLeft: h.level === 3 ? "0.8rem" : "0",
                            paddingBottom: "0.6rem",
                            borderLeft: `1px solid ${activeId === h.id ? "var(--accent)" : "var(--border)"}`,
                            paddingLeft2: "0.6rem",
                            transition: "color 0.2s, border-color 0.2s",
                            fontFamily: "var(--font-mono)",
                            paddingLeft: h.level === 3
                                ? "1.2rem"
                                : "0.6rem",
                            cursor: "pointer",
                            textDecoration: "none",
                        }}
                    >
                        {h.text}
                    </a>
                ))}
            </nav>
        </aside>
    );
}
