
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X, ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "@/components/animations/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const photos = [
    { image: "photo-1534438327276-14e5300c3a48", title: "TRAINING FLOOR" },
    { image: "photo-1583454110551-21f2fa2afe61", title: "STRENGTH SESSION" },
    { image: "photo-1581009146145-b5ef050c2e1e", title: "WORKOUT MOMENTS" },
    { image: "photo-1571019613454-1cb2f99b2d8b", title: "FITNESS LIFESTYLE" },
];

export default function GalleryPreview() {
    const [selected, setSelected] = useState<number | null>(null);

    const changeImage = (direction: number) => {
        if (selected === null) return;
        setSelected((selected + direction + photos.length) % photos.length);
    };

    return (
        <section className="section-padding overflow-hidden">
            <div className="container-main">
                <Reveal>
                    <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-7 mb-12">
                        <SectionHeading
                            label="INSIDE THE JOURNEY"
                            title={
                                <>
                                    THE ART OF
                                    <span className="text-[#C25A37]"> TRAINING.</span>
                                </>
                            }
                            description="A closer look at the energy, dedication and environment behind every workout."
                        />

                        <Link
                            href="/gallery"
                            className="inline-flex items-center gap-3 text-sm font-bold text-[#C25A37] shrink-0"
                        >
                            EXPLORE GALLERY <ArrowUpRight size={18} />
                        </Link>
                    </div>
                </Reveal>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
                    {photos.map((photo, index) => (
                        <Reveal key={photo.title} delay={index * 0.1}>
                            <motion.button
                                type="button"
                                onClick={() => setSelected(index)}
                                whileHover={{ y: -7 }}
                                className={`group relative block w-full overflow-hidden text-left ${index % 2 === 0 ? "aspect-[3/4]" : "aspect-[3/4] lg:mt-12"
                                    }`}
                            >
                                <Image
                                    src={`https://images.unsplash.com/${photo.image}?w=800&q=85`}
                                    alt={photo.title}
                                    fill
                                    sizes="(max-width: 640px) 50vw, 25vw"
                                    unoptimized
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                                <div className="absolute bottom-5 left-4 right-4 text-white">
                                    <p className="text-[9px] sm:text-xs font-black tracking-widest">
                                        {photo.title}
                                    </p>
                                    <div className="mt-3 h-[2px] w-8 bg-[#C25A37] group-hover:w-full transition-all duration-500" />
                                </div>
                            </motion.button>
                        </Reveal>
                    ))}
                </div>
            </div>

            {/* Lightbox */}
            <AnimatePresence>
                {selected !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelected(null)}
                        className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
                    >
                        <button
                            type="button"
                            aria-label="Close gallery"
                            onClick={() => setSelected(null)}
                            className="absolute right-5 top-5 z-10 h-11 w-11 rounded-full bg-white/10 text-white flex items-center justify-center"
                        >
                            <X size={23} />
                        </button>

                        <button
                            type="button"
                            aria-label="Previous image"
                            onClick={(e) => {
                                e.stopPropagation();
                                changeImage(-1);
                            }}
                            className="absolute left-3 sm:left-8 z-10 h-11 w-11 rounded-full bg-white/10 text-white flex items-center justify-center"
                        >
                            <ChevronLeft />
                        </button>

                        <motion.div
                            key={selected}
                            initial={{ opacity: 0, scale: 0.94 }}
                            animate={{ opacity: 1, scale: 1 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative w-full max-w-5xl h-[70vh]"
                        >
                            <Image
                                src={`https://images.unsplash.com/${photos[selected].image}?w=1600&q=90`}
                                alt={photos[selected].title}
                                fill
                                sizes="100vw"
                                unoptimized
                                className="object-contain"
                            />
                        </motion.div>

                        <button
                            type="button"
                            aria-label="Next image"
                            onClick={(e) => {
                                e.stopPropagation();
                                changeImage(1);
                            }}
                            className="absolute right-3 sm:right-8 z-10 h-11 w-11 rounded-full bg-white/10 text-white flex items-center justify-center"
                        >
                            <ChevronRight />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
