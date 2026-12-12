
"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, MessageCircle } from "lucide-react";

export default function PackagesCTA() {
    return (
        <section className="section-padding">
            <div className="container-main">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="relative overflow-hidden rounded-3xl bg-[#C25A37] px-7 py-16 text-center text-white sm:px-14 sm:py-20"
                >
                    <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/15" />
                    <div className="absolute -bottom-36 -left-20 h-80 w-80 rounded-full border border-white/15" />

                    <div className="relative z-10 mx-auto max-w-3xl">
                        <MessageCircle className="mx-auto h-10 w-10" />

                        <h2 className="mt-7 text-4xl font-black sm:text-6xl">
                            NOT SURE WHICH
                            <span className="block text-black/75">PLAN IS RIGHT?</span>
                        </h2>

                        <p className="mx-auto mt-6 max-w-xl leading-8 text-white/85">
                            Tell us about your goals. Let's discuss a training option
                            that makes sense for your fitness journey.
                        </p>

                        <Link
                            href="/contact"
                            className="group mt-9 inline-flex items-center gap-3 rounded-full bg-black px-8 py-4 font-bold text-[#C25A37] transition hover:bg-black hover:text-white"
                        >
                            Talk To Your Trainer
                            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
