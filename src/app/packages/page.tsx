
import type { Metadata } from "next";
import PackagesHero from "@/components/packages/PackagesHero";
import PackageCards from "@/components/packages/PackageCards";
import PackageComparison from "@/components/packages/PackageComparison";
import PackagesCTA from "@/components/packages/PackagesCTA";

export const metadata: Metadata = {
    title: "Fitness Packages | Personal Training",
    description:
        "Explore personal training packages and find a fitness plan that matches your goals.",
};

export default function PackagesPage() {
    return (
        <main>
            <PackagesHero />
            <PackageCards />
            <PackageComparison />
            <PackagesCTA />
        </main>
    );
}
