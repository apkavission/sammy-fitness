
"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, MessageCircle } from "lucide-react";

export default function FAQCTA() {
    return (
        <section className="section-padding pt-0">
            <div className="container-main">
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] px-6 py-14 text-center sm:px-12 sm:py-16"
                >
                    <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#C25A37]/10 blur-[90px]" />

                    <div className="relative mx-auto max-w-2xl">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C25A37]/10 text-[#C25A37]">
                            <MessageCircle size={27} />
                        </div>

                        <h2 className="mt-6 text-3xl font-bold sm:text-4xl">
                            Still Have Questions?
                        </h2>

                        <p className="mt-4 leading-8 text-muted">
                            Can't find what you're looking for? Get in touch and share
                            your questions about training and coaching.
                        </p>

                        <Link
                            href="/contact"
                            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#C25A37] px-7 py-4 font-semibold text-white shadow-lg shadow-[#C25A37]/20 transition hover:-translate-y-1 hover:bg-[#ad4c2d]"
                        >
                            Contact Us
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
