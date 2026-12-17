"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface CountUpProps {
    value: number;
    decimals?: number;
    unit?: string;
    duration?: number;
    className?: string;
    unitClassName?: string;
}

function formatNumber(n: number, decimals: number): string {
    return n.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
    });
}

export default function CountUp({
    value,
    decimals = 0,
    unit,
    duration = 1.8,
    className,
    unitClassName,
}: CountUpProps) {
    const rootRef = useRef<HTMLSpanElement>(null);
    const numberRef = useRef<HTMLSpanElement>(null);
    const reduced = useReducedMotion();

    useEffect(() => {
        const root = rootRef.current;
        const out = numberRef.current;
        if (!root || !out || reduced) return;

        const counter = { n: 0 };
        let played = false;
        let tween: ReturnType<typeof gsap.to> | undefined;

        out.textContent = formatNumber(0, decimals);

        const play = () => {
            if (played) return;
            played = true;
            tween = gsap.to(counter, {
                n: value,
                duration,
                ease: "power3.out",
                onUpdate: () => {
                    out.textContent = formatNumber(counter.n, decimals);
                },
                onComplete: () => {
                    out.textContent = formatNumber(value, decimals);
                },
            });
        };

        const trigger = ScrollTrigger.create({
            trigger: root,
            start: "top 88%",
            once: true,
            onEnter: play,
        });
        // If the page was opened already scrolled past this point.
        if (trigger.progress > 0) play();

        return () => {
            trigger.kill();
            tween?.kill();
            out.textContent = formatNumber(value, decimals);
        };
    }, [value, decimals, duration, reduced]);

    const final = formatNumber(value, decimals);

    return (
        <span ref={rootRef} className={cn("tabular-nums", className)}>
            <span className="sr-only">{unit ? `${final} ${unit}` : final}</span>
            <span aria-hidden="true">
                <span ref={numberRef}>{final}</span>
                {unit && (
                    <span
                        className={cn("ml-[0.25em] text-[0.38em] font-light", unitClassName)}
                    >
                        {unit}
                    </span>
                )}
            </span>
        </span>
    );
}