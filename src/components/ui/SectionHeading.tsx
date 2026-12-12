
import { ReactNode } from "react";

interface SectionHeadingProps {
    label: string;
    title: ReactNode;
    description?: string;
    align?: "left" | "center";
    className?: string;
}

export default function SectionHeading({
    label,
    title,
    description,
    align = "left",
    className = "",
}: SectionHeadingProps) {
    return (
        <div
            className={`
        ${align === "center" ? "text-center mx-auto items-center" : "text-left items-start"}
        flex flex-col max-w-3xl ${className}
      `}
        >
            <span className="section-label">{label}</span>

            <h2 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08]">
                {title}
            </h2>

            {description && (
                <p className="mt-5 max-w-2xl text-sm sm:text-base leading-8 text-muted">
                    {description}
                </p>
            )}
        </div>
    );
}
