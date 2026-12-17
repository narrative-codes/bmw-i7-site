import Button from "@/components/ui/Button";
import { SITE } from "@/lib/content";

export default function CallToAction() {
    return (
        <section
            aria-labelledby="cta-title"
            className="flex min-h-[80svh] items-end bg-white px-5 py-24 text-ink md:px-10 md:py-32"
        >
            <div className="mx-auto w-full max-w-[90rem]">
                <h2 id="cta-title" className="display-bold text-display max-w-[12ch]">
                    Sheer Driving Pleasure.
                </h2>
                <p className="mt-8 max-w-[40ch] text-ink/70">
                    This site is a concept. The car is real.
                </p>
                <Button href={SITE.cta.href} className="mt-10">
                    {SITE.cta.label}
                </Button>
            </div>
        </section>
    );
}