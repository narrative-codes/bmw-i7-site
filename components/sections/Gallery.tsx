import Image from "next/image";
import { GALLERY_ALT } from "@/lib/content";
import { GALLERY_STILLS } from "@/lib/sequences";

// Phones: every image is landscape so the car is never cropped away.
// Desktop: different sizes and offsets on purpose, an editorial layout.
const LAYOUT = [
    { span: "md:col-span-8", aspect: "aspect-[16/10] md:aspect-[16/9]", offset: "" },
    { span: "md:col-span-4", aspect: "aspect-[16/10] md:aspect-[3/4]", offset: "md:mt-32" },
    { span: "md:col-span-4", aspect: "aspect-[16/10] md:aspect-[3/4]", offset: "" },
    { span: "md:col-span-8", aspect: "aspect-[16/10] md:aspect-[16/9]", offset: "md:mt-24" },
    { span: "md:col-span-5 md:col-start-2", aspect: "aspect-[16/10] md:aspect-square", offset: "" },
    { span: "md:col-span-6", aspect: "aspect-[16/10]", offset: "md:mt-20" },
];

export default function Gallery() {
    if (GALLERY_STILLS.length === 0) return null;

    return (
        <section
            id="gallery"
            aria-labelledby="gallery-title"
            className="scroll-mt-16 bg-ink px-5 py-24 md:px-10 md:py-44"
        >
            <div className="mx-auto max-w-[90rem]">
                <h2 id="gallery-title" className="display-light text-headline">
                    After dark.
                </h2>

                <div className="mt-12 grid gap-y-6 md:mt-24 md:grid-cols-12 md:gap-x-8 md:gap-y-12">
                    {GALLERY_STILLS.map((src, i) => {
                        const slot = LAYOUT[i % LAYOUT.length];
                        return (
                            <figure
                                key={src}
                                className={[
                                    slot.span,
                                    slot.offset,
                                    i % 2 === 1 ? "ml-auto w-[88%] md:ml-0 md:w-auto" : "w-full",
                                ].join(" ")}
                            >
                                <div className={`relative overflow-hidden bg-storm ${slot.aspect}`}>
                                    <Image
                                        src={src}
                                        alt={`${GALLERY_ALT} (${i + 1} of ${GALLERY_STILLS.length})`}
                                        fill
                                        sizes="(min-width: 768px) 60vw, 92vw"
                                        className="object-cover"
                                    />
                                </div>
                            </figure>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}