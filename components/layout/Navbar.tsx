"use client";

import { useEffect, useRef, useState } from "react";
import { NAV_LINKS, SITE } from "@/lib/content";
import { cn } from "@/lib/utils";

/** The bar stays hidden until the film has started. */
const REVEAL_AFTER = 80;
const JITTER = 4;

export default function Navbar() {
    const [visible, setVisible] = useState(false);
    const [open, setOpen] = useState(false);
    const lastY = useRef(0);
    const ticking = useRef(false);

    useEffect(() => {
        lastY.current = window.scrollY;

        const update = () => {
            ticking.current = false;
            const y = window.scrollY;
            const delta = y - lastY.current;

            if (y < REVEAL_AFTER) {
                setVisible(false);
                setOpen(false);
                lastY.current = y;
            } else if (delta < -JITTER) {
                setVisible(true); // scrolling up
                lastY.current = y;
            } else if (delta > JITTER) {
                setVisible(false); // scrolling down
                setOpen(false);
                lastY.current = y;
            }
        };

        const onScroll = () => {
            if (ticking.current) return;
            ticking.current = true;
            requestAnimationFrame(update);
        };

        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

    return (
        <header
            className={cn(
                "fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-out focus-within:translate-y-0",
                visible ? "translate-y-0" : "-translate-y-full",
            )}
        >
            <div className="bg-ink/85 backdrop-blur-md">
                <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between px-5 md:px-10">
                    <a href="#main" className="text-lg font-semibold tracking-tight">
                        {SITE.name}
                    </a>

                    <nav aria-label="Primary" className="hidden md:block">
                        <ul className="flex gap-8 text-sm">
                            {NAV_LINKS.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        className="text-mist/80 transition-colors hover:text-mist"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <button
                        type="button"
                        className="min-h-11 px-2 text-sm md:hidden"
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                        onClick={() => setOpen((v) => !v)}
                    >
                        {open ? "Close" : "Menu"}
                    </button>
                </div>

                <nav
                    id="mobile-menu"
                    aria-label="Mobile"
                    className={cn("bg-ink/95 px-5 pb-8 pt-2 md:hidden", open ? "block" : "hidden")}
                >
                    <ul className="flex flex-col">
                        {NAV_LINKS.map((link) => (
                            <li key={link.href}>
                                <a
                                    href={link.href}
                                    onClick={() => setOpen(false)}
                                    className="block py-3 text-2xl font-extralight tracking-tight"
                                >
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </header >
    );
}