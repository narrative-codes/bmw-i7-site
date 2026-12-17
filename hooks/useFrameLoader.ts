"use client";

import { useEffect, useRef, useState } from "react";
import { frameUrl } from "@/lib/utils";

export interface FrameLoaderOptions {
    folder: string;
    frames: number;
    ext: string;
    pad: number;
    /** Load every Nth frame (2 = half the frames). */
    step: number;
    /** How many frames to load before the sequence counts as ready. */
    initial?: number;
    concurrency?: number;
}

export interface FrameLoaderState {
    images: { current: Array<HTMLImageElement | undefined> };
    total: number;
    loaded: number;
    /** 0 to 1, progress of the first batch only (drives the loader). */
    readyProgress: number;
    ready: boolean;
    complete: boolean;
}

export function useFrameLoader({
    folder,
    frames,
    ext,
    pad,
    step,
    initial = 30,
    concurrency = 6,
}: FrameLoaderOptions): FrameLoaderState {
    const total = Math.ceil(frames / step);
    const key = `${folder}:${total}:${step}`;
    const images = useRef<Array<HTMLImageElement | undefined>>([]);
    const [state, setState] = useState({ key: "", loaded: 0 });

    useEffect(() => {
        let cancelled = false;
        let settled = 0;
        let raf = 0;

        images.current = new Array(total);
        const urls = Array.from({ length: total }, (_, i) =>
            frameUrl(folder, i * step + 1, pad, ext),
        );

        const schedule = () => {
            if (raf) return;
            raf = requestAnimationFrame(() => {
                raf = 0;
                if (!cancelled) setState({ key, loaded: settled });
            });
        };

        const loadOne = (pos: number) =>
            new Promise<void>((resolve) => {
                const img = new Image();
                img.decoding = "async";
                const finish = (ok: boolean) => {
                    settled += 1;
                    if (ok && !cancelled) images.current[pos] = img;
                    schedule();
                    resolve();
                };
                img.onload = () => {
                    const decoded = img.decode ? img.decode() : Promise.resolve();
                    decoded.catch(() => undefined).then(() => finish(true));
                };
                img.onerror = () => finish(false);
                img.src = urls[pos];
            });

        const run = async (from: number, to: number) => {
            let next = from;
            const worker = async () => {
                while (!cancelled) {
                    const pos = next++;
                    if (pos >= to) return;
                    await loadOne(pos);
                }
            };
            const count = Math.min(concurrency, to - from);
            await Promise.all(Array.from({ length: Math.max(count, 0) }, worker));
        };

        const start = async () => {
            const first = Math.min(initial, total);
            await run(0, first);
            await run(first, total);
        };

        // Deferred so a quick re-render (e.g. switching to the mobile step) cancels cleanly.
        const timer = window.setTimeout(() => {
            void start();
        }, 0);

        return () => {
            cancelled = true;
            window.clearTimeout(timer);
            cancelAnimationFrame(raf);
        };
    }, [folder, total, step, pad, ext, initial, concurrency, key]);

    const loaded = state.key === key ? state.loaded : 0;
    const initialCount = Math.min(initial, total);

    return {
        images,
        total,
        loaded,
        readyProgress: initialCount ? Math.min(1, loaded / initialCount) : 1,
        ready: loaded >= initialCount,
        complete: loaded >= total,
    };
}