
"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Dumbbell } from "lucide-react";
import Reveal from "@/components/animations/Reveal";

export default function HomeCTA() {
    const reduceMotion = useReducedMotion();

    return (
        <section className="relative overflow-hidden bg-[#C25A37] py-24 sm:py-32 text-white">
            <div className="absolute inset-0 opacity-[0.07]">
                <div className="absolute -top-32 -right-20 h-[500px] w-[500px] rounded-full border-[50px] border-white" />
                <div className="absolute -bottom-48 -left-20 h-[500px] w-[500px] rounded-full border-[50px] border-white" />
            </div>

            <div className="container-main relative z-10">
                <Reveal>
                    <div className="max-w-4xl">
                        <div className="flex items-center gap-3 mb-8">
                            <Dumbbell size={23} />
                            <span className="text-xs font-black tracking-[0.25em]">
                                YOUR NEXT CHAPTER STARTS HERE
                            </span>
                        </div>

                        <h2 className="text-5xl sm:text-6xl lg:text-8xl font-black tracking-[-0.06em] leading-[0.95]">
                            STOP WAITING.
                            <span className="block mt-3">START</span>
                            <span className="block mt-3 text-black/80">
                                TRANSFORMING.
                            </span>
                        </h2>

                        <p className="mt-8 max-w-xl text-sm sm:text-base leading-8 text-white/85">
                            Your fitness goals deserve more than another tomorrow.
                            Take the first step towards a stronger, healthier you.
                        </p>

                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-5 mt-10 rounded-full bg-black text-black px-8 py-5 text-xs font-black tracking-widest hover:bg-black hover:text-white transition-all duration-300 group"
                        >
                            LET'S GET STARTED
                            <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </Link>
                    </div>
                </Reveal>

                <motion.div
                    animate={reduceMotion ? {} : { rotate: 360 }}
                    transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                    className="absolute right-0 bottom-0 hidden xl:flex h-52 w-52 rounded-full border border-white/30 items-center justify-center"
                >
                    <div className="h-36 w-36 rounded-full border border-white/30 flex items-center justify-center">
                        <Dumbbell size={45} />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
