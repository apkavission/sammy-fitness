
"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, MessageCircle } from "lucide-react";

export default function ServicesCTA() {
    return (
        <section className="section-padding">
            <div className="container-main">
                <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="relative overflow-hidden rounded-3xl bg-[#C25A37] px-7 py-16 text-white sm:px-14 sm:py-20"
                >
                    <div className="absolute -right-20 -top-28 h-80 w-80 rounded-full border border-white/15" />
                    <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full border border-white/15" />

                    <div className="relative z-10 mx-auto max-w-3xl text-center">
                        <MessageCircle className="mx-auto h-10 w-10" />

                        <h2 className="mt-7 text-4xl font-black sm:text-6xl">
                            LET'S FIND YOUR
                            <span className="block text-black/75">FITNESS PATH.</span>
                        </h2>

                        <p className="mx-auto mt-6 max-w-xl leading-8 text-white/85">
                            Not sure which training option is right for you?
                            Get in touch and take the first step towards your goals.
                        </p>

                        <Link
                            href="/contact"
                            className="group mt-9 inline-flex items-center gap-3 rounded-full bg-black px-8 py-4 font-bold text-[#C25A37] transition hover:bg-black hover:text-white"
                        >
                            Contact Us
                            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
