
import Link from "next/link";
import { ArrowUpRight, LoaderCircle } from "lucide-react";
import { ReactNode } from "react";

interface ButtonProps {
    children: ReactNode;
    href?: string;
    onClick?: () => void;
    variant?: "primary" | "outline" | "white";
    className?: string;
    type?: "button" | "submit" | "reset";
    disabled?: boolean;
    loading?: boolean;
    showArrow?: boolean;
}

export default function Button({
    children,
    href,
    onClick,
    variant = "primary",
    className = "",
    type = "button",
    disabled = false,
    loading = false,
    showArrow = true,
}: ButtonProps) {
    const styles = {
        primary: "btn-primary",
        outline: "btn-outline",
        white: "bg-white text-black hover:bg-[#C25A37] hover:text-white",
    };

    const content = (
        <>
            {loading ? (
                <LoaderCircle size={17} className="animate-spin" />
            ) : (
                children
            )}

            {showArrow && !loading && <ArrowUpRight size={17} />}
        </>
    );

    const baseClass = `
    inline-flex items-center justify-center gap-3
    rounded-full px-7 py-4 text-xs font-bold tracking-wider
    transition-all duration-300
    disabled:opacity-50 disabled:pointer-events-none
    ${styles[variant]} ${className}
  `;

    if (href) {
        return (
            <Link
                href={href}
                aria-disabled={disabled || loading}
                className={`${baseClass} ${disabled || loading ? "pointer-events-none opacity-50" : ""}`}
            >
                {content}
            </Link>
        );
    }

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled || loading}
            className={baseClass}
        >
            {content}
        </button>
    );
}
