
"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { Maximize2 } from "lucide-react";

export interface GalleryImage {
    id: number;
    title: string;
    category: string;
    image: string;
}

interface GalleryGridProps {
    images: GalleryImage[];
    onImageClick: (image: GalleryImage) => void;
}

export default function GalleryGrid({
    images,
    onImageClick,
}: GalleryGridProps) {
    return (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
                {images.map((item, index) => (
                    <motion.button
                        layout
                        key={item.id}
                        type="button"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.35, delay: (index % 3) * 0.05 }}
                        onClick={() => onImageClick(item)}
                        className={`group relative block w-full overflow-hidden rounded-2xl text-left ${index % 5 === 0
                                ? "aspect-[4/5]"
                                : index % 3 === 0
                                    ? "aspect-[4/5]"
                                    : "aspect-[4/3]"
                            }`}
                        aria-label={`Open image: ${item.title}`}
                    >
                        <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            unoptimized
                            className="object-cover transition duration-700 group-hover:scale-110"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-black/0 opacity-80 transition duration-300 group-hover:opacity-100" />

                        <div className="absolute inset-x-0 bottom-0 flex translate-y-3 items-end justify-between p-5 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                            <div>
                                <p className="text-lg font-bold text-white">{item.title}</p>
                                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#F4B860]">
                                    {item.category}
                                </p>
                            </div>

                            <span className="rounded-full bg-[#C25A37] p-3 text-white">
                                <Maximize2 className="h-5 w-5" />
                            </span>
                        </div>
                    </motion.button>
                ))}
            </AnimatePresence>
        </div>
    );
}
