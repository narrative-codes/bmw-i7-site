import CountUp from "@/components/ui/CountUp";
import { PERFORMANCE } from "@/lib/content";

export default function Performance() {
    return (
        <section
            id="performance"
            aria-labelledby="performance-title"
            className="scroll-mt-16 bg-white px-5 py-28 text-ink md:px-10 md:py-44"
        >
            <div className="mx-auto grid max-w-[90rem] gap-16 md:grid-cols-[1fr_1.3fr] md:gap-24">
                <div>
                    <h2
                        id="performance-title"
                        className="display-bold text-headline max-w-[10ch] md:sticky md:top-32"
                    >
                        {PERFORMANCE.headline}
                    </h2>
                </div>

                <dl>
                    {PERFORMANCE.stats.map((stat) => (
                        <div
                            key={stat.label}
                            className="flex flex-col-reverse gap-3 border-t border-ink/15 py-8 md:py-10"
                        >
                            <dt className="text-sm text-ink/60">{stat.label}</dt>
                            <dd className="display-light text-[clamp(3.5rem,9vw,8rem)]">
                                <CountUp
                                    value={stat.value}
                                    decimals={stat.decimals}
                                    unit={stat.unit}
                                />
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}