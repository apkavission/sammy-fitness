
"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight, Play, Plus } from "lucide-react";

export default function HeroSection() {
    const reduceMotion = useReducedMotion();

    return (
        <section className="relative min-h-[calc(100svh-82px)] flex items-center overflow-hidden bg-[#101010] text-white">

            {/* Background video */}
            <div className="absolute inset-0">
                <Image
                    src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=2000&q=85"
                    alt="Professional fitness training gym"
                    fill
                    priority
                    unoptimized
                    sizes="100vw"
                    className="object-cover object-center opacity-70"
                />

                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    poster="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600&q=80"
                    className="absolute inset-0 h-full w-full object-cover object-center"
                >
                    <source src="/videos/fitness-hero.mp4" type="video/mp4" />
                </video>

                <div className="absolute inset-0 bg-black/55" />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/65 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
            </div>

            {/* Decorative elements */}
            <div className="absolute right-[8%] top-[15%] hidden lg:block">
                <motion.div
                    animate={reduceMotion ? {} : { rotate: 360 }}
                    transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
                    className="h-40 w-40 rounded-full border border-white/20 flex items-center justify-center"
                >
                    <div className="h-28 w-28 rounded-full border border-[#C25A37]/60 flex items-center justify-center">
                        <Plus className="text-[#C25A37]" size={36} />
                    </div>
                </motion.div>
            </div>

            {/* Main content */}
            <div className="container-main relative z-10 py-24 lg:py-28">
                <div className="max-w-4xl">

                    <motion.div
                        initial={reduceMotion ? false : { opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/5 backdrop-blur-md px-5 py-3"
                    >
                        <span className="h-2 w-2 rounded-full bg-[#C25A37] shadow-[0_0_15px_#C25A37]" />
                        <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-white/90">
                            PERSONAL TRAINING & FITNESS COACHING
                        </span>
                    </motion.div>

                    <div className="overflow-hidden mt-8">
                        <motion.h1
                            initial={reduceMotion ? false : { y: "100%", opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                            className="text-6xl sm:text-7xl md:text-8xl lg:text-[112px] font-black leading-[0.9] tracking-[-0.065em]"
                        >
                            BUILD YOUR
                            <span className="block mt-3 text-[#C25A37]">
                                STRONGER
                            </span>
                            <span className="block mt-3">
                                SELF.
                            </span>
                        </motion.h1>
                    </div>

                    <motion.p
                        initial={reduceMotion ? false : { opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.65 }}
                        className="mt-8 max-w-xl text-sm sm:text-base md:text-lg leading-8 text-white/70"
                    >
                        No shortcuts. No excuses. Just expert coaching,
                        personalized training and a stronger version of you.
                        Your transformation starts with one decision.
                    </motion.p>

                    <motion.div
                        initial={reduceMotion ? false : { opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.85 }}
                        className="mt-10 flex flex-col sm:flex-row gap-4"
                    >
                        <Link
                            href="/packages"
                            className="inline-flex items-center justify-center gap-4 rounded-full bg-[#C25A37] px-8 py-5 text-xs font-black tracking-widest text-white hover:bg-white hover:!text-black transition-all duration-300 group"
                        >
                            START YOUR JOURNEY
                            <ArrowUpRight
                                size={18}
                                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                            />
                        </Link>

                        <Link
                            href="/about"
                            className="inline-flex items-center justify-center gap-3 rounded-full border border-white/35 bg-white/5 backdrop-blur-sm px-8 py-5 text-xs font-bold tracking-widest hover:bg-white hover:!text-black transition-all duration-300"
                        >
                            <Play size={15} fill="currentColor" />
                            MEET YOUR TRAINER
                        </Link>
                    </motion.div>

                    <motion.div
                        initial={reduceMotion ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.2 }}
                        className="mt-16 flex flex-wrap items-center gap-8 sm:gap-16"
                    >
                        <div>
                            <div className="text-2xl sm:text-3xl font-black">01<span className="text-[#C25A37]">.</span></div>
                            <p className="mt-1 text-[9px] tracking-[0.2em] text-white/50 font-bold">YOUR GOAL</p>
                        </div>
                        <div className="h-10 w-px bg-white/20" />
                        <div>
                            <div className="text-2xl sm:text-3xl font-black">02<span className="text-[#C25A37]">.</span></div>
                            <p className="mt-1 text-[9px] tracking-[0.2em] text-white/50 font-bold">YOUR PLAN</p>
                        </div>
                        <div className="h-10 w-px bg-white/20" />
                        <div>
                            <div className="text-2xl sm:text-3xl font-black">03<span className="text-[#C25A37]">.</span></div>
                            <p className="mt-1 text-[9px] tracking-[0.2em] text-white/50 font-bold">YOUR RESULTS</p>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                animate={reduceMotion ? {} : { y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-8 right-[5%] hidden md:flex flex-col items-center gap-3 text-white/60"
            >
                <span className="text-[9px] tracking-[0.25em] [writing-mode:vertical-rl]">
                    SCROLL TO EXPLORE
                </span>
                <ArrowDown size={18} />
            </motion.div>

            <div className="absolute bottom-0 left-0 h-[3px] w-full bg-white/10">
                <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 2, delay: 0.5 }}
                    className="h-full bg-[#C25A37]"
                />
            </div>
        </section>
    );
}
