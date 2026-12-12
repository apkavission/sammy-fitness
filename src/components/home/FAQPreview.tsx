
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import Reveal from "@/components/animations/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const questions = [
    {
        question: "How do I get started with personal training?",
        answer: "Start by exploring the available services and packages. You can contact the trainer to discuss your fitness goals and choose an appropriate training plan.",
    },
    {
        question: "Are training programs personalized?",
        answer: "Training programs can be structured around individual fitness goals, experience levels and personal requirements.",
    },
    {
        question: "Can beginners join the training programs?",
        answer: "Yes. Beginners can explore suitable training options and discuss their starting fitness level before choosing a program.",
    },
    {
        question: "How can I choose the right package?",
        answer: "Compare the available package durations and inclusions. Contact the trainer if you need help deciding which option is appropriate for your goals.",
    },
];

export default function FAQPreview() {
    const [active, setActive] = useState<number | null>(0);

    return (
        <section className="section-padding overflow-hidden">
            <div className="container-main grid lg:grid-cols-[0.8fr_1.2fr] gap-14">

                <Reveal direction="left">
                    <SectionHeading
                        label="GOT QUESTIONS?"
                        title={
                            <>
                                WE'VE GOT
                                <span className="text-[#C25A37]"> ANSWERS.</span>
                            </>
                        }
                        description="A few things you might want to know before starting your fitness journey."
                    />

                    <Link
                        href="/faq"
                        className="inline-flex items-center gap-3 mt-9 text-sm font-bold text-[#C25A37] group"
                    >
                        VIEW ALL QUESTIONS
                        <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </Link>
                </Reveal>

                <Reveal direction="right">
                    <div className="border-t theme-border">
                        {questions.map((item, index) => (
                            <div key={item.question} className="border-b theme-border">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setActive(active === index ? null : index)
                                    }
                                    aria-expanded={active === index}
                                    className="w-full py-6 flex items-center justify-between gap-5 text-left group"
                                >
                                    <span className="flex items-start gap-5">
                                        <span className="text-xs font-bold text-[#C25A37] pt-1">
                                            0{index + 1}
                                        </span>
                                        <span className="font-bold text-sm sm:text-base group-hover:text-[#C25A37] transition-colors">
                                            {item.question}
                                        </span>
                                    </span>

                                    <span className={`h-9 w-9 rounded-full border theme-border flex items-center justify-center shrink-0 transition-all ${active === index
                                            ? "bg-[#C25A37] border-[#C25A37] text-white rotate-180"
                                            : ""
                                        }`}>
                                        <ChevronDown size={17} />
                                    </span>
                                </button>

                                <AnimatePresence initial={false}>
                                    {active === index && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="overflow-hidden"
                                        >
                                            <p className="pb-7 pl-10 sm:pl-12 pr-10 text-sm text-muted leading-8">
                                                {item.answer}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
