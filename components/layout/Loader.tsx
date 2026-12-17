"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface LoaderProps {
    /** 0 to 1, progress of the first batch of frames. */
    progress: number;
    /** True once the film can start. The loader then fades out and unmounts. */
    done: boolean;
}

export default function Loader({ progress, done }: LoaderProps) {
    const [gone, setGone] = useState(false);

    useEffect(() => {
        if (!done) return;
        const timer = window.setTimeout(() => setGone(true), 900);
        return () => window.clearTimeout(timer);
    }, [done]);

    if (gone) return null;

    const pct = Math.round(Math.min(1, Math.max(0, progress)) * 100);

    return (
        <div
            role="progressbar"
            aria-label="Loading the film"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={pct}
            aria-hidden={done || undefined}
            className={cn(
                "fixed inset-0 z-[90] flex flex-col justify-end bg-ink px-5 pb-10 transition-opacity duration-700 md:px-10 md:pb-14",
                done ? "pointer-events-none opacity-0" : "opacity-100",
            )}
        >
            <p className="display-light text-display tabular-nums">
                {pct}
                <span className="text-[0.3em]">%</span>
            </p>
            <div className="mt-6 h-px w-full bg-mist/15">
                <div
                    className="h-full origin-left bg-glow shadow-[0_0_12px_var(--color-glow)] transition-transform duration-300 ease-out"
                    style={{ transform: `scaleX(${pct / 100})` }}
                />
            </div>
            <p className="mt-4 text-sm text-mist/60">Loading the film</p>
        </div>
    );
}