
"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

const steps = [
    {
        number: "01",
        title: "Understand Your Goals",
        description:
            "Start by understanding your fitness goals, current routine and training preferences.",
    },
    {
        number: "02",
        title: "Build Your Plan",
        description:
            "Create a structured training approach that fits your needs and everyday schedule.",
    },
    {
        number: "03",
        title: "Train Consistently",
        description:
            "Follow your routine with proper guidance, focus and consistency.",
    },
    {
        number: "04",
        title: "Review Your Progress",
        description:
            "Evaluate your progress and adjust your approach as your fitness journey develops.",
    },
];

export default function TrainingApproach() {
    return (
        <section className="section-padding overflow-hidden">
            <div className="container-main">
                <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
                    <motion.div
                        initial={{ opacity: 0, x: -35 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#C25A37]">
                            A Clear Process
                        </span>

                        <h2 className="mt-5 text-4xl font-black leading-tight sm:text-5xl">
                            YOUR JOURNEY.
                            <span className="block text-[#C25A37]">YOUR PACE.</span>
                        </h2>

                        <p className="mt-5 leading-8 text-muted">
                            A structured approach makes it easier to stay focused.
                            Here is how the training journey is designed.
                        </p>

                        <div className="mt-10 space-y-7">
                            {steps.map((step, index) => (
                                <motion.div
                                    key={step.number}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.12 }}
                                    className="flex gap-5"
                                >
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#C25A37]/10 font-black text-[#C25A37]">
                                        {step.number}
                                    </div>

                                    <div>
                                        <h3 className="text-lg font-bold">{step.title}</h3>
                                        <p className="mt-2 text-sm leading-7 text-muted">
                                            {step.description}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 35 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                            <Image
                                src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e"
                                alt="Strength training session"
                                fill
                                unoptimized
                                className="object-cover transition duration-700 hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                            <div className="absolute bottom-7 left-7 right-7 text-white">
                                <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#F4B860]">
                                    <CheckCircle2 className="h-5 w-5" />
                                    Focus on consistency
                                </div>
                                <p className="text-2xl font-black sm:text-3xl">
                                    STRONGER HABITS.
                                    <br />
                                    STRONGER YOU.
                                </p>
                            </div>
                        </div>

                        <div className="absolute -right-5 -top-5 -z-10 h-40 w-40 rounded-full bg-[#C25A37]/20 blur-3xl" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
