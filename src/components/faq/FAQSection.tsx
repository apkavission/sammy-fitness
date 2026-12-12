
"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import FAQCategories from "./FAQCategories";
import FAQAccordion from "./FAQAccordion";
import { faqData } from "./FAQData";

export default function FAQSection() {
    const [activeCategory, setActiveCategory] = useState("All Questions");
    const [search, setSearch] = useState("");
    const [openItems, setOpenItems] = useState<number[]>([]);

    const filteredFAQs = useMemo(() => {
        const query = search.trim().toLowerCase();

        return faqData.filter((item) => {
            const matchesCategory =
                activeCategory === "All Questions" ||
                item.category === activeCategory;

            const matchesSearch =
                !query ||
                item.question.toLowerCase().includes(query) ||
                item.answer.toLowerCase().includes(query) ||
                item.category.toLowerCase().includes(query);

            return matchesCategory && matchesSearch;
        });
    }, [activeCategory, search]);

    const toggleItem = (id: number) => {
        setOpenItems((current) =>
            current.includes(id)
                ? current.filter((item) => item !== id)
                : [...current, id]
        );
    };

    const clearSearch = () => {
        setSearch("");
    };

    return (
        <section id="faq-content" className="section-padding">
            <div className="container-main">
                <div className="mx-auto mb-12 max-w-3xl text-center">
                    <motion.span
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C25A37]"
                    >
                        Help Centre
                    </motion.span>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="mt-4 text-3xl font-bold sm:text-4xl"
                    >
                        Everything You Need to Know
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="mt-4 leading-8 text-muted"
                    >
                        Browse the topics or search for a specific question.
                    </motion.p>
                </div>

                <div className="mx-auto mb-9 max-w-2xl">
                    <div className="relative">
                        <Search
                            size={20}
                            className="absolute left-5 top-1/2 -translate-y-1/2 text-muted"
                        />

                        <input
                            type="search"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search your question..."
                            className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] py-4 pl-14 pr-14 text-sm outline-none transition focus:border-[#C25A37] focus:ring-2 focus:ring-[#C25A37]/10"
                            aria-label="Search frequently asked questions"
                        />

                        <AnimatePresence>
                            {search && (
                                <motion.button
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    type="button"
                                    onClick={clearSearch}
                                    aria-label="Clear search"
                                    className="absolute right-4 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--background)] text-muted hover:text-[#C25A37]"
                                >
                                    <X size={17} />
                                </motion.button>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                <div className="mb-10">
                    <FAQCategories
                        activeCategory={activeCategory}
                        onCategoryChange={(category) => {
                            setActiveCategory(category);
                            setOpenItems([]);
                        }}
                    />
                </div>

                <div className="mx-auto max-w-4xl">
                    <div className="mb-5 flex items-center justify-between gap-4">
                        <p className="text-sm text-muted">
                            Showing{" "}
                            <span className="font-semibold text-[var(--foreground)]">
                                {filteredFAQs.length}
                            </span>{" "}
                            questions
                        </p>

                        {openItems.length > 0 && (
                            <button
                                type="button"
                                onClick={() => setOpenItems([])}
                                className="text-sm font-medium text-[#C25A37] hover:underline"
                            >
                                Close all
                            </button>
                        )}
                    </div>

                    <FAQAccordion
                        items={filteredFAQs}
                        openItems={openItems}
                        onToggle={toggleItem}
                    />
                </div>
            </div>
        </section>
    );
}
