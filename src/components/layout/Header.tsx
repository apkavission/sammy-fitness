
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
    Menu,
    X,
    ArrowUpRight,
    Dumbbell,
} from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const navigation = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Packages", href: "/packages" },
    { name: "Transformations", href: "/transformations" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
    { name: "FAQ", href: "/faq" },
];

export default function Header() {
    const pathname = usePathname();
    const [menuOpen, setMenuOpen] = useState(false);

    const isActive = (href: string) => {
        if (href === "/") return pathname === "/";
        return pathname.startsWith(href);
    };

    return (
        <>
            <header className="fixed top-0 left-0 z-50 w-full theme-header border-b theme-border">
                <div className="container-main h-[82px] flex items-center justify-between gap-5">

                    {/* Logo */}
                    <Link
                        href="/"
                        className="flex items-center gap-3 shrink-0"
                        onClick={() => setMenuOpen(false)}
                    >
                        <div className="h-11 w-11 rounded-xl bg-[#C25A37] text-white flex items-center justify-center">
                            <Dumbbell size={24} strokeWidth={2.2} />
                        </div>

                        <div className="leading-tight">
                            <span className="block text-lg font-black tracking-wider">
                                Sammy<span className="text-[#C25A37]">Fitness</span>
                            </span>
                            <span className="text-[9px] tracking-[0.27em] text-muted font-semibold">
                                PERSONAL TRAINING
                            </span>
                        </div>
                    </Link>

                    {/* Desktop navigation */}
                    <nav className="hidden xl:flex items-center gap-5">
                        {navigation.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`relative text-[12px] font-semibold whitespace-nowrap transition-colors duration-300 hover:text-[#C25A37] ${isActive(item.href)
                                        ? "text-[#C25A37]"
                                        : "text-muted"
                                    }`}
                            >
                                {item.name}
                                {isActive(item.href) && (
                                    <motion.span
                                        layoutId="active-nav"
                                        className="absolute -bottom-2 left-0 h-[2px] w-full bg-[#C25A37]"
                                    />
                                )}
                            </Link>
                        ))}
                    </nav>

                    {/* Actions */}
                    <div className="flex items-center gap-3 shrink-0">
                        <ThemeToggle />

                        <Link
                            href="/contact"
                            className="hidden md:flex items-center gap-2 rounded-full btn-primary px-5 py-3 text-xs font-bold"
                        >
                            LET'S TALK
                            <ArrowUpRight size={16} />
                        </Link>

                        <button
                            type="button"
                            onClick={() => setMenuOpen(!menuOpen)}
                            className="xl:hidden h-10 w-10 flex items-center justify-center rounded-full border theme-border"
                            aria-label={menuOpen ? "Close menu" : "Open menu"}
                        >
                            {menuOpen ? <X size={21} /> : <Menu size={21} />}
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile menu */}
            <AnimatePresence>
                {menuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setMenuOpen(false)}
                            className="fixed inset-0 z-40 bg-black/60 xl:hidden"
                        />

                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 27, stiffness: 240 }}
                            className="fixed right-0 top-0 z-50 h-dvh w-[min(88%,390px)] surface border-l theme-border p-6 pt-24 xl:hidden overflow-y-auto"
                        >
                            <div className="mb-7 flex items-center justify-between">
                                <span className="text-xs font-bold tracking-[0.2em] text-[#C25A37]">
                                    EXPLORE
                                </span>
                                <button
                                    onClick={() => setMenuOpen(false)}
                                    className="h-9 w-9 rounded-full border theme-border flex items-center justify-center"
                                    aria-label="Close navigation"
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            <nav className="flex flex-col">
                                {navigation.map((item, index) => (
                                    <motion.div
                                        key={item.href}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.045 }}
                                    >
                                        <Link
                                            href={item.href}
                                            onClick={() => setMenuOpen(false)}
                                            className={`flex items-center justify-between border-b theme-border py-4 text-lg font-semibold transition-colors hover:text-[#C25A37] ${isActive(item.href)
                                                    ? "text-[#C25A37]"
                                                    : ""
                                                }`}
                                        >
                                            {item.name}
                                            <ArrowUpRight size={17} />
                                        </Link>
                                    </motion.div>
                                ))}
                            </nav>

                            <Link
                                href="/contact"
                                onClick={() => setMenuOpen(false)}
                                className="mt-8 flex items-center justify-center gap-2 rounded-full btn-primary p-4 text-sm font-bold"
                            >
                                START YOUR JOURNEY
                                <ArrowUpRight size={17} />
                            </Link>

                            <p className="mt-8 text-center text-xs text-muted">
                                BUILD STRENGTH. BUILD CONFIDENCE.
                            </p>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
