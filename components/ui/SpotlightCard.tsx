"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface SpotlightCardProps {
    children: React.ReactNode;
    className?: string;
    spotlightColor?: string;
    tiltIntensity?: number;
    glareIntensity?: number;
    showTilt?: boolean;
}

export function SpotlightCard({
    children,
    className = "",
    spotlightColor = "rgba(255, 123, 0, 0.15)",
    tiltIntensity = 20,
    showTilt = true,
}: SpotlightCardProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Spring configuration for smooth movement
    const springConfig = { stiffness: 150, damping: 20 };
    const smoothX = useSpring(mouseX, springConfig);
    const smoothY = useSpring(mouseY, springConfig);

    // 3D Tilt values - initialized to 0 to prevent tilt on load
    const rotateX = useSpring(0, springConfig);
    const rotateY = useSpring(0, springConfig);

    function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
        if (!containerRef.current) return;
        const { left, top, width, height } = containerRef.current.getBoundingClientRect();
        const x = e.clientX - left;
        const y = e.clientY - top;

        mouseX.set(x);
        mouseY.set(y);

        // Update tilt ranges dynamically based on card size
        if (showTilt) {
            const rx = ((y - height / 2) / (height / 2)) * -tiltIntensity;
            const ry = ((x - width / 2) / (width / 2)) * tiltIntensity;
            rotateX.set(rx);
            rotateY.set(ry);
        }
    }

    function handleMouseLeave() {
        setIsHovered(false);
        if (showTilt) {
            rotateX.set(0);
            rotateY.set(0);
        }
    }

    return (
        <div
            className="perspective-1000 preserve-3d"
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={handleMouseLeave}
            ref={containerRef}
        >
            <motion.div
                className={`relative overflow-hidden group preserve-3d transition-shadow duration-500 ${className}`}
                style={{
                    rotateX: showTilt ? rotateX : 0,
                    rotateY: showTilt ? rotateY : 0,
                    transformStyle: "preserve-3d",
                }}
            >
                {/* Spotlight/Glare Effect */}
                <motion.div
                    className="pointer-events-none absolute -inset-px opacity-0 transition duration-500 group-hover:opacity-100 z-30"
                    style={{
                        background: useTransform(
                            [smoothX, smoothY],
                            ([x, y]) => `radial-gradient(600px circle at ${x}px ${y}px, ${spotlightColor}, transparent 40%)`
                        ),
                    }}
                />

                {/* Depth Layers wrapper */}
                <div className={`relative z-10 ${showTilt ? "preserve-3d" : ""}`}>
                    {children}
                </div>
            </motion.div>
        </div>
    );
}
