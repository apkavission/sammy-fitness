
"use client";

import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import type { FAQItem } from "./FAQData";

type Props = {
    items: FAQItem[];
    openItems: number[];
    onToggle: (id: number) => void;
};

export default function FAQAccordion({
    items,
    openItems,
    onToggle,
}: Props) {
    if (items.length === 0) {
        return (
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-6 py-16 text-center">
                <h3 className="text-xl font-semibold">No Questions Found</h3>
                <p className="mt-3 text-sm text-muted">
                    Try another search term or choose a different category.
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {items.map((item, index) => {
                const isOpen = openItems.includes(item.id);
                const answerId = `faq-answer-${item.id}`;

                return (
                    <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.035 }}
                        className={`overflow-hidden rounded-2xl border bg-[var(--surface)] transition-all duration-300 ${isOpen
                                ? "border-[#C25A37]/50 shadow-lg shadow-[#C25A37]/5"
                                : "border-[var(--border)] hover:border-[#C25A37]/30"
                            }`}
                    >
                        <button
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={answerId}
                            onClick={() => onToggle(item.id)}
                            className="flex w-full items-center justify-between gap-5 p-5 text-left sm:p-6"
                        >
                            <div className="flex items-start gap-4">
                                <span
                                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold transition-colors ${isOpen
                                            ? "bg-[#C25A37] text-white"
                                            : "bg-[#C25A37]/10 text-[#C25A37]"
                                        }`}
                                >
                                    {String(item.id).padStart(2, "0")}
                                </span>

                                <div>
                                    <span className="mb-2 inline-block text-xs font-semibold uppercase tracking-wider text-[#C25A37]">
                                        {item.category}
                                    </span>

                                    <h3 className="text-base font-semibold leading-7 sm:text-lg">
                                        {item.question}
                                    </h3>
                                </div>
                            </div>

                            <motion.span
                                animate={{ rotate: isOpen ? 180 : 0 }}
                                transition={{ duration: 0.25 }}
                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${isOpen
                                        ? "bg-[#C25A37] text-white"
                                        : "bg-[var(--background)] text-muted"
                                    }`}
                            >
                                <ChevronDown size={19} />
                            </motion.span>
                        </button>

                        <AnimatePresence initial={false}>
                            {isOpen && (
                                <motion.div
                                    id={answerId}
                                    key="answer"
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.3, ease: "easeInOut" }}
                                    className="overflow-hidden"
                                >
                                    <div className="border-t border-[var(--border)] px-5 pb-6 pt-5 sm:px-6">
                                        <p className="pl-0 text-sm leading-8 text-muted sm:pl-[3.25rem]">
                                            {item.answer}
                                        </p>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                );
            })}
        </div>
    );
}
