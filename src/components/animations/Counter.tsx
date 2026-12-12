
"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

interface CounterProps {
    value: number;
    suffix?: string;
    duration?: number;
    className?: string;
}

export default function Counter({
    value,
    suffix = "",
    duration = 1800,
    className = "",
}: CounterProps) {
    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once: true });
    const reduceMotion = useReducedMotion();
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!isInView) return;

        if (reduceMotion) {
            setCount(value);
            return;
        }

        let frame = 0;
        const startTime = performance.now();

        const animate = (now: number) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 4);

            setCount(Math.floor(eased * value));

            if (progress < 1) {
                frame = requestAnimationFrame(animate);
            }
        };

        frame = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(frame);
    }, [isInView, value, duration, reduceMotion]);

    return (
        <span ref={ref} className={className}>
            {count.toLocaleString("en-IN")}
            {suffix}
        </span>
    );
}
