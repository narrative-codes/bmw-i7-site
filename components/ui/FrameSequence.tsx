"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { SEQUENCES, type SequenceName } from "@/lib/sequences";
import { clamp, cn } from "@/lib/utils";
import { useFrameLoader } from "@/hooks/useFrameLoader";
import { useMediaQuery, useReducedMotion } from "@/hooks/useReducedMotion";

/** With reduced motion we show one still: the pulled-back finale. */
const STATIC_PROGRESS = 0.88;

interface FrameSequenceProps {
    name: SequenceName;
    /** Written by ScrollTrigger (0 to 1). This component only reads it. */
    progressRef: { current: number };
    /** Accessible description of the film. */
    label: string;
    /** Progress of the first batch of frames, 0 to 1. Pass a stable function. */
    onLoadProgress?: (progress: number) => void;
    /** Called once the first batch is loaded. Pass a stable function. */
    onReady?: () => void;
    /** Load every Nth frame on small screens. */
    mobileStep?: number;
    /** Zoom on small screens (1 = whole frame, higher = tighter on the car). */
    mobileZoom?: number;
    className?: string;
}

/** Nearest loaded frame to `idx`, so scrubbing never shows a blank canvas. */
function pickFrame(
    list: Array<HTMLImageElement | undefined>,
    idx: number,
): HTMLImageElement | undefined {
    for (let d = 0; d < list.length; d++) {
        const before = list[idx - d];
        if (before) return before;
        const after = list[idx + d];
        if (after) return after;
    }
    return undefined;
}

export default function FrameSequence({
    name,
    progressRef,
    label,
    onLoadProgress,
    onReady,
    mobileStep = 2,
    mobileZoom = 1,
    className,
}: FrameSequenceProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const seq = SEQUENCES[name];
    const reduced = useReducedMotion();
    const isSmall = useMediaQuery("(max-width: 767px)");

    const step = reduced
        ? Math.max(1, Math.floor(seq.frames / 6))
        : isSmall
            ? mobileStep
            : 1;

    const { images, total, readyProgress, ready } = useFrameLoader({
        folder: seq.folder,
        frames: seq.frames,
        ext: seq.ext,
        pad: seq.pad,
        step,
    });

    useEffect(() => {
        onLoadProgress?.(readyProgress);
    }, [readyProgress, onLoadProgress]);

    useEffect(() => {
        if (ready) onReady?.();
    }, [ready, onReady]);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (!canvas || !ctx) return;

        let lastImage: HTMLImageElement | undefined;

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const w = Math.round(canvas.clientWidth * dpr);
            const h = Math.round(canvas.clientHeight * dpr);
            if (canvas.width !== w || canvas.height !== h) {
                canvas.width = w;
                canvas.height = h;
                lastImage = undefined; // force a redraw at the new size
            }
        };

        const draw = () => {
            const list = images.current;
            if (!list.length || !canvas.width || !canvas.height) return;

            const p = reduced ? STATIC_PROGRESS : clamp(progressRef.current);
            const idx = Math.round(p * (total - 1));
            const img = pickFrame(list, idx);
            if (!img || img === lastImage) return;
            lastImage = img;

            const cw = canvas.width;
            const ch = canvas.height;
            const contain = Math.min(cw / img.naturalWidth, ch / img.naturalHeight);
            const cover = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
            // Desktop: whole frame visible. Phones: zoom in a little, never past "cover".
            const scale = isSmall
                ? Math.min(contain * Math.max(mobileZoom, 1), cover)
                : contain;
            const w = img.naturalWidth * scale;
            const h = img.naturalHeight * scale;

            ctx.fillStyle = "#000";
            ctx.fillRect(0, 0, cw, ch);
            ctx.imageSmoothingQuality = "high";
            ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
        };

        const observer = new ResizeObserver(resize);
        observer.observe(canvas);
        resize();
        gsap.ticker.add(draw);

        return () => {
            gsap.ticker.remove(draw);
            observer.disconnect();
        };
    }, [images, total, reduced, progressRef, isSmall, mobileZoom]);

    return (
        <canvas
            ref={canvasRef}
            role="img"
            aria-label={label}
            className={cn("film-mask block h-full w-full", className)}
        />
    );
}