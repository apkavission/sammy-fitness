
import { Plus } from "lucide-react";

const words = [
    "STRENGTH",
    "DISCIPLINE",
    "PERFORMANCE",
    "CONSISTENCY",
    "TRANSFORMATION",
];

export default function MarqueeSection() {
    return (
        <section className="overflow-hidden bg-[#C25A37] py-6">
            <div className="marquee-track">
                {[...words, ...words, ...words, ...words].map((word, index) => (
                    <div
                        key={`${word}-${index}`}
                        className="flex items-center gap-8 sm:gap-12 px-5 sm:px-8"
                    >
                        <span className="text-2xl sm:text-4xl font-black tracking-tight text-white whitespace-nowrap">
                            {word}
                        </span>
                        <Plus className="text-white/70 shrink-0" size={22} />
                    </div>
                ))}
            </div>
        </section>
    );
}
