
"use client";

import { motion } from "motion/react";
import { ArrowDown, MessageCircle } from "lucide-react";

export default function ContactHero() {
    return (
        <section className="relative overflow-hidden border-b border-[var(--border)]">
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute -top-32 right-0 h-96 w-96 rounded-full bg-[#C25A37]/10 blur-[110px]" />
                <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#C25A37]/5 blur-[100px]" />
            </div>

            <div className="container-main section-padding relative">
                <div className="mx-auto max-w-4xl text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#C25A37]/30 bg-[#C25A37]/10 px-4 py-2 text-sm font-medium text-[#C25A37]"
                    >
                        <MessageCircle size={16} />
                        Let's Start a Conversation
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-7xl"
                    >
                        Your Fitness Journey
                        <span className="block text-[#C25A37]">Starts With a Hello.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg"
                    >
                        Have questions about personal training, coaching or packages?
                        Share your goals and let's discuss the right approach for you.
                    </motion.p>

                    <motion.a
                        href="#contact-form"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        whileHover={{ y: -4 }}
                        whileTap={{ scale: 0.97 }}
                        className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#C25A37] px-7 py-4 font-semibold text-white shadow-lg shadow-[#C25A37]/20 transition hover:bg-[#ad4c2d]"
                    >
                        Send an Enquiry
                        <ArrowDown size={18} />
                    </motion.a>
                </div>
            </div>
        </section>
    );
}
