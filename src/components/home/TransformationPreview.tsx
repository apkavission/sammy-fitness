
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Trophy } from "lucide-react";
import Reveal from "@/components/animations/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const transformations = [
    {
        name: "CLIENT TRANSFORMATION 01",
        category: "STRENGTH & FITNESS",
        image: "photo-1534438327276-14e5300c3a48",
    },
    {
        name: "CLIENT TRANSFORMATION 02",
        category: "FITNESS JOURNEY",
        image: "photo-1583454110551-21f2fa2afe61",
    },
];

export default function TransformationPreview() {
    return (
        <section className="section-padding bg-[var(--surface)] overflow-hidden">
            <div className="container-main">

                <Reveal>
                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
                        <SectionHeading
                            label="REAL JOURNEYS"
                            title={
                                <>
                                    RESULTS THAT
                                    <span className="text-[#C25A37]"> INSPIRE.</span>
                                </>
                            }
                            description="Every fitness journey is different. Celebrate the dedication, consistency and progress behind every transformation."
                        />

                        <Link
                            href="/transformations"
                            className="inline-flex items-center gap-3 text-sm font-bold text-[#C25A37] shrink-0"
                        >
                            VIEW ALL STORIES <ArrowUpRight size={18} />
                        </Link>
                    </div>
                </Reveal>

                <div className="grid md:grid-cols-2 gap-6">
                    {transformations.map((item, index) => (
                        <Reveal key={item.name} delay={index * 0.15}>
                            <Link
                                href="/transformations"
                                className="group block relative overflow-hidden"
                            >
                                <div className="relative aspect-[4/3]">
                                    <Image
                                        src={`https://images.unsplash.com/${item.image}?w=1100&q=85`}
                                        alt={item.name}
                                        fill
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                        unoptimized
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />

                                    <div className="absolute left-7 bottom-7 right-7 text-white">
                                        <div className="flex items-center gap-2 text-[#E9A17F] text-[10px] font-bold tracking-[0.2em]">
                                            <Trophy size={15} />
                                            {item.category}
                                        </div>

                                        <div className="mt-4 flex items-center justify-between gap-4">
                                            <h3 className="text-xl sm:text-2xl font-black">
                                                {item.name}
                                            </h3>
                                            <span className="h-12 w-12 rounded-full bg-[#C25A37] flex items-center justify-center shrink-0 group-hover:bg-white group-hover:text-black transition-colors">
                                                <ArrowUpRight size={21} />
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
