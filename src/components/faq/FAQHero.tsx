
"use client";

import { motion } from "motion/react";
import { ArrowDown, HelpCircle } from "lucide-react";

export default function FAQHero() {
    return (
        <section className="relative overflow-hidden border-b border-[var(--border)]">
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-[#C25A37]/10 blur-[110px]" />
                <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-[#C25A37]/5 blur-[110px]" />
            </div>

            <div className="container-main section-padding relative">
                <div className="mx-auto max-w-4xl text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#C25A37]/30 bg-[#C25A37]/10 px-4 py-2 text-sm font-medium text-[#C25A37]"
                    >
                        <HelpCircle size={17} />
                        Frequently Asked Questions
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-7xl"
                    >
                        Got Questions?
                        <span className="block text-[#C25A37]">
                            We've Got Answers.
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg"
                    >
                        Find answers to common questions about personal training,
                        coaching, packages and your fitness journey.
                    </motion.p>

                    <motion.a
                        href="#faq-content"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        whileHover={{ y: -4 }}
                        whileTap={{ scale: 0.97 }}
                        className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#C25A37] px-7 py-4 font-semibold text-white shadow-lg shadow-[#C25A37]/20 transition hover:bg-[#ad4c2d]"
                    >
                        Explore FAQs
                        <ArrowDown size={18} />
                    </motion.a>
                </div>
            </div>
        </section>
    );
}
