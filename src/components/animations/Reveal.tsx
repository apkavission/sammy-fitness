
"use client";

import { motion, useReducedMotion } from "motion/react";
import { ReactNode } from "react";

interface RevealProps {
    children: ReactNode;
    delay?: number;
    duration?: number;
    direction?: "up" | "down" | "left" | "right";
    className?: string;
    once?: boolean;
}

export default function Reveal({
    children,
    delay = 0,
    duration = 0.7,
    direction = "up",
    className = "",
    once = true,
}: RevealProps) {
    const reduceMotion = useReducedMotion();

    const positions = {
        up: { y: 45, x: 0 },
        down: { y: -45, x: 0 },
        left: { x: 45, y: 0 },
        right: { x: -45, y: 0 },
    };

    return (
        <motion.div
            initial={
                reduceMotion
                    ? false
                    : {
                        opacity: 0,
                        ...positions[direction],
                    }
            }
            whileInView={{
                opacity: 1,
                x: 0,
                y: 0,
            }}
            viewport={{ once, amount: 0.15 }}
            transition={{
                duration: reduceMotion ? 0 : duration,
                delay: reduceMotion ? 0 : delay,
                ease: [0.22, 1, 0.36, 1],
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}
