import { SPECS } from "@/lib/content";

export default function Specs() {
    return (
        <section
            id="specs"
            aria-labelledby="specs-title"
            className="scroll-mt-16 bg-white px-5 py-28 text-ink md:px-10 md:py-44"
        >
            <div className="mx-auto grid max-w-[90rem] gap-12 md:grid-cols-[1fr_1.6fr] md:gap-24">
                <div>
                    <h2 id="specs-title" className="display-light text-headline max-w-[10ch]">
                        The numbers, plainly.
                    </h2>
                    <p className="mt-6 max-w-[34ch] text-sm text-ink/60">
                        i7 xDrive60, model years 2022 to 2026. Range and charging figures follow WLTP.
                    </p>
                </div>

                <dl className="border-b border-ink/15">
                    {SPECS.map((spec) => (
                        <div
                            key={spec.label}
                            className="grid gap-1 border-t border-ink/15 py-5 sm:grid-cols-[1fr_1.6fr] sm:gap-8"
                        >
                            <dt className="text-sm text-ink/60">{spec.label}</dt>
                            <dd className="text-lg md:text-xl">{spec.value}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}