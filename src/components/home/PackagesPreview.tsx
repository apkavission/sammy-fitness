
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import Reveal from "@/components/animations/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const packages = [
    {
        name: "STARTER",
        duration: "1 MONTH",
        description: "A focused starting point for building your fitness routine.",
        features: [
            "Personalized workout plan",
            "Training guidance",
            "Progress monitoring",
            "Basic fitness consultation",
        ],
        featured: false,
    },
    {
        name: "TRANSFORM",
        duration: "3 MONTHS",
        description: "A structured program for consistent fitness development.",
        features: [
            "Customized training plan",
            "Regular progress reviews",
            "Nutrition guidance",
            "Priority coaching support",
            "Goal-based adjustments",
        ],
        featured: true,
    },
    {
        name: "ELITE",
        duration: "6 MONTHS",
        description: "Long-term coaching for a stronger and healthier lifestyle.",
        features: [
            "Advanced workout planning",
            "Personalized coaching",
            "Nutrition guidance",
            "Regular progress tracking",
            "Dedicated support",
        ],
        featured: false,
    },
];

export default function PackagesPreview() {
    return (
        <section className="section-padding overflow-hidden">
            <div className="container-main">

                <Reveal>
                    <div className="text-center mb-16">
                        <SectionHeading
                            label="INVEST IN YOURSELF"
                            align="center"
                            title={
                                <>
                                    CHOOSE YOUR
                                    <span className="text-[#C25A37]"> JOURNEY.</span>
                                </>
                            }
                            description="Every great transformation begins with a commitment. Choose a coaching duration that works for you."
                        />
                    </div>
                </Reveal>

                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch">
                    {packages.map((item, index) => (
                        <Reveal key={item.name} delay={index * 0.12}>
                            <div
                                className={`relative h-full flex flex-col border p-8 sm:p-9 transition-all duration-300 hover:-translate-y-2 ${item.featured
                                        ? "border-[#C25A37] bg-[#C25A37]/[0.07] shadow-[0_20px_70px_rgba(194,90,55,0.12)]"
                                        : "border-[var(--border)] bg-[var(--card)]"
                                    }`}
                            >
                                {item.featured && (
                                    <span className="absolute top-0 right-8 -translate-y-1/2 bg-[#C25A37] px-5 py-2 text-[9px] tracking-widest font-black text-white">
                                        MOST POPULAR
                                    </span>
                                )}

                                <span className="text-xs font-bold tracking-[0.25em] text-[#C25A37]">
                                    {item.name}
                                </span>

                                <h3 className="mt-5 text-4xl font-black">
                                    {item.duration}
                                </h3>

                                <p className="mt-5 text-sm text-muted leading-7 min-h-[56px]">
                                    {item.description}
                                </p>

                                <div className="h-px bg-[var(--border)] my-8" />

                                <span className="text-[10px] tracking-widest font-black text-muted">
                                    PACKAGE INCLUDES
                                </span>

                                <ul className="mt-6 space-y-5 flex-1">
                                    {item.features.map((feature) => (
                                        <li key={feature} className="flex items-start gap-3 text-sm">
                                            <Check className="text-[#C25A37] shrink-0" size={17} />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>

                                <Link
                                    href="/packages"
                                    className={`mt-10 flex items-center justify-between rounded-full px-6 py-4 text-xs font-black tracking-widest transition-all ${item.featured
                                            ? "bg-[#C25A37] text-white hover:bg-white hover:text-black"
                                            : "border border-[var(--border)] hover:border-[#C25A37] hover:text-[#C25A37]"
                                        }`}
                                >
                                    EXPLORE PACKAGE
                                    <ArrowUpRight size={18} />
                                </Link>
                            </div>
                        </Reveal>
                    ))}
                </div>

                <p className="mt-8 text-center text-xs text-muted">
                    Package prices and final inclusions will be configured for the business.
                </p>
            </div>
        </section>
    );
}
