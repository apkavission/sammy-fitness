
"use client";

import { motion } from "motion/react";
import { faqCategories } from "./FAQData";

type Props = {
    activeCategory: string;
    onCategoryChange: (category: string) => void;
};

export default function FAQCategories({
    activeCategory,
    onCategoryChange,
}: Props) {
    return (
        <div className="flex flex-wrap justify-center gap-3">
            {faqCategories.map((category) => {
                const active = activeCategory === category;

                return (
                    <motion.button
                        key={category}
                        type="button"
                        whileHover={{ y: -3 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => onCategoryChange(category)}
                        className={`rounded-full border px-5 py-3 text-sm font-medium transition-all duration-300 ${active
                                ? "border-[#C25A37] bg-[#C25A37] text-white shadow-lg shadow-[#C25A37]/20"
                                : "border-[var(--border)] bg-[var(--surface)] text-muted hover:border-[#C25A37]/50 hover:text-[#C25A37]"
                            }`}
                    >
                        {category}
                    </motion.button>
                );
            })}
        </div>
    );
}
