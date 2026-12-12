
"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeftRight } from "lucide-react";

const stories = [
    {
        id: 1,
        name: "Sample Transformation 01",
        category: "Fitness Journey",
        duration: "Add actual duration",
        before:
            "https://images.unsplash.com/photo-1538805060514-97d9cc17730c",
        after:
            "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61",
        description:
            "A sample story showing how consistent training and structured routines can support a fitness journey.",
    },
    {
        id: 2,
        name: "Sample Transformation 02",
        category: "Strength Journey",
        duration: "Add actual duration",
        before:
            "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
        after:
            "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e",
        description:
            "A sample fitness story focused on building strength, improving movement and developing consistency.",
    },
];

function ComparisonSlider({
    before,
    after,
    name,
}: {
    before: string;
    after: string;
    name: string;
}) {
    const [position, setPosition] = useState(50);

    return (
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-black">
            <Image
                src={before}
                alt={`${name} - before`}
                fill
                unoptimized
                className="object-cover"
            />

            <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
                <Image
                    src={after}
                    alt={`${name} - after`}
                    fill
                    unoptimized
                    className="object-cover"
                />
            </div>

            <span className="absolute left-4 top-4 rounded-full bg-black/65 px-4 py-2 text-xs font-bold text-white backdrop-blur">
                AFTER
            </span>

            <span className="absolute right-4 top-4 rounded-full bg-black/65 px-4 py-2 text-xs font-bold text-white backdrop-blur">
                BEFORE
            </span>

            <div
                className="pointer-events-none absolute bottom-0 top-0 w-0.5 bg-white"
                style={{ left: `${position}%` }}
            >
                <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#C25A37] text-white shadow-xl">
                    <ArrowLeftRight className="h-5 w-5" />
                </div>
            </div>

            <input
                type="range"
                min="0"
                max="100"
                value={position}
                onChange={(event) => setPosition(Number(event.target.value))}
                aria-label={`Compare before and after photos for ${name}`}
                className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
            />

            <div className="absolute bottom-4 left-4 right-4 flex justify-center">
                <span className="rounded-full bg-black/65 px-4 py-2 text-xs font-medium text-white backdrop-blur">
                    Drag to compare
                </span>
            </div>
        </div>
    );
}

export default function TransformationStories() {
    return (
        <section id="transformation-stories" className="section-padding">
            <div className="container-main">
                <div className="mx-auto mb-16 max-w-2xl text-center">
                    <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#C25A37]">
                        The Journey Matters
                    </span>

                    <h2 className="mt-5 text-4xl font-black sm:text-5xl">
                        TRANSFORMATION
                        <span className="text-[#C25A37]"> STORIES.</span>
                    </h2>

                    <p className="mt-5 leading-8 text-muted">
                        Explore sample before-and-after layouts. Replace these
                        with genuine, consented client transformation photographs.
                    </p>
                </div>

                <div className="space-y-12">
                    {stories.map((story, index) => (
                        <motion.article
                            key={story.id}
                            initial={{ opacity: 0, y: 35 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: 0.7 }}
                            className="grid items-center gap-8 rounded-2xl border theme-border bg-[var(--surface)] p-5 sm:p-8 lg:grid-cols-2 lg:gap-12"
                        >
                            <div className={index % 2 ? "lg:order-2" : ""}>
                                <ComparisonSlider
                                    before={story.before}
                                    after={story.after}
                                    name={story.name}
                                />
                            </div>

                            <div className={index % 2 ? "lg:order-1" : ""}>
                                <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#C25A37]">
                                    {story.category}
                                </span>

                                <h3 className="mt-4 text-3xl font-black sm:text-4xl">
                                    {story.name}
                                </h3>

                                <p className="mt-5 leading-8 text-muted">
                                    {story.description}
                                </p>

                                <div className="mt-8 border-t theme-border pt-6">
                                    <p className="text-xs font-bold uppercase tracking-wider text-muted">
                                        Journey Duration
                                    </p>
                                    <p className="mt-2 text-lg font-bold">{story.duration}</p>
                                </div>

                                <p className="mt-5 text-xs leading-6 text-muted">
                                    Sample content only. No real client result is claimed.
                                </p>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
