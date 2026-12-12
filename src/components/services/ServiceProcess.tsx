
"use client";

import { motion } from "motion/react";
import { ClipboardList, CalendarCheck, Dumbbell, TrendingUp } from "lucide-react";

const process = [
    {
        number: "01",
        title: "Share Your Goals",
        description: "Tell us what you want to achieve and what your current routine looks like.",
        icon: ClipboardList,
    },
    {
        number: "02",
        title: "Choose Your Training",
        description: "Find a training option that suits your goals, preferences and schedule.",
        icon: CalendarCheck,
    },
    {
        number: "03",
        title: "Start Training",
        description: "Follow your workout structure and build consistency one session at a time.",
        icon: Dumbbell,
    },
    {
        number: "04",
        title: "Work On Progress",
        description: "Review your progress and adapt your training as your needs evolve.",
        icon: TrendingUp,
    },
];

export default function ServiceProcess() {
    return (
        <section className="section-padding bg-[var(--surface)]">
            <div className="container-main">
                <div className="mx-auto mb-14 max-w-2xl text-center">
                    <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#C25A37]">
                        Simple. Structured. Personal.
                    </span>
                    <h2 className="mt-5 text-4xl font-black sm:text-5xl">
                        HOW IT
                        <span className="text-[#C25A37]"> WORKS.</span>
                    </h2>
                </div>

                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {process.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <motion.div
                                key={item.number}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.12 }}
                                className="relative rounded-2xl border theme-border bg-[var(--background)] p-7"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="text-4xl font-black text-[#C25A37]/40">
                                        {item.number}
                                    </span>
                                    <div className="rounded-xl bg-[#C25A37]/10 p-3 text-[#C25A37]">
                                        <Icon className="h-6 w-6" />
                                    </div>
                                </div>

                                <h3 className="mt-8 text-xl font-bold">{item.title}</h3>
                                <p className="mt-3 text-sm leading-7 text-muted">
                                    {item.description}
                                </p>

                                {index !== process.length - 1 && (
                                    <div className="absolute -right-5 top-12 z-10 hidden h-px w-10 bg-[#C25A37]/40 lg:block" />
                                )}
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
