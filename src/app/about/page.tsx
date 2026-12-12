
import AboutHero from "@/components/about/AboutHero";
import TrainerStory from "@/components/about/TrainerStory";
import TrainingPhilosophy from "@/components/about/TrainingPhilosophy";
import TrainingApproach from "@/components/about/TrainingApproach";
import AboutCTA from "@/components/about/AboutCTA";

export const metadata = {
    title: "About | Personal Training",
    description:
        "Discover the training philosophy, approach and story behind your personal fitness journey.",
};

export default function AboutPage() {
    return (
        <main>
            <AboutHero />
            <TrainerStory />
            <TrainingPhilosophy />
            <TrainingApproach />
            <AboutCTA />
        </main>
    );
}
