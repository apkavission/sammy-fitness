
"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Dumbbell } from "lucide-react";

export default function ContactCTA() {
    return (
        <section className="section-padding">
            <div className="container-main">
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative overflow-hidden rounded-3xl bg-[#C25A37] px-6 py-14 text-center text-white sm:px-12 sm:py-16"
                >
                    <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full border border-white/15" />
                    <div className="pointer-events-none absolute -bottom-28 -left-16 h-80 w-80 rounded-full border border-white/15" />

                    <div className="relative mx-auto max-w-3xl">
                        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                            <Dumbbell size={28} />
                        </div>

                        <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
                            Ready to Work on Yourself?
                        </h2>

                        <p className="mx-auto mt-5 max-w-xl leading-8 text-white/85">
                            Explore the training options and find a package that matches
                            your fitness goals.
                        </p>

                        <Link
                            href="/packages"
                            className="mt-8 inline-flex items-center gap-3 rounded-full bg-black px-7 py-4 font-semibold text-[#C25A37] transition hover:-translate-y-1 hover:shadow-xl"
                        >
                            Explore Packages
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
