"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";

export function Scene3D() {
    const [mounted, setMounted] = useState(false);
    const { scrollY } = useScroll();

    // Mouse tracking for lateral parallax
    const mouseX = useMotionValue(0.5);
    const mouseY = useMotionValue(0.5);
    const springMX = useSpring(mouseX, { stiffness: 50, damping: 20 });
    const springMY = useSpring(mouseY, { stiffness: 50, damping: 20 });

    useEffect(() => {
        setMounted(true);
        const handleMove = (e: MouseEvent) => {
            mouseX.set(e.clientX / window.innerWidth);
            mouseY.set(e.clientY / window.innerHeight);
        };
        window.addEventListener("mousemove", handleMove);
        return () => window.removeEventListener("mousemove", handleMove);
    }, [mouseX, mouseY]);

    // Parallax values for geometric shapes
    const y1 = useTransform(scrollY, [0, 2000], [0, -400]);
    const y2 = useTransform(scrollY, [0, 2000], [0, -800]);
    const y3 = useTransform(scrollY, [0, 2000], [0, -200]);

    // Lateral motion based on mouse
    const x1 = useTransform(springMX, [0, 1], [-30, 30]);
    const x2 = useTransform(springMX, [0, 1], [50, -50]);
    const x3 = useTransform(springMX, [0, 1], [-100, 100]);

    const springY1 = useSpring(y1, { stiffness: 100, damping: 30 });
    const springY2 = useSpring(y2, { stiffness: 100, damping: 30 });
    const springY3 = useSpring(y3, { stiffness: 100, damping: 30 });

    if (!mounted) return null;

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {/* Ambient Vertical Lines (1px thin) */}
            <div className="absolute inset-0 flex justify-between px-10 opacity-[0.02]">
                {[...Array(8)].map((_, i) => (
                    <div key={i} className="w-[1px] h-full bg-white" />
                ))}
            </div>

            {/* Deep Parallax Shapes */}
            <motion.div
                style={{ y: springY1, x: x1, rotateZ: 45 }}
                className="absolute top-[15%] left-[5%] w-72 h-72 border border-white/[0.04] rounded-full blur-3xl"
            />
            <motion.div
                style={{ y: springY2, x: x2 }}
                className="absolute top-[55%] right-[10%] w-[500px] h-[500px] border border-orange-500/[0.03] rounded-full blur-[80px]"
            />
            <motion.div
                style={{ y: springY3, x: x3, rotateZ: -15 }}
                className="absolute top-[35%] left-[30%] w-48 h-48 border border-white/[0.06] rounded-xl"
            />

            {/* Floating particles/grid fragments */}
            <div className="absolute inset-0 opacity-[0.05]">
                <div
                    className="absolute top-1/4 left-1/4 w-[1px] h-20 bg-gradient-to-b from-transparent via-white to-transparent"
                    style={{ animation: "float 6s ease-in-out infinite" }}
                />
                <div
                    className="absolute top-1/2 right-1/3 w-[1px] h-32 bg-gradient-to-b from-transparent via-orange-400 to-transparent"
                    style={{ animation: "float 8s ease-in-out infinite", animationDelay: "1s" }}
                />
            </div>
        </div>
    );
}
