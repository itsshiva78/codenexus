"use client";

import { useEffect, useRef } from "react";
import { useMotionValue, useSpring, useTransform, motion, useInView } from "framer-motion";

interface RollingNumberProps {
    value: number;
    className?: string;
    duration?: number;
}

export function RollingNumber({ value, className = "", duration = 2 }: RollingNumberProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    // Smooth motion value starting at 0
    const motionValue = useMotionValue(0);
    const springValue = useSpring(motionValue, {
        stiffness: 70,
        damping: 30,
        restDelta: 0.001
    });

    // Formatting as an integer
    const displayValue = useTransform(springValue, (latest) => Math.round(latest).toLocaleString());

    useEffect(() => {
        if (isInView) {
            motionValue.set(value);
        }
    }, [isInView, value, motionValue]);

    return (
        <motion.span ref={ref} className={className}>
            {displayValue}
        </motion.span>
    );
}
