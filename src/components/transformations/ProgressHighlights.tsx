
"use client";

import { motion } from "motion/react";
import {
    Dumbbell,
    HeartPulse,
    Target,
    TrendingUp,
} from "lucide-react";

const highlights = [
    {
        title: "Strength Development",
        description:
            "Work towards improving strength through structured resistance training.",
        icon: Dumbbell,
    },
    {
        title: "Better Fitness",
        description:
            "Build stamina and improve your overall physical fitness.",
        icon: HeartPulse,
    },
    {
        title: "Personal Goals",
        description:
            "Focus on milestones that are meaningful to your own fitness journey.",
        icon: Target,
    },
    {
        title: "Consistent Progress",
        description:
            "Develop routines that support steady and sustainable improvements.",
        icon: TrendingUp,
    },
];

export default function ProgressHighlights() {
    return (
        <section className="section-padding bg-[var(--surface)]">
            <div className="container-main">
                <div className="mx-auto mb-14 max-w-2xl text-center">
                    <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#C25A37]">
                        Beyond The Numbers
                    </span>

                    <h2 className="mt-5 text-4xl font-black sm:text-5xl">
                        PROGRESS LOOKS
                        <span className="text-[#C25A37]"> DIFFERENT.</span>
                    </h2>

                    <p className="mt-5 leading-8 text-muted">
                        Fitness improvement is not just about appearance.
                        It is also about strength, confidence and consistency.
                    </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {highlights.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.12 }}
                                whileHover={{ y: -8 }}
                                className="rounded-2xl border theme-border bg-[var(--background)] p-7"
                            >
                                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#C25A37]/10 text-[#C25A37]">
                                    <Icon className="h-7 w-7" />
                                </div>

                                <h3 className="mt-7 text-xl font-bold">{item.title}</h3>

                                <p className="mt-3 text-sm leading-7 text-muted">
                                    {item.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
