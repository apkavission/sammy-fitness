
"use client";

import { motion } from "motion/react";
import {
    Target,
    HeartPulse,
    TrendingUp,
    ShieldCheck,
} from "lucide-react";

const principles = [
    {
        number: "01",
        title: "Train With Purpose",
        description:
            "Every workout should have a clear purpose connected to your personal fitness goals.",
        icon: Target,
    },
    {
        number: "02",
        title: "Build Healthy Habits",
        description:
            "Focus on sustainable routines that can become a natural part of your everyday life.",
        icon: HeartPulse,
    },
    {
        number: "03",
        title: "Progress Over Perfection",
        description:
            "Small, consistent improvements matter more than chasing unrealistic expectations.",
        icon: TrendingUp,
    },
    {
        number: "04",
        title: "Train With Care",
        description:
            "Respect your current fitness level and work towards improvement with a sensible approach.",
        icon: ShieldCheck,
    },
];

export default function TrainingPhilosophy() {
    return (
        <section className="section-padding bg-[var(--surface)]">
            <div className="container-main">
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mx-auto mb-16 max-w-2xl text-center"
                >
                    <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#C25A37]">
                        What Guides Me
                    </span>
                    <h2 className="mt-5 text-4xl font-black sm:text-5xl">
                        THE PHILOSOPHY
                        <span className="text-[#C25A37]"> BEHIND THE WORK.</span>
                    </h2>
                    <p className="mt-5 leading-8 text-muted">
                        Real progress comes from the right mindset, a structured plan
                        and consistent effort.
                    </p>
                </motion.div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {principles.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <motion.div
                                key={item.number}
                                initial={{ opacity: 0, y: 35 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                whileHover={{ y: -9 }}
                                className="group rounded-2xl border theme-border bg-[var(--background)] p-7 transition-colors hover:border-[#C25A37]"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="text-3xl font-black text-[#C25A37]/50">
                                        {item.number}
                                    </span>
                                    <div className="rounded-xl bg-[#C25A37]/10 p-3 text-[#C25A37] transition group-hover:bg-[#C25A37] group-hover:text-white">
                                        <Icon className="h-6 w-6" />
                                    </div>
                                </div>

                                <h3 className="mt-9 text-xl font-bold">{item.title}</h3>
                                <p className="mt-4 text-sm leading-7 text-muted">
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
