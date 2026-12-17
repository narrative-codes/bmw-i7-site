export function clamp(value: number, min = 0, max = 1): number {
    return Math.min(max, Math.max(min, value));
}

export function cn(...parts: Array<string | false | null | undefined>): string {
    return parts.filter(Boolean).join(" ");
}

/** Frame files are 1-based: 0001.webp, 0002.webp ... */
export function frameUrl(
    folder: string,
    index: number,
    pad: number,
    ext: string,
): string {
    return `/frames/${folder}/${String(index).padStart(pad, "0")}.${ext}`;
}

/**
 * Opacity of a film caption for the current scroll progress.
 * The first caption is fully visible at progress 0 and the last one stays at 1,
 * so nothing is invisible at the very top or bottom of the film.
 */
export function chapterOpacity(
    progress: number,
    start: number,
    end: number,
    options: { first?: boolean; last?: boolean; fade?: number } = {},
): number {
    const fade = options.fade ?? 0.035;
    const fadeIn = options.first ? 1 : clamp((progress - start) / fade);
    const fadeOut = options.last ? 1 : clamp((end - progress) / fade);
    return Math.min(fadeIn, fadeOut);
}