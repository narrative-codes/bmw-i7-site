"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { CHARGING } from "@/lib/content";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export default function Charging() {
    const rootRef = useRef<HTMLElement>(null);
    const fillRef = useRef<HTMLDivElement>(null);
    const reduced = useReducedMotion();

    useEffect(() => {
        const root = rootRef.current;
        const fill = fillRef.current;
        if (!root || !fill) return;

        if (reduced) {
            fill.style.transform = "scaleX(1)";
            return;
        }

        const ctx = gsap.context(() => {
            gsap.fromTo(
                fill,
                { scaleX: 0 },
                {
                    scaleX: 1,
                    ease: "none",
                    scrollTrigger: {
                        trigger: root,
                        start: "top 70%",
                        end: "bottom 55%",
                        scrub: true,
                    },
                },
            );
        }, root);

        return () => ctx.revert();
    }, [reduced]);

    return (
        <section
            ref={rootRef}
            id="charging"
            aria-labelledby="charging-title"
            className="scroll-mt-16 bg-ink px-5 py-28 md:px-10 md:py-44"
        >
            <div className="mx-auto max-w-[90rem]">
                <h2 id="charging-title" className="display-light text-headline max-w-[14ch]">
                    {CHARGING.headline}
                </h2>

                {/* The line fills to the 80% mark, the point the charge time refers to. */}
                <div aria-hidden="true" className="relative mt-16 md:mt-24">
                    <div className="h-px w-full bg-mist/15" />
                    <div
                        ref={fillRef}
                        className="absolute left-0 top-0 h-px w-[80%] origin-left bg-glow shadow-[0_0_14px_var(--color-glow)]"
                        style={{ transform: "scaleX(0)" }}
                    />
                    <span className="absolute left-[80%] top-4 -translate-x-1/2 text-xs text-mist/60">
                        80%
                    </span>
                </div>

                <dl className="mt-24 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
                    {CHARGING.facts.map((fact) => (
                        <div key={fact.label} className="flex flex-col-reverse gap-2">
                            <dt className="text-sm text-mist/60">{fact.label}</dt>
                            <dd className="display-light text-[clamp(2.25rem,4.4vw,4rem)] tabular-nums">
                                {fact.value}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}