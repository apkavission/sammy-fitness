
"use client";

import { motion } from "motion/react";
import { Check, Minus } from "lucide-react";

const comparison = [
    {
        feature: "Fitness goals discussion",
        foundation: true,
        progress: true,
        complete: true,
    },
    {
        feature: "Training plan guidance",
        foundation: true,
        progress: true,
        complete: true,
    },
    {
        feature: "Structured training sessions",
        foundation: false,
        progress: true,
        complete: true,
    },
    {
        feature: "Progress review",
        foundation: true,
        progress: true,
        complete: true,
    },
    {
        feature: "Plan adjustments",
        foundation: false,
        progress: true,
        complete: true,
    },
    {
        feature: "Personalised training approach",
        foundation: false,
        progress: false,
        complete: true,
    },
];

function FeatureStatus({ included }: { included: boolean }) {
    return included ? (
        <Check className="mx-auto h-5 w-5 text-[#C25A37]" />
    ) : (
        <Minus className="mx-auto h-5 w-5 text-muted/50" />
    );
}

export default function PackageComparison() {
    return (
        <section className="section-padding bg-[var(--surface)]">
            <div className="container-main">
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mx-auto mb-12 max-w-2xl text-center"
                >
                    <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#C25A37]">
                        Compare Your Options
                    </span>
                    <h2 className="mt-5 text-4xl font-black sm:text-5xl">
                        FIND YOUR
                        <span className="text-[#C25A37]"> FIT.</span>
                    </h2>
                    <p className="mt-5 leading-8 text-muted">
                        Compare the illustrative package features below.
                        Actual inclusions should be confirmed with your trainer.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="overflow-x-auto rounded-2xl border theme-border bg-[var(--background)]"
                >
                    <table className="w-full min-w-[650px] border-collapse text-left">
                        <thead>
                            <tr className="border-b theme-border">
                                <th className="p-5 text-sm font-bold sm:p-6">Features</th>
                                <th className="p-5 text-center text-sm font-bold sm:p-6">
                                    Foundation
                                </th>
                                <th className="bg-[#C25A37]/10 p-5 text-center text-sm font-bold text-[#C25A37] sm:p-6">
                                    Progress
                                </th>
                                <th className="p-5 text-center text-sm font-bold sm:p-6">
                                    Complete
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {comparison.map((item, index) => (
                                <tr
                                    key={item.feature}
                                    className={`border-b theme-border ${index === comparison.length - 1 ? "border-b-0" : ""
                                        }`}
                                >
                                    <td className="p-5 text-sm font-medium sm:p-6">
                                        {item.feature}
                                    </td>
                                    <td className="p-5 text-center">
                                        <FeatureStatus included={item.foundation} />
                                    </td>
                                    <td className="bg-[#C25A37]/5 p-5 text-center">
                                        <FeatureStatus included={item.progress} />
                                    </td>
                                    <td className="p-5 text-center">
                                        <FeatureStatus included={item.complete} />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </motion.div>
            </div>
        </section>
    );
}
