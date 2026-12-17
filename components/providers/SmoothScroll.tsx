"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export default function SmoothScroll({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    const reduced = useReducedMotion();

    useEffect(() => {
        // Layout shifts when the font arrives, so pin positions need a refresh.
        void document.fonts?.ready.then(() => ScrollTrigger.refresh());

        if (reduced) return;

        const lenis = new Lenis({
            autoRaf: false,
            lerp: 0.1,
            smoothWheel: true,
            anchors: true,
        });

        lenis.on("scroll", ScrollTrigger.update);

        const tick = (time: number) => {
            lenis.raf(time * 1000);
        };
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        return () => {
            gsap.ticker.remove(tick);
            gsap.ticker.lagSmoothing(500, 33);
            lenis.destroy();
        };
    }, [reduced]);

    return <>{children}</>;
}