
"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
    ArrowRight,
    Check,
    Dumbbell,
    Crown,
    Target,
} from "lucide-react";

const packages = [
    {
        id: "01",
        name: "Foundation",
        subtitle: "Build your starting point",
        description:
            "A starting option for people who want to establish a consistent fitness routine.",
        price: "Contact for pricing",
        duration: "Duration discussed with trainer",
        icon: Target,
        featured: false,
        features: [
            "Fitness goals discussion",
            "Training plan guidance",
            "Workout structure",
            "Progress review",
        ],
    },
    {
        id: "02",
        name: "Progress",
        subtitle: "Take your training further",
        description:
            "A structured training option for people looking to work consistently towards their goals.",
        price: "Contact for pricing",
        duration: "Duration discussed with trainer",
        icon: Dumbbell,
        featured: true,
        features: [
            "Everything in Foundation",
            "Structured training sessions",
            "Training progress review",
            "Plan adjustments when needed",
        ],
    },
    {
        id: "03",
        name: "Complete",
        subtitle: "A more dedicated approach",
        description:
            "An option for people looking for a more dedicated and personalised training experience.",
        price: "Contact for pricing",
        duration: "Duration discussed with trainer",
        icon: Crown,
        featured: false,
        features: [
            "Everything in Progress",
            "Personalised training approach",
            "Regular progress discussions",
            "Additional training guidance",
        ],
    },
];

export default function PackageCards() {
    return (
        <section id="training-packages" className="section-padding">
            <div className="container-main">
                <div className="mx-auto mb-14 max-w-2xl text-center">
                    <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#C25A37]">
                        Choose Your Plan
                    </span>

                    <h2 className="mt-5 text-4xl font-black sm:text-5xl">
                        TRAINING
                        <span className="text-[#C25A37]"> PACKAGES.</span>
                    </h2>

                    <p className="mt-5 leading-8 text-muted">
                        Find an option that fits your fitness goals and discuss
                        the right training plan with your trainer.
                    </p>
                </div>

                <div className="grid items-stretch gap-7 lg:grid-cols-3">
                    {packages.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <motion.article
                                key={item.id}
                                initial={{ opacity: 0, y: 35 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{ duration: 0.6, delay: index * 0.12 }}
                                whileHover={{ y: -8 }}
                                className={`relative flex flex-col overflow-hidden rounded-2xl border p-7 transition-colors sm:p-8 ${item.featured
                                        ? "border-[#C25A37] bg-[#C25A37] text-white shadow-2xl shadow-[#C25A37]/15"
                                        : "theme-border bg-[var(--surface)]"
                                    }`}
                            >
                                {item.featured && (
                                    <span className="absolute right-5 top-5 rounded-full bg-white px-4 py-2 text-xs font-black uppercase tracking-wider text-[#C25A37]">
                                        Popular Choice
                                    </span>
                                )}

                                <div
                                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${item.featured
                                            ? "bg-white/15 text-white"
                                            : "bg-[#C25A37]/10 text-[#C25A37]"
                                        }`}
                                >
                                    <Icon className="h-7 w-7" />
                                </div>

                                <p
                                    className={`mt-8 text-sm font-semibold ${item.featured ? "text-white/75" : "text-[#C25A37]"
                                        }`}
                                >
                                    {item.subtitle}
                                </p>

                                <h3 className="mt-2 text-3xl font-black">{item.name}</h3>

                                <p
                                    className={`mt-4 min-h-[72px] text-sm leading-7 ${item.featured ? "text-white/80" : "text-muted"
                                        }`}
                                >
                                    {item.description}
                                </p>

                                <div
                                    className={`my-7 border-y py-6 ${item.featured ? "border-white/20" : "theme-border"
                                        }`}
                                >
                                    <p className="text-xl font-black">{item.price}</p>
                                    <p
                                        className={`mt-2 text-xs ${item.featured ? "text-white/70" : "text-muted"
                                            }`}
                                    >
                                        {item.duration}
                                    </p>
                                </div>

                                <div className="flex-1 space-y-4">
                                    <p className="text-sm font-bold">Package includes</p>

                                    {item.features.map((feature) => (
                                        <div key={feature} className="flex items-start gap-3">
                                            <Check
                                                className={`mt-0.5 h-5 w-5 shrink-0 ${item.featured ? "text-white" : "text-[#C25A37]"
                                                    }`}
                                            />
                                            <span
                                                className={`text-sm ${item.featured ? "text-white/85" : "text-muted"
                                                    }`}
                                            >
                                                {feature}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <Link
                                    href={`/contact?package=${item.name.toLowerCase()}`}
                                    className={`mt-9 flex items-center justify-center gap-3 rounded-full px-6 py-4 text-sm font-bold transition ${item.featured
                                            ? "bg-white text-[#C25A37] hover:bg-black hover:text-white"
                                            : "bg-[#C25A37] text-white hover:bg-[#a9472b]"
                                        }`}
                                >
                                    Enquire About This Plan
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                            </motion.article>
                        );
                    })}
                </div>

                <p className="mt-8 text-center text-xs leading-6 text-muted">
                    Package names, inclusions and pricing are illustrative demo content.
                    Confirm actual offerings and prices with the trainer before publishing.
                </p>
            </div>
        </section>
    );
}
