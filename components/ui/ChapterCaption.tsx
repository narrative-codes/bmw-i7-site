"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import type { Chapter } from "@/lib/content";
import { chapterOpacity, cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface ChapterCaptionProps {
    chapter: Chapter;
    /** Film scroll progress (0 to 1), written by ScrollTrigger in <Film>. */
    progressRef: { current: number };
    first?: boolean;
    last?: boolean;
    as?: "h1" | "h2" | "p";
    size?: "display" | "headline";
    weight?: "light" | "bold";
    className?: string;
}

/**
 * One film caption. All captions of a film are children of the same CSS grid
 * and share one cell (col-start-1 row-start-1), so they sit on top of each
 * other and only the current chapter is visible.
 */
export default function ChapterCaption({
    chapter,
    progressRef,
    first = false,
    last = false,
    as: Tag = "p",
    size = "headline",
    weight = "light",
    className,
}: ChapterCaptionProps) {
    const ref = useRef<HTMLDivElement>(null);
    const reduced = useReducedMotion();
    const { start, end } = chapter;

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const show = (opacity: number) => {
            el.style.opacity = String(opacity);
            el.style.visibility = opacity === 0 ? "hidden" : "visible";
        };

        // Reduced motion: the film is one still, so only the final line shows.
        if (reduced) {
            show(last ? 1 : 0);
            return;
        }

        let prev = -1;
        const tick = () => {
            const o = chapterOpacity(progressRef.current, start, end, { first, last });
            const rounded = Math.round(o * 100) / 100;
            if (rounded === prev) return;
            prev = rounded;
            show(rounded);
        };

        gsap.ticker.add(tick);
        tick();
        return () => gsap.ticker.remove(tick);
    }, [reduced, first, last, start, end, progressRef]);

    return (
        <div
            ref={ref}
            className="pointer-events-none col-start-1 row-start-1 will-change-[opacity]"
            style={{ opacity: first ? 1 : 0, visibility: first ? "visible" : "hidden" }}
        >
            <Tag
                className={cn(
                    "text-balance [text-shadow:0_2px_24px_rgb(0_0_0/0.6)]",
                    size === "display"
                        ? "text-display max-w-[12ch]"
                        : "text-headline max-w-[16ch]",
                    weight === "bold" ? "display-bold" : "display-light",
                    className,
                )}
            >
                {chapter.text}
            </Tag>
        </div>
    );
}