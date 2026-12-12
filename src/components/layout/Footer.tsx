
import Link from "next/link";
import {
    ArrowUpRight,
    Dumbbell,
    Mail,
    Phone,
    MapPin,
    Camera,
    Play,
    Users,
} from "lucide-react";

const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Packages", href: "/packages" },
    { name: "Transformations", href: "/transformations" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
    { name: "FAQ", href: "/faq" },
];

const socials = [
    { icon: Camera, href: "#", label: "Instagram" },
    { icon: Users, href: "#", label: "Facebook" },
    { icon: Play, href: "#", label: "YouTube" },
];

export default function Footer() {
    return (
        <footer className="bg-[var(--footer)] border-t theme-border">
            <div className="container-main pt-20 pb-8">
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-12 pb-16">

                    {/* Brand */}
                    <div className="xl:col-span-2">
                        <Link href="/" className="inline-flex items-center gap-3">
                            <div className="h-12 w-12 rounded-xl bg-[#C25A37] text-white flex items-center justify-center">
                                <Dumbbell size={25} />
                            </div>

                            <div>
                                <div className="text-xl font-black tracking-wider">
                                    Sammy<span className="text-[#C25A37]">Fitness</span>
                                </div>
                                <div className="text-[9px] tracking-[0.25em] text-muted">
                                    PERSONAL TRAINING
                                </div>
                            </div>
                        </Link>

                        <h2 className="mt-8 max-w-md text-3xl md:text-4xl font-black leading-tight">
                            YOUR BODY CAN DO IT.
                            <span className="block text-[#C25A37]">
                                TRAIN YOUR MIND FIRST.
                            </span>
                        </h2>

                        <p className="mt-5 max-w-md text-sm leading-7 text-muted">
                            Personalized fitness coaching designed to help you
                            build strength, improve performance and become
                            your strongest self.
                        </p>

                        <div className="flex gap-3 mt-7">
                            {socials.map(({ icon: Icon, href, label }) => (
                                <a
                                    key={label}
                                    href={href}
                                    aria-label={label}
                                    className="h-11 w-11 rounded-full border theme-border flex items-center justify-center hover:bg-[#C25A37] hover:text-white hover:border-[#C25A37] transition-all"
                                >
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-sm font-bold tracking-widest uppercase mb-7">
                            QUICK LINKS
                        </h3>

                        <ul className="space-y-4">
                            {quickLinks.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="text-sm text-muted hover:text-[#C25A37] transition-colors inline-flex items-center gap-2"
                                    >
                                        <ArrowUpRight size={14} />
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-sm font-bold tracking-widest uppercase mb-7">
                            GET IN TOUCH
                        </h3>

                        <div className="space-y-5 text-sm text-muted">
                            <div className="flex items-start gap-3">
                                <Mail className="text-[#C25A37] shrink-0" size={18} />
                                <span>hello@example.com</span>
                            </div>

                            <div className="flex items-start gap-3">
                                <Phone className="text-[#C25A37] shrink-0" size={18} />
                                <span>+91 00000 00000</span>
                            </div>

                            <div className="flex items-start gap-3">
                                <MapPin className="text-[#C25A37] shrink-0" size={18} />
                                <span>Your City, India</span>
                            </div>
                        </div>

                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 mt-8 text-sm font-bold text-[#C25A37] hover:gap-4 transition-all"
                        >
                            CONTACT US
                            <ArrowUpRight size={17} />
                        </Link>
                    </div>
                </div>

                <div className="border-t theme-border pt-7 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-muted text-center">
                        © 2026 sammyfitness. All rights reserved.
                    </p>

                    <p className="text-xs text-muted tracking-widest">
                        BUILT FOR STRENGTH. BUILT FOR LIFE.
                    </p>
                </div>
            </div>
        </footer>
    );
}
