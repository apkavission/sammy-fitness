
"use client";

import { useCallback, useMemo, useState } from "react";
import { motion } from "motion/react";
import GalleryFilters from "./GalleryFilters";
import GalleryGrid, { type GalleryImage } from "./GalleryGrid";
import GalleryLightbox from "./GalleryLightbox";

const galleryImages: GalleryImage[] = [
    {
        id: 1,
        title: "Training Session",
        category: "Training",
        image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61",
    },
    {
        id: 2,
        title: "Strength Training",
        category: "Strength",
        image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e",
    },
    {
        id: 3,
        title: "Fitness Lifestyle",
        category: "Lifestyle",
        image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
    },
    {
        id: 4,
        title: "Gym Environment",
        category: "Gym",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48",
    },
    {
        id: 5,
        title: "Workout Practice",
        category: "Training",
        image: "https://images.unsplash.com/photo-1518611012118-696072aa579a",
    },
    {
        id: 6,
        title: "Strength Workout",
        category: "Strength",
        image: "https://images.unsplash.com/photo-1534367610401-9f5ed68180aa",
    },
    {
        id: 7,
        title: "Active Lifestyle",
        category: "Lifestyle",
        image: "https://images.unsplash.com/photo-1546483875-ad9014c88eba",
    },
    {
        id: 8,
        title: "Fitness Studio",
        category: "Gym",
        image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f",
    },
    {
        id: 9,
        title: "Personal Workout",
        category: "Training",
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b",
    },
];

export default function GallerySection() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

    const filteredImages = useMemo(
        () =>
            activeCategory === "All"
                ? galleryImages
                : galleryImages.filter(
                    (image) => image.category === activeCategory
                ),
        [activeCategory]
    );

    const openImage = useCallback((image: GalleryImage) => {
        setSelectedImage(image);
    }, []);

    const closeImage = useCallback(() => {
        setSelectedImage(null);
    }, []);

    const changeImage = useCallback(
        (direction: number) => {
            if (!selectedImage || filteredImages.length === 0) return;

            const currentIndex = filteredImages.findIndex(
                (image) => image.id === selectedImage.id
            );

            const nextIndex =
                (currentIndex + direction + filteredImages.length) %
                filteredImages.length;

            setSelectedImage(filteredImages[nextIndex]);
        },
        [selectedImage, filteredImages]
    );

    const showPrevious = useCallback(() => {
        changeImage(-1);
    }, [changeImage]);

    const showNext = useCallback(() => {
        changeImage(1);
    }, [changeImage]);

    return (
        <>
            <section id="gallery-grid" className="section-padding">
                <div className="container-main">
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mx-auto mb-12 max-w-2xl text-center"
                    >
                        <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#C25A37]">
                            A Visual Experience
                        </span>

                        <h2 className="mt-5 text-4xl font-black sm:text-5xl">
                            MOMENTS OF
                            <span className="text-[#C25A37]"> MOVEMENT.</span>
                        </h2>

                        <p className="mt-5 leading-8 text-muted">
                            Browse the gallery by category and explore each image
                            in full-screen view.
                        </p>
                    </motion.div>

                    <div className="mb-12">
                        <GalleryFilters
                            activeCategory={activeCategory}
                            onCategoryChange={(category) => {
                                setActiveCategory(category);
                                setSelectedImage(null);
                            }}
                        />
                    </div>

                    <GalleryGrid
                        images={filteredImages}
                        onImageClick={openImage}
                    />

                    {filteredImages.length === 0 && (
                        <p className="py-16 text-center text-muted">
                            No images found in this category.
                        </p>
                    )}

                    <p className="mt-8 text-center text-xs text-muted">
                        Demo gallery images. Replace with your own approved fitness photographs.
                    </p>
                </div>
            </section>

            <GalleryLightbox
                images={filteredImages}
                selectedImage={selectedImage}
                onClose={closeImage}
                onPrevious={showPrevious}
                onNext={showNext}
            />
        </>
    );
}
