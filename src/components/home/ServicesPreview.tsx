
"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import Reveal from "@/components/animations/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const services = [
    {
        number: "01",
        title: "PERSONAL TRAINING",
        description: "One-to-one coaching designed around your body and individual goals.",
        image: "photo-1581009146145-b5ef050c2e1e",
    },
    {
        number: "02",
        title: "WEIGHT MANAGEMENT",
        description: "Build healthier habits with structured exercise and fitness guidance.",
        image: "photo-1571019613454-1cb2f99b2d8b",
    },
    {
        number: "03",
        title: "MUSCLE BUILDING",
        description: "Develop strength and muscle with progressive training programs.",
        image: "photo-1534438327276-14e5300c3a48",
    },
    {
        number: "04",
        title: "STRENGTH TRAINING",
        description: "Improve physical performance through focused strength development.",
        image: "photo-1583454110551-21f2fa2afe61",
    },
];

export default function ServicesPreview() {
    return (
        <section className="section-padding bg-[var(--surface)] overflow-hidden">
            <div className="container-main">

                <Reveal>
                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
                        <SectionHeading
                            label="WHAT WE OFFER"
                            title={
                                <>
                                    TRAIN WITH
                                    <span className="text-[#C25A37]"> PURPOSE.</span>
                                </>
                            }
                            description="The right training approach makes all the difference. Find the program that matches your goals."
                        />

                        <Link
                            href="/services"
                            className="inline-flex items-center gap-3 text-sm font-bold text-[#C25A37] shrink-0"
                        >
                            ALL SERVICES <ArrowUpRight size={18} />
                        </Link>
                    </div>
                </Reveal>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {services.map((service, index) => (
                        <Reveal key={service.number} delay={index * 0.1}>
                            <motion.div
                                whileHover={{ y: -10 }}
                                transition={{ duration: 0.3 }}
                                className="group relative h-[420px] overflow-hidden rounded-sm bg-[#171717]"
                            >
                                <Image
                                    src={`https://images.unsplash.com/${service.image}?w=800&q=85`}
                                    alt={service.title}
                                    fill
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                    unoptimized
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />

                                <div className="absolute inset-0 p-6 flex flex-col justify-between text-white">
                                    <span className="text-sm font-bold tracking-widest text-white/70">
                                        / {service.number}
                                    </span>

                                    <div>
                                        <div className="h-[2px] w-10 bg-[#C25A37] mb-5 group-hover:w-20 transition-all duration-500" />

                                        <h3 className="text-xl font-black leading-tight">
                                            {service.title}
                                        </h3>

                                        <p className="mt-3 text-xs text-white/70 leading-6">
                                            {service.description}
                                        </p>

                                        <Link
                                            href="/services"
                                            aria-label={`Explore ${service.title}`}
                                            className="mt-6 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#C25A37] group-hover:bg-white group-hover:text-black transition-colors"
                                        >
                                            <ArrowUpRight size={20} />
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
