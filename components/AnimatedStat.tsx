"use client";
import { useEffect, useRef, useState } from "react";

interface Props {
    target: string;   // "15+", "7", "∞", etc.
    label: string;
}

function parseNumeric(val: string): { num: number; suffix: string } {
    const match = val.match(/^(\d+)(.*)/);
    if (match) {
        return { num: parseInt(match[1], 10), suffix: match[2] };
    }
    return { num: 0, suffix: val };
}

export default function AnimatedStat({ target, label }: Props) {
    const ref = useRef<HTMLDivElement>(null);
    const [displayed, setDisplayed] = useState("0");
    const [started, setStarted] = useState(false);

    const isSymbol = !target.match(/^\d/);

    useEffect(() => {
        if (isSymbol) {
            setDisplayed(target);
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && !started) {
                    setStarted(true);
                }
            },
            { threshold: 0.5 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [isSymbol, started, target]);

    useEffect(() => {
        if (!started || isSymbol) return;
        const { num, suffix } = parseNumeric(target);
        const duration = 1200;
        const steps = 40;
        const stepTime = duration / steps;
        let step = 0;

        const timer = setInterval(() => {
            step++;
            const progress = step / steps;
            // ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(eased * num);
            setDisplayed(`${current}${suffix}`);
            if (step >= steps) clearInterval(timer);
        }, stepTime);

        return () => clearInterval(timer);
    }, [started, target, isSymbol]);

    return (
        <div
            ref={ref}
            style={{
                background: "var(--bg)",
                padding: "1.5rem",
                textAlign: "center",
            }}
        >
            <div
                style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "2.5rem",
                    fontWeight: 900,
                    fontStyle: "italic",
                    color: "var(--accent)",
                    lineHeight: 1,
                    marginBottom: "0.4rem",
                    tabularNums: "tabular-nums",
                    fontVariantNumeric: "tabular-nums",
                } as React.CSSProperties}
            >
                {displayed}
            </div>
            <div
                style={{
                    fontSize: "0.6rem",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: "var(--text-dim)",
                }}
            >
                {label}
            </div>
        </div>
    );
}
