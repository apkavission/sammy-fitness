
import type { Metadata } from "next";
import ContactHero from "@/components/contact/ContactHero";
import ContactSection from "@/components/contact/ContactSection";
import ContactCTA from "@/components/contact/ContactCTA";

export const metadata: Metadata = {
    title: "Contact | Personal Training",
    description:
        "Get in touch to discuss personal training, fitness coaching and available packages.",
};

export default function ContactPage() {
    return (
        <main className="overflow-hidden">
            <ContactHero />
            <ContactSection />
            <ContactCTA />
        </main>
    );
}
