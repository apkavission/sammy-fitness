
"use client";

import { motion } from "motion/react";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";

const contactItems = [
    {
        title: "Email Address",
        value: "Add your email address",
        description: "For training enquiries and questions.",
        icon: Mail,
    },
    {
        title: "Phone Number",
        value: "Add your phone number",
        description: "For direct communication.",
        icon: Phone,
    },
    {
        title: "Training Location",
        value: "Add your training location",
        description: "Your gym or coaching location.",
        icon: MapPin,
    },
    {
        title: "Availability",
        value: "By Appointment",
        description: "Contact us to discuss a suitable time.",
        icon: Clock3,
    },
];

export default function ContactInfo() {
    return (
        <div className="grid gap-4 sm:grid-cols-2">
            {contactItems.map((item, index) => {
                const Icon = item.icon;

                return (
                    <motion.div
                        key={item.title}
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.5, delay: index * 0.08 }}
                        whileHover={{ y: -6 }}
                        className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 hover:border-[#C25A37]/50 hover:shadow-xl hover:shadow-[#C25A37]/5"
                    >
                        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#C25A37]/10 text-[#C25A37] transition-colors duration-300 group-hover:bg-[#C25A37] group-hover:text-white">
                            <Icon size={22} />
                        </div>

                        <h3 className="text-lg font-semibold">{item.title}</h3>
                        <p className="mt-2 break-words font-medium text-[#C25A37]">
                            {item.value}
                        </p>
                        <p className="mt-2 text-sm leading-6 text-muted">
                            {item.description}
                        </p>
                    </motion.div>
                );
            })}
        </div>
    );
}
