"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import { CHAPTERS, FILM } from "@/lib/content";
import FrameSequence from "@/components/ui/FrameSequence";
import ChapterCaption from "@/components/ui/ChapterCaption";
import Loader from "@/components/layout/Loader";
import { useMediaQuery, useReducedMotion } from "@/hooks/useReducedMotion";

const LAST = CHAPTERS.length - 1;

export default function Film() {
    const sectionRef = useRef<HTMLElement>(null);
    const hintRef = useRef<HTMLDivElement>(null);
    // Scroll progress of the pinned film (0 to 1). Written here, read by the
    // canvas and by every caption, so React never re-renders while scrolling.
    const progressRef = useRef(0);

    const reduced = useReducedMotion();
    const isSmall = useMediaQuery("(max-width: 767px)");
    const [loadProgress, setLoadProgress] = useState(0);
    const [ready, setReady] = useState(false);
    const handleReady = useCallback(() => setReady(true), []);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section || reduced) return;

        const screens = isSmall ? FILM.mobileScrollScreens : FILM.scrollScreens;

        const trigger = ScrollTrigger.create({
            trigger: section,
            start: "top top",
            end: `+=${screens * 100}%`,
            pin: true,
            anticipatePin: 1,
            onUpdate: (self) => {
                progressRef.current = self.progress;
                if (hintRef.current) {
                    hintRef.current.style.opacity = self.progress > 0.015 ? "0" : "1";
                }
            },
            onRefresh: (self) => {
                progressRef.current = self.progress;
            },
        });

        return () => {
            trigger.kill(true);
            progressRef.current = 0;
        };
    }, [reduced, isSmall]);

    return (
        <section
            ref={sectionRef}
            aria-label="The BMW i7 film"
            className="relative flex h-svh w-full flex-col justify-center overflow-hidden bg-ink md:block"
        >
            <Loader progress={loadProgress} done={ready} />

            {/* Screen readers get every line once, in order. */}
            <div className="sr-only">
                <h1>{CHAPTERS[0].text}</h1>
                {CHAPTERS.slice(1).map((chapter) => (
                    <p key={chapter.id}>{chapter.text}</p>
                ))}
            </div>

            {/* Phones: a 4:3 window in the middle of the screen. Desktop: full screen. */}
            <div className="relative aspect-[4/3] max-h-[58svh] w-full md:absolute md:inset-0 md:aspect-auto md:max-h-none md:h-full">
                <FrameSequence
                    name={FILM.sequence}
                    progressRef={progressRef}
                    label="A black BMW i7 waking up in a storm: headlights on, then the grille, the side profile and a wheel detail."
                    onLoadProgress={setLoadProgress}
                    onReady={handleReady}
                    mobileStep={FILM.mobileStep}
                    mobileZoom={FILM.mobileZoom}
                />
            </div>

            {/* Captions: below the film on phones, bottom left over it on desktop. */}
            <div
                aria-hidden="true"
                className="relative z-10 px-5 pt-5 md:absolute md:inset-0 md:flex md:items-end md:px-10 md:pb-[11svh] md:pt-0"
            >
                <div className="mx-auto grid w-full max-w-[90rem]">
                    {CHAPTERS.map((chapter, i) => (
                        <ChapterCaption
                            key={chapter.id}
                            chapter={chapter}
                            progressRef={progressRef}
                            first={i === 0}
                            last={i === LAST}
                            size={i === 0 || i === LAST ? "display" : "headline"}
                            weight={i === LAST ? "bold" : "light"}
                        />
                    ))}
                </div>
            </div>

            {!reduced && (
                <div
                    ref={hintRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-5 right-5 z-10 flex items-center gap-3 text-xs text-mist/60 transition-opacity duration-500 md:bottom-8 md:right-10"
                >
                    <span className="md:hidden">Swipe</span>
                    <span className="hidden md:inline">Scroll</span>
                    <span className="h-px w-10 bg-mist/40" />
                </div>
            )}
        </section>
    );
}