
import type { Metadata } from "next";
import GalleryHero from "@/components/gallery/GalleryHero";
import GallerySection from "@/components/gallery/GallerySection";
import GalleryCTA from "@/components/gallery/GalleryCTA";

export const metadata: Metadata = {
    title: "Fitness Gallery | Personal Training",
    description:
        "Explore fitness training, gym sessions and lifestyle photographs in our fitness gallery.",
};

export default function GalleryPage() {
    return (
        <main>
            <GalleryHero />
            <GallerySection />
            <GalleryCTA />
        </main>
    );
}
