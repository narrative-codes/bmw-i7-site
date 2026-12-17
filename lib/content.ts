import type { SequenceName } from "@/lib/sequences";

export const SITE = {
    name: "i7 concept",
    disclaimer: "Unofficial concept, not affiliated with BMW.",
    cta: { label: "Explore the i7", href: "https://www.bmw.com" },
};

export const NAV_LINKS = [
    { label: "Performance", href: "#performance" },
    { label: "Charging", href: "#charging" },
    { label: "Specs", href: "#specs" },
    { label: "Gallery", href: "#gallery" },
];

export interface Chapter {
    id: string;
    /** Scroll progress of the film, 0 to 1. Tweak these to match your video. */
    start: number;
    end: number;
    text: string;
}

export const FILM: {
    sequence: SequenceName;
    /** How many screen heights of scrolling the pinned film lasts (desktop). */
    scrollScreens: number;
    /** Same, on phones. Shorter, because swiping covers a lot of distance. */
    mobileScrollScreens: number;
    /** Load every Nth frame on small screens. */
    mobileStep: number;
    /**
     * Phones only: how much to zoom the film so the car fills the width.
     * 1 = whole frame visible, 1.3 = slight crop at the sides, 1.6 = close.
     */
    mobileZoom: number;
} = {
    sequence: "film",
    scrollScreens: 6,
    mobileScrollScreens: 4.5,
    mobileStep: 2,
    mobileZoom: 1.3,
};

export const CHAPTERS: Chapter[] = [
    { id: "wake", start: 0, end: 0.2, text: "The i7. Silence has presence." },
    { id: "grille", start: 0.2, end: 0.4, text: "A face you read in the dark." },
    { id: "side", start: 0.4, end: 0.6, text: "Long. Low. Unhurried." },
    { id: "detail", start: 0.6, end: 0.8, text: "Every line is deliberate." },
    { id: "finale", start: 0.8, end: 1, text: "Sheer Driving Pleasure." },
];

export const MANIFESTO_LINES = [
    "The loudest thing about the i7 should be the idea.",
    "A long, low shape that arrives quietly,",
    "keeps the night outside,",
    "and makes the road feel unhurried.",
];

export interface Stat {
    value: number;
    decimals?: number;
    unit: string;
    label: string;
}

export const PERFORMANCE = {
    headline: "Power without the noise.",
    stats: [
        { value: 544, unit: "PS", label: "Combined output, 400 kW" },
        { value: 745, unit: "Nm", label: "Combined torque" },
        { value: 4.7, decimals: 1, unit: "s", label: "0 to 100 km/h" },
        { value: 240, unit: "km/h", label: "Top speed, electronically limited" },
    ] satisfies Stat[],
};

export const CHARGING = {
    headline: "Pause briefly. Go far.",
    facts: [
        { value: "101.7 kWh", label: "Net battery capacity" },
        { value: "625 km", label: "Range, WLTP, up to" },
        { value: "195 kW", label: "Peak DC charging power" },
        { value: "34 min", label: "About, to reach 80% on DC" },
    ],
};

export const SPECS: Array<{ label: string; value: string }> = [
    { label: "Drive", value: "Dual electric motors, xDrive all-wheel drive" },
    { label: "Power", value: "544 PS (400 kW)" },
    { label: "Torque", value: "745 Nm" },
    { label: "0 to 100 km/h", value: "4.7 s" },
    { label: "Top speed", value: "240 km/h, electronically limited" },
    { label: "Battery", value: "101.7 kWh net" },
    { label: "Range", value: "590 to 625 km (WLTP)" },
    { label: "DC charging", value: "Up to 195 kW" },
];

export const GALLERY_ALT = "The BMW i7 under a storm sky, still from the film";