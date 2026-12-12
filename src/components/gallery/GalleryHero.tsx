
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Camera } from "lucide-react";

export default function GalleryHero() {
    return (
        <section className="relative flex min-h-[60vh] items-center overflow-hidden">
            <div className="absolute inset-0">
                <Image
                    src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48"
                    alt="Fitness studio gallery"
                    fill
                    priority
                    unoptimized
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-black/75" />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
            </div>

            <div className="container-main relative z-10 py-24">
                <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-3xl"
                >
                    <span className="inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.3em] text-[#F4B860]">
                        <Camera className="h-5 w-5" />
                        Moments In Motion
                    </span>

                    <h1 className="mt-6 text-5xl font-black leading-[1.05] text-white sm:text-6xl md:text-8xl">
                        THE FITNESS
                        <span className="block text-[#C25A37]">GALLERY.</span>
                    </h1>

                    <p className="mt-7 max-w-xl text-base leading-8 text-white/75 md:text-lg">
                        Explore training sessions, fitness environments and moments
                        that capture the spirit of an active lifestyle.
                    </p>

                    <Link
                        href="#gallery-grid"
                        className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[#C25A37] px-7 py-4 font-bold text-white transition hover:bg-[#a9472b]"
                    >
                        Explore Gallery
                        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
