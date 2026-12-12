
"use client";

const categories = [
    "All",
    "Training",
    "Strength",
    "Lifestyle",
    "Gym",
];

interface GalleryFiltersProps {
    activeCategory: string;
    onCategoryChange: (category: string) => void;
}

export default function GalleryFilters({
    activeCategory,
    onCategoryChange,
}: GalleryFiltersProps) {
    return (
        <div className="flex flex-wrap items-center justify-center gap-3">
            {categories.map((category) => {
                const active = activeCategory === category;

                return (
                    <button
                        key={category}
                        type="button"
                        onClick={() => onCategoryChange(category)}
                        aria-pressed={active}
                        className={`rounded-full border px-6 py-3 text-sm font-bold transition-all duration-300 ${active
                                ? "border-[#C25A37] bg-[#C25A37] text-white shadow-lg shadow-[#C25A37]/20"
                                : "theme-border hover:border-[#C25A37] hover:text-[#C25A37]"
                            }`}
                    >
                        {category}
                    </button>
                );
            })}
        </div>
    );
}
