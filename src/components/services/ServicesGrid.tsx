
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
    ArrowUpRight,
    Dumbbell,
    Flame,
    Activity,
    HeartPulse,
    UserRound,
    Monitor,
} from "lucide-react";

const services = [
    {
        number: "01",
        title: "Personal Training",
        description:
            "One-to-one training sessions built around your fitness level, goals and individual requirements.",
        image:
            "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61",
        icon: UserRound,
        benefits: ["Individual attention", "Structured workouts", "Goal-focused guidance"],
    },
    {
        number: "02",
        title: "Weight Management",
        description:
            "A practical fitness approach focused on improving activity levels, consistency and healthy habits.",
        image:
            "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
        icon: Flame,
        benefits: ["Activity planning", "Workout guidance", "Habit development"],
    },
    {
        number: "03",
        title: "Strength & Conditioning",
        description:
            "Build strength, improve physical performance and develop a more capable and resilient body.",
        image:
            "https://images.unsplash.com/photo-1534438327276-14e5300c3a48",
        icon: Dumbbell,
        benefits: ["Strength exercises", "Performance focus", "Progressive training"],
    },
    {
        number: "04",
        title: "Muscle Building",
        description:
            "Structured resistance training to support muscle development and improve overall strength.",
        image:
            "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e",
        icon: Activity,
        benefits: ["Resistance workouts", "Training structure", "Progress tracking"],
    },
    {
        number: "05",
        title: "Functional Fitness",
        description:
            "Training focused on movement, mobility, balance and strength for everyday physical activities.",
        image:
            "https://images.unsplash.com/photo-1518611012118-696072aa579a",
        icon: HeartPulse,
        benefits: ["Movement training", "Mobility exercises", "Overall fitness"],
    },
    {
        number: "06",
        title: "Online Coaching",
        description:
            "Fitness guidance and structured workout plans for people who prefer training remotely.",
        image:
            "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b",
        icon: Monitor,
        benefits: ["Remote guidance", "Flexible routine", "Workout planning"],
    },
];

export default function ServicesGrid() {
    return (
        <section id="all-services" className="section-padding">
            <div className="container-main">
                <div className="mx-auto mb-14 max-w-2xl text-center">
                    <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#C25A37]">
                        Find Your Training Style
                    </span>
                    <h2 className="mt-5 text-4xl font-black sm:text-5xl">
                        EXPLORE OUR
                        <span className="text-[#C25A37]"> SERVICES.</span>
                    </h2>
                    <p className="mt-5 leading-8 text-muted">
                        Choose a training approach that matches your current needs
                        and the goals you want to work towards.
                    </p>
                </div>

                <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                    {services.map((service, index) => {
                        const Icon = service.icon;

                        return (
                            <motion.article
                                key={service.number}
                                initial={{ opacity: 0, y: 35 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
                                whileHover={{ y: -8 }}
                                className="group overflow-hidden rounded-2xl border theme-border bg-[var(--surface)] transition-colors hover:border-[#C25A37]"
                            >
                                <div className="relative aspect-[16/10] overflow-hidden">
                                    <Image
                                        src={service.image}
                                        alt={service.title}
                                        fill
                                        unoptimized
                                        className="object-cover transition duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />

                                    <span className="absolute left-5 top-5 rounded-full border border-white/30 bg-black/30 px-4 py-2 text-sm font-bold text-white backdrop-blur-md">
                                        {service.number}
                                    </span>

                                    <div className="absolute bottom-5 left-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#C25A37] text-white">
                                        <Icon className="h-6 w-6" />
                                    </div>

                                    <span className="absolute bottom-6 right-5 text-sm font-bold uppercase tracking-wider text-white">
                                        Training Program
                                    </span>
                                </div>

                                <div className="p-6 sm:p-7">
                                    <h3 className="text-2xl font-black">{service.title}</h3>

                                    <p className="mt-4 min-h-[84px] text-sm leading-7 text-muted">
                                        {service.description}
                                    </p>

                                    <div className="mt-5 space-y-3">
                                        {service.benefits.map((benefit) => (
                                            <div
                                                key={benefit}
                                                className="flex items-center gap-3 text-sm"
                                            >
                                                <span className="h-1.5 w-1.5 rounded-full bg-[#C25A37]" />
                                                <span className="text-muted">{benefit}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <Link
                                        href="/contact"
                                        className="mt-7 flex items-center justify-between border-t theme-border pt-5 font-bold transition-colors hover:text-[#C25A37]"
                                    >
                                        Enquire Now
                                        <ArrowUpRight className="h-5 w-5 text-[#C25A37] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                                    </Link>
                                </div>
                            </motion.article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
