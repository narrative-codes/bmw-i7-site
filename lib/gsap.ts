import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    // Mobile browser toolbars resize the viewport while scrolling; don't refresh for that.
    ScrollTrigger.config({ ignoreMobileResize: true });
}

export { gsap, ScrollTrigger };