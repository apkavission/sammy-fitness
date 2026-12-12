
import type { Metadata } from "next";
import TransformationsHero from "@/components/transformations/TransformationsHero";
import TransformationStories from "@/components/transformations/TransformationStories";
import ProgressHighlights from "@/components/transformations/ProgressHighlights";
import TransformationCTA from "@/components/transformations/TransformationCTA";

export const metadata: Metadata = {
    title: "Fitness Transformations | Personal Training",
    description:
        "Explore fitness journeys, progress stories and the value of consistent personal training.",
};

export default function TransformationsPage() {
    return (
        <main>
            <TransformationsHero />
            <TransformationStories />
            <ProgressHighlights />
            <TransformationCTA />
        </main>
    );
}
