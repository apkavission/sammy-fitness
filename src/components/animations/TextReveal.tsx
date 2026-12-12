
"use client";

import { motion, useReducedMotion } from "motion/react";
import { ReactNode } from "react";

interface TextRevealProps {
    children: ReactNode;
    className?: string;
    delay?: number;
}

export default function TextReveal({
    children,
    className = "",
    delay = 0,
}: TextRevealProps) {
    const reduceMotion = useReducedMotion();

    return (
        <motion.div
            initial={
                reduceMotion
                    ? false
                    : { opacity: 0, y: 35, filter: "blur(8px)" }
            }
            animate={{
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
            }}
            transition={{
                duration: reduceMotion ? 0 : 0.9,
                delay: reduceMotion ? 0 : delay,
                ease: [0.22, 1, 0.36, 1],
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}
