
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function PackagesHero() {
    return (
        <section className="relative flex min-h-[65vh] items-center overflow-hidden">
            <div className="absolute inset-0">
                <Image
                    src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48"
                    alt="Personal training and fitness packages"
                    fill
                    priority
                    unoptimized
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-black/75" />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-transparent" />
            </div>

            <div className="container-main relative z-10 py-24">
                <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-3xl"
                >
                    <span className="text-sm font-bold uppercase tracking-[0.3em] text-[#F4B860]">
                        Find Your Training Plan
                    </span>

                    <h1 className="mt-6 text-5xl font-black leading-[1.05] text-white sm:text-6xl md:text-8xl">
                        INVEST IN
                        <span className="block text-[#C25A37]">YOURSELF.</span>
                    </h1>

                    <p className="mt-7 max-w-xl text-base leading-8 text-white/75 md:text-lg">
                        Explore training options designed around your goals.
                        Choose a starting point and build your fitness journey
                        with a plan that works for you.
                    </p>

                    <Link
                        href="#training-packages"
                        className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[#C25A37] px-7 py-4 font-bold text-white transition hover:bg-[#a9472b]"
                    >
                        Explore Packages
                        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
