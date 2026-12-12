
"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Target } from "lucide-react";

export default function TransformationCTA() {
    return (
        <section className="section-padding">
            <div className="container-main">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative overflow-hidden rounded-3xl bg-[#C25A37] px-7 py-16 text-center text-white sm:px-14 sm:py-20"
                >
                    <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/15" />
                    <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full border border-white/15" />

                    <div className="relative z-10 mx-auto max-w-3xl">
                        <Target className="mx-auto h-10 w-10" />

                        <h2 className="mt-7 text-4xl font-black sm:text-6xl">
                            YOUR STORY
                            <span className="block text-black/75">STARTS HERE.</span>
                        </h2>

                        <p className="mx-auto mt-6 max-w-xl leading-8 text-white/85">
                            Every transformation begins with a decision.
                            Make yours and start working towards your goals.
                        </p>

                        <Link
                            href="/contact"
                            className="group mt-9 inline-flex items-center gap-3 rounded-full bg-black px-8 py-4 font-bold text-[#C25A37] transition hover:bg-black hover:text-white"
                        >
                            Start Your Journey
                            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
