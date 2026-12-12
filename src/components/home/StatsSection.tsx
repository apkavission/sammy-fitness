
import Reveal from "@/components/animations/Reveal";
import Counter from "@/components/animations/Counter";

const stats = [
    { value: 500, suffix: "+", label: "TRAINING SESSIONS" },
    { value: 95, suffix: "%", label: "CLIENT COMMITMENT" },
    { value: 10, suffix: "+", label: "TRAINING PROGRAMS" },
    { value: 100, suffix: "%", label: "PERSONALIZED CARE" },
];

export default function StatsSection() {
    return (
        <section className="bg-[var(--surface)] border-y theme-border py-16">
            <div className="container-main grid grid-cols-2 lg:grid-cols-4 gap-y-12">
                {stats.map((stat, index) => (
                    <Reveal key={stat.label} delay={index * 0.1}>
                        <div className="text-center px-3">
                            <h3 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight">
                                <Counter
                                    value={stat.value}
                                    suffix={stat.suffix}
                                />
                            </h3>

                            <div className="mt-4 mx-auto h-[2px] w-10 bg-[#C25A37]" />

                            <p className="mt-4 text-[9px] sm:text-xs tracking-[0.16em] font-bold text-muted">
                                {stat.label}
                            </p>
                        </div>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}
