
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowDown, ArrowRight } from "lucide-react";

export default function AboutHero() {
    return (
        <section className="relative min-h-[78vh] overflow-hidden flex items-center">
            <div className="absolute inset-0">
                <Image
                    src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48"
                    alt="Premium fitness training studio"
                    fill
                    priority
                    unoptimized
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-black/75" />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/20" />
            </div>

            <div className="container-main relative z-10 py-28">
                <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-3xl"
                >
                    <span className="inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#F4B860]">
                        <span className="h-px w-10 bg-[#F4B860]" />
                        Get to know your trainer
                    </span>

                    <h1 className="mt-7 text-5xl font-black leading-[1.05] text-white sm:text-6xl md:text-8xl">
                        MORE THAN
                        <br />
                        <span className="text-[#C25A37]">JUST FITNESS.</span>
                    </h1>

                    <p className="mt-7 max-w-xl text-base leading-8 text-white/75 md:text-lg">
                        A smarter approach to training, built around your goals,
                        your lifestyle and the strongest version of yourself.
                    </p>

                    <div className="mt-9 flex flex-wrap gap-4">
                        <Link
                            href="/contact"
                            className="group inline-flex items-center gap-3 rounded-full bg-[#C25A37] px-7 py-4 font-bold text-white transition hover:bg-[#a9472b]"
                        >
                            Start Your Journey
                            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                        </Link>

                        <Link
                            href="/services"
                            className="inline-flex items-center rounded-full border border-white/40 px-7 py-4 font-semibold text-white transition hover:border-white hover:bg-white/10"
                        >
                            Explore Training
                        </Link>
                    </div>
                </motion.div>
            </div>

            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 text-white/70 md:block"
            >
                <ArrowDown className="h-6 w-6" />
            </motion.div>
        </section>
    );
}
