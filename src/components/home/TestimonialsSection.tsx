
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import Reveal from "@/components/animations/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const testimonials = [
    {
        name: "CLIENT ONE",
        role: "PERSONAL TRAINING",
        text: "The structured approach and consistent guidance helped me become more disciplined with my fitness routine. Every session had a purpose.",
    },
    {
        name: "CLIENT TWO",
        role: "STRENGTH TRAINING",
        text: "I really appreciate the personalized training approach. The sessions are challenging, motivating and designed around individual goals.",
    },
    {
        name: "CLIENT THREE",
        role: "FITNESS COACHING",
        text: "The best part of the experience is having a clear plan and someone guiding the process. It made consistency much easier.",
    },
];

export default function TestimonialsSection() {
    const [active, setActive] = useState(0);

    const change = (direction: number) => {
        setActive((current) =>
            (current + direction + testimonials.length) % testimonials.length
        );
    };

    const item = testimonials[active];

    return (
        <section className="section-padding bg-[var(--surface)] overflow-hidden">
            <div className="container-main grid lg:grid-cols-[0.8fr_1.2fr] gap-14 items-center">

                <Reveal direction="left">
                    <SectionHeading
                        label="CLIENT EXPERIENCES"
                        title={
                            <>
                                WORDS THAT
                                <span className="text-[#C25A37]"> MOTIVATE.</span>
                            </>
                        }
                        description="Every training journey is personal. Here's a space for clients to share their experience."
                    />

                    <div className="mt-10 flex gap-3">
                        <button
                            type="button"
                            onClick={() => change(-1)}
                            aria-label="Previous testimonial"
                            className="h-12 w-12 rounded-full border theme-border flex items-center justify-center hover:bg-[#C25A37] hover:text-white hover:border-[#C25A37] transition-all"
                        >
                            <ArrowLeft size={19} />
                        </button>

                        <button
                            type="button"
                            onClick={() => change(1)}
                            aria-label="Next testimonial"
                            className="h-12 w-12 rounded-full bg-[#C25A37] text-white flex items-center justify-center hover:bg-[#a94729] transition-all"
                        >
                            <ArrowRight size={19} />
                        </button>
                    </div>
                </Reveal>

                <Reveal direction="right">
                    <div className="relative bg-[var(--card)] border theme-border p-7 sm:p-12 lg:p-14 min-h-[350px]">
                        <Quote
                            size={65}
                            className="absolute top-8 right-8 text-[#C25A37]/15"
                            fill="currentColor"
                        />

                        <div className="flex gap-1 text-[#C25A37]">
                            {Array.from({ length: 5 }).map((_, index) => (
                                <Star key={index} size={16} fill="currentColor" />
                            ))}
                        </div>

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={active}
                                initial={{ opacity: 0, x: 25 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -25 }}
                                transition={{ duration: 0.3 }}
                            >
                                <p className="mt-9 text-xl sm:text-2xl lg:text-3xl font-semibold leading-relaxed">
                                    "{item.text}"
                                </p>

                                <div className="mt-10 pt-7 border-t theme-border flex items-center justify-between gap-4">
                                    <div>
                                        <h3 className="font-black tracking-wider">
                                            {item.name}
                                        </h3>
                                        <p className="mt-2 text-[10px] font-bold tracking-[0.18em] text-[#C25A37]">
                                            {item.role}
                                        </p>
                                    </div>

                                    <span className="text-4xl font-black text-[var(--border)]">
                                        0{active + 1}
                                    </span>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
