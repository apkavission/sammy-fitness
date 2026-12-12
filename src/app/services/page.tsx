
import type { Metadata } from "next";
import ServicesHero from "@/components/services/ServicesHero";
import ServicesGrid from "@/components/services/ServicesGrid";
import ServiceProcess from "@/components/services/ServiceProcess";
import ServicesCTA from "@/components/services/ServicesCTA";

export const metadata: Metadata = {
    title: "Fitness Training Services | Personal Training",
    description:
        "Explore personal training, strength and conditioning, muscle building, functional fitness and online coaching.",
};

export default function ServicesPage() {
    return (
        <main>
            <ServicesHero />
            <ServicesGrid />
            <ServiceProcess />
            <ServicesCTA />
        </main>
    );
}
