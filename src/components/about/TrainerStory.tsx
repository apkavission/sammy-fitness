
"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, Dumbbell } from "lucide-react";

const highlights = [
    { value: "01", label: "Personalised Training" },
    { value: "02", label: "Goal-Focused Approach" },
    { value: "03", label: "Consistent Guidance" },
];

export default function TrainerStory() {
    return (
        <section className="section-padding overflow-hidden">
            <div className="container-main grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
                <motion.div
                    initial={{ opacity: 0, x: -45 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.8 }}
                    className="relative mx-auto w-full max-w-xl"
                >
                    <div className="absolute -left-5 -top-5 h-32 w-32 border-l-2 border-t-2 border-[#C25A37]" />

                    <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                        <Image
                            src="https://images.unsplash.com/photo-1567013127542-490d757e51fc"
                            alt="Personal trainer working out"
                            fill
                            unoptimized
                            className="object-cover transition duration-700 hover:scale-105"
                        />
                    </div>

                    <div className="absolute -bottom-7 -right-4 flex items-center gap-4 rounded-2xl border theme-border bg-[var(--surface)] p-5 shadow-2xl sm:-right-8">
                        <div className="rounded-xl bg-[#C25A37] p-3 text-white">
                            <Dumbbell className="h-7 w-7" />
                        </div>
                        <div>
                            <p className="font-bold">Your Fitness Journey</p>
                            <p className="mt-1 text-sm text-muted">Starts with one decision</p>
                        </div>
                    </div>

                    <div className="absolute -bottom-5 -left-5 -z-10 h-40 w-40 rounded-full bg-[#C25A37]/15 blur-3xl" />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 45 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#C25A37]">
                        The Story Behind The Training
                    </span>

                    <h2 className="mt-5 text-4xl font-black leading-tight sm:text-5xl">
                        FITNESS IS PERSONAL.
                        <span className="block text-[#C25A37]">SO IS MY APPROACH.</span>
                    </h2>

                    <p className="mt-7 leading-8 text-muted">
                        Every person has a different starting point, different challenges
                        and a different definition of success. That is why training should
                        never be a one-size-fits-all experience.
                    </p>

                    <p className="mt-5 leading-8 text-muted">
                        My approach focuses on understanding your goals, building a
                        practical training routine and helping you develop habits that
                        support long-term progress.
                    </p>

                    <div className="mt-9 space-y-5">
                        {highlights.map((item, index) => (
                            <motion.div
                                key={item.value}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.12 }}
                                className="flex items-center gap-5 border-b theme-border pb-5"
                            >
                                <span className="text-2xl font-black text-[#C25A37]">
                                    {item.value}
                                </span>
                                <span className="font-semibold">{item.label}</span>
                                <ArrowUpRight className="ml-auto h-5 w-5 text-[#C25A37]" />
                            </motion.div>
                        ))}
                    </div>

                    <p className="mt-8 text-sm text-muted">
                        Replace this introduction with your trainer's real story,
                        experience and qualifications before publishing.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
