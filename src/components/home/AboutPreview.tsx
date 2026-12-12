
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import Reveal from "@/components/animations/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const benefits = [
    "Personalized workout programs",
    "Professional fitness guidance",
    "Goal-oriented training approach",
    "Continuous progress monitoring",
];

export default function AboutPreview() {
    return (
        <section className="section-padding overflow-hidden">
            <div className="container-main grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

                <Reveal direction="left">
                    <div className="relative max-w-[540px] mx-auto w-full">
                        <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
                            <Image
                                src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=1100&q=85"
                                alt="Personal fitness trainer during strength training"
                                fill
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                unoptimized
                                className="object-cover"
                            />
                        </div>

                        <div className="absolute -bottom-5 -right-3 sm:-right-8 bg-[#C25A37] p-6 sm:p-9 text-white">
                            <div className="text-4xl sm:text-5xl font-black">FIT</div>
                            <p className="mt-2 text-[9px] tracking-[0.2em] font-bold">
                                MINDSET FIRST
                            </p>
                        </div>

                        <div className="absolute -top-5 -left-5 h-28 w-28 border border-[#C25A37]/50 -z-10">
                            <Plus className="text-[#C25A37] m-3" size={25} />
                        </div>
                    </div>
                </Reveal>

                <div className="pt-5 lg:pt-0">
                    <Reveal>
                        <SectionHeading
                            label="ABOUT YOUR TRAINER"
                            title={
                                <>
                                    MORE THAN A
                                    <span className="text-[#C25A37]"> WORKOUT.</span>
                                    <br />
                                    A NEW MINDSET.
                                </>
                            }
                        />
                    </Reveal>

                    <Reveal delay={0.15}>
                        <p className="mt-7 text-sm sm:text-base leading-8 text-muted">
                            Fitness is not just about lifting weights or changing
                            how you look. It is about building discipline,
                            developing confidence and creating a healthier
                            lifestyle that lasts.
                        </p>

                        <p className="mt-4 text-sm sm:text-base leading-8 text-muted">
                            With personalized guidance and a structured
                            approach, every workout becomes a step towards
                            your individual fitness goals.
                        </p>
                    </Reveal>

                    <div className="mt-8 space-y-4">
                        {benefits.map((benefit, index) => (
                            <Reveal key={benefit} delay={index * 0.08}>
                                <div className="flex items-center gap-4">
                                    <div className="h-7 w-7 rounded-full bg-[#C25A37]/15 flex items-center justify-center text-[#C25A37]">
                                        <Check size={15} />
                                    </div>
                                    <span className="text-sm font-semibold">{benefit}</span>
                                </div>
                            </Reveal>
                        ))}
                    </div>

                    <Reveal delay={0.35}>
                        <Link
                            href="/about"
                            className="inline-flex items-center gap-3 mt-10 text-sm font-black tracking-wider text-[#C25A37] group"
                        >
                            DISCOVER MY STORY
                            <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </Link>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
