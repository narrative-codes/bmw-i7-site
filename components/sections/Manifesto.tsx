
"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { MANIFESTO_LINES } from "@/lib/content";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export default function Manifesto() {
    const rootRef = useRef<HTMLElement>(null);
    const reduced = useReducedMotion();

    useEffect(() => {
        const root = rootRef.current;
        if (!root || reduced) return;

        // Each line brightens as it travels up through the middle of the screen.
        const ctx = gsap.context(() => {
            gsap.utils.toArray<HTMLElement>("[data-line]").forEach((line) => {
                gsap.fromTo(
                    line,
                    { opacity: 0.16 },
                    {
                        opacity: 1,
                        ease: "none",
                        scrollTrigger: {
                            trigger: line,
                            start: "top 82%",
                            end: "top 46%",
                            scrub: true,
                        },
                    },
                );
            });
        }, root);

        return () => ctx.revert();
    }, [reduced]);

    return (
        <section
            ref={rootRef}
            aria-labelledby="manifesto-title"
            className="bg-ink px-5 py-[24svh] md:px-10"
        >
            <div className="mx-auto max-w-[90rem]">
                <h2
                    id="manifesto-title"
                    className="display-light text-headline max-w-[26ch]"
                >
                    {MANIFESTO_LINES.map((line) => (
                        <span key={line} data-line className="block pb-[0.35em]">
                            {line}
                        </span>
                    ))}
                </h2>
            </div>
        </section>
    );
}