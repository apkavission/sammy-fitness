
"use client";

import { motion } from "motion/react";
import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";

export default function ContactSection() {
    return (
        <section className="section-padding">
            <div className="container-main">
                <div className="mb-12 grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
                    <div>
                        <motion.span
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C25A37]"
                        >
                            Get In Touch
                        </motion.span>

                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="mt-4 text-3xl font-bold sm:text-4xl"
                        >
                            Let's Talk About Your Goals.
                        </motion.h2>
                    </div>

                    <p className="max-w-xl leading-8 text-muted lg:justify-self-end">
                        Whether you're just starting out or looking to take your training
                        further, share your requirements and explore the possibilities.
                    </p>
                </div>

                <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
                    <div className="space-y-6">
                        <ContactInfo />

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="rounded-2xl border border-[#C25A37]/20 bg-[#C25A37]/5 p-6"
                        >
                            <h3 className="text-lg font-semibold">
                                Not Sure Where to Start?
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-muted">
                                Tell us your current fitness level and what you want to
                                achieve. You can discuss the available training options
                                before choosing a package.
                            </p>
                        </motion.div>
                    </div>

                    <ContactForm />
                </div>
            </div>
        </section>
    );
}
