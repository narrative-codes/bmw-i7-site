"use client";

import { useEffect, useRef } from "react";
import { ScrollTrigger } from "@/lib/gsap";

export default function ScrollProgress() {
    const barRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const bar = barRef.current;
        if (!bar) return;

        const trigger = ScrollTrigger.create({
            start: 0,
            end: "max",
            onUpdate: (self) => {
                bar.style.transform = `scaleX(${self.progress})`;
            },
        });

        return () => trigger.kill();
    }, []);

    return (
        <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5"
        >
            <div
                ref={barRef}
                className="h-full origin-left bg-glow shadow-[0_0_12px_var(--color-glow)]"
                style={{ transform: "scaleX(0)" }}
            />
        </div>
    );
}