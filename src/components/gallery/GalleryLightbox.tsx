
"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
    X,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";
import { useEffect } from "react";
import type { GalleryImage } from "./GalleryGrid";

interface GalleryLightboxProps {
    images: GalleryImage[];
    selectedImage: GalleryImage | null;
    onClose: () => void;
    onPrevious: () => void;
    onNext: () => void;
}

export default function GalleryLightbox({
    images,
    selectedImage,
    onClose,
    onPrevious,
    onNext,
}: GalleryLightboxProps) {
    useEffect(() => {
        if (!selectedImage) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose();
            if (event.key === "ArrowLeft") onPrevious();
            if (event.key === "ArrowRight") onNext();
        };

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [selectedImage, onClose, onPrevious, onNext]);

    const currentIndex = selectedImage
        ? images.findIndex((item) => item.id === selectedImage.id)
        : -1;

    return (
        <AnimatePresence>
            {selectedImage && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-md sm:p-8"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) onClose();
                    }}
                >
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close gallery image"
                        className="absolute right-5 top-5 z-20 rounded-full bg-white/10 p-3 text-white transition hover:bg-[#C25A37]"
                    >
                        <X className="h-6 w-6" />
                    </button>

                    <button
                        type="button"
                        onClick={onPrevious}
                        aria-label="Previous image"
                        className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:bg-[#C25A37] sm:left-8"
                    >
                        <ChevronLeft className="h-7 w-7" />
                    </button>

                    <motion.div
                        key={selectedImage.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="relative flex h-full max-h-[85vh] w-full max-w-5xl flex-col"
                    >
                        <div className="relative min-h-0 flex-1">
                            <Image
                                src={selectedImage.image}
                                alt={selectedImage.title}
                                fill
                                unoptimized
                                className="object-contain"
                            />
                        </div>

                        <div className="py-5 text-center text-white">
                            <h3 className="text-xl font-bold">{selectedImage.title}</h3>
                            <p className="mt-2 text-sm text-white/60">
                                {selectedImage.category}
                            </p>
                            <p className="mt-2 text-xs text-white/50">
                                {currentIndex + 1} / {images.length}
                            </p>
                        </div>
                    </motion.div>

                    <button
                        type="button"
                        onClick={onNext}
                        aria-label="Next image"
                        className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:bg-[#C25A37] sm:right-8"
                    >
                        <ChevronRight className="h-7 w-7" />
                    </button>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
