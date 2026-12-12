
import type { Metadata } from "next";
import FAQHero from "@/components/faq/FAQHero";
import FAQSection from "@/components/faq/FAQSection";
import FAQCTA from "@/components/faq/FAQCTA";

export const metadata: Metadata = {
    title: "Frequently Asked Questions | Personal Training",
    description:
        "Find answers about personal training, fitness coaching, packages, pricing and progress.",
};

export default function FAQPage() {
    return (
        <main className="overflow-hidden">
            <FAQHero />
            <FAQSection />
            <FAQCTA />
        </main>
    );
}
