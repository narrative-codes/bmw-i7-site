import { NAV_LINKS, SITE } from "@/lib/content";

export default function Footer() {
    return (
        <footer className="border-t border-mist/10 bg-ink px-5 py-16 md:px-10 md:py-24">
            <div className="mx-auto grid max-w-[90rem] gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
                <div>
                    <p className="text-lg font-semibold tracking-tight">{SITE.name}</p>
                    <p className="mt-4 max-w-[40ch] text-sm text-mist/60">
                        {SITE.disclaimer} BMW and the i7 name belong to BMW AG.
                    </p>
                </div>

                <nav aria-label="Footer">
                    <ul className="flex flex-col gap-3 text-sm">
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

                <div className="text-sm text-mist/60">
                    <p className="max-w-[40ch]">
                        Figures are for the 2022 to 2026 i7 xDrive60 (WLTP) and vary by
                        market and equipment.
                    </p>
                    <a
                        href="#main"
                        className="mt-6 inline-block text-mist/80 transition-colors hover:text-mist"
                    >
                        Back to top
                    </a>
                </div>
            </div>
        </footer>
    );
}