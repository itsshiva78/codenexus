"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { SignUpButton, SignedIn, SignedOut } from "@clerk/nextjs";
import Link from "next/link";
import { ArrowRight, Play, Flame, Code2, Trophy, Brain } from "lucide-react";

const platforms = [
    { name: "LeetCode", color: "#FFA116", bg: "rgba(255,161,22,0.15)", solved: 347 },
    { name: "GFG", color: "#2F8D46", bg: "rgba(47,141,70,0.15)", solved: 213 },
    { name: "CF", color: "#318CE7", bg: "rgba(49,140,231,0.15)", solved: 189 },
    { name: "CC", color: "#5B4638", bg: "rgba(91,70,56,0.15)", solved: 94 },
];

const stats = [
    { label: "Problems Solved", value: "843", icon: Code2, color: "#ff7b00" },
    { label: "Current Streak", value: "32d", icon: Flame, color: "#ef4444" },
    { label: "Topics Covered", value: "14", icon: Brain, color: "#a855f7" },
    { label: "Contest Rank", value: "#847", icon: Trophy, color: "#eab308" },
];

export default function Hero() {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const rotateX = useSpring(useTransform(mouseY, [-300, 300], [15, -15]), {
        stiffness: 150,
        damping: 20,
    });
    const rotateY = useSpring(useTransform(mouseX, [-300, 300], [-15, 15]), {
        stiffness: 150,
        damping: 20,
    });

    function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set(e.clientX - rect.left - rect.width / 2);
        mouseY.set(e.clientY - rect.top - rect.height / 2);
    }
    function handleMouseLeave() {
        mouseX.set(0);
        mouseY.set(0);
    }

    return (
        <section
            id="home"
            className="min-h-screen flex items-center justify-center pt-24 pb-16 px-4 relative overflow-hidden"
        >
            {/* Background orbs */}
            <div className="absolute inset-0 pointer-events-none">
                <div
                    className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-[0.06] animate-float"
                    style={{ background: "radial-gradient(circle, #ff7b00, transparent)" }}
                />
                <div
                    className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full opacity-[0.04] animate-float"
                    style={{
                        background: "radial-gradient(circle, #a855f7, transparent)",
                        animationDelay: "2s",
                    }}
                />
                {/* Grid lines */}
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
                        backgroundSize: "60px 60px",
                    }}
                />
            </div>

            <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center relative z-10">
                {/* Left: Text */}
                <div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="inline-flex items-center gap-2 glass-card px-3 py-1.5 rounded-full text-sm text-orange-400 mb-6"
                    >
                        <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
                        Track. Improve. Dominate.
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="text-5xl lg:text-7xl font-black leading-tight mb-6"
                        style={{ fontFamily: "var(--font-orbitron)" }}
                    >
                        <span className="text-white">Your </span>
                        <span className="text-gradient">Unified</span>
                        <br />
                        <span className="text-white">Coding </span>
                        <span className="text-gradient">Journey</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="text-lg text-white/60 max-w-md mb-8 leading-relaxed"
                    >
                        Connect LeetCode, GFG, Codeforces &amp; CodeChef in one dashboard.
                        Discover weak topics, track streaks, and get a smart daily practice
                        plan — powered by your real data.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.3 }}
                        className="flex flex-wrap gap-4 mb-10"
                    >
                        <SignedOut>
                            <SignUpButton mode="redirect">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="btn-primary flex items-center gap-2 px-6 py-3 rounded-xl text-base"
                                >
                                    Get Started Free
                                    <ArrowRight size={18} />
                                </motion.button>
                            </SignUpButton>
                        </SignedOut>
                        <SignedIn>
                            <Link href="/dashboard">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="btn-primary flex items-center gap-2 px-6 py-3 rounded-xl text-base"
                                >
                                    Go to Dashboard
                                    <ArrowRight size={18} />
                                </motion.button>
                            </Link>
                        </SignedIn>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => {
                                document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
                            }}
                            className="btn-secondary flex items-center gap-2 px-6 py-3 rounded-xl text-base"
                        >
                            <Play size={16} />
                            See Demo
                        </motion.button>
                    </motion.div>

                    {/* Platform badges */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.7, delay: 0.5 }}
                        className="flex flex-wrap gap-3"
                    >
                        {platforms.map((p, i) => (
                            <motion.div
                                key={p.name}
                                initial={{ opacity: 0, rotateZ: -10 }}
                                animate={{ opacity: 1, rotateZ: 0 }}
                                transition={{ delay: 0.5 + i * 0.1, type: "spring", stiffness: 200 }}
                                className="flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium"
                                style={{
                                    background: p.bg,
                                    border: `1px solid ${p.color}33`,
                                    color: p.color,
                                }}
                            >
                                <span className="w-1.5 h-1.5 rounded-full" style={{ background: p.color }} />
                                {p.name}
                                <span className="text-white/40 text-xs">{p.solved}</span>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>

                {/* Right: 3D Profile Card */}
                <div className="flex justify-center items-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="perspective-1000"
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                    >
                        <motion.div
                            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                            className="w-80 glass-card p-6 rounded-2xl border border-orange-500/20 animate-pulse-glow"
                        >
                            {/* Card header */}
                            <div className="flex items-center gap-4 mb-5">
                                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-black font-black text-lg animate-float">
                                    S
                                </div>
                                <div>
                                    <p className="font-bold text-white text-lg">Shiva Dev</p>
                                    <p className="text-white/50 text-sm">@shiva_codes</p>
                                    <div className="flex items-center gap-1 text-orange-400 text-xs mt-0.5">
                                        <Flame size={12} />
                                        <span>32 day streak 🔥</span>
                                    </div>
                                </div>
                            </div>

                            {/* Stats grid */}
                            <div className="grid grid-cols-2 gap-3 mb-5">
                                {stats.map((stat) => (
                                    <div
                                        key={stat.label}
                                        className="rounded-xl p-3"
                                        style={{ background: "rgba(255,255,255,0.04)" }}
                                    >
                                        <stat.icon size={16} style={{ color: stat.color }} className="mb-1" />
                                        <p className="text-white font-bold text-xl">{stat.value}</p>
                                        <p className="text-white/40 text-xs">{stat.label}</p>
                                    </div>
                                ))}
                            </div>

                            {/* Platform progress */}
                            <div className="space-y-3">
                                {platforms.map((p) => (
                                    <div key={p.name}>
                                        <div className="flex justify-between text-xs mb-1">
                                            <span style={{ color: p.color }}>{p.name}</span>
                                            <span className="text-white/50">{p.solved} solved</span>
                                        </div>
                                        <div className="progress-bar">
                                            <motion.div
                                                className="progress-bar-fill"
                                                initial={{ width: 0 }}
                                                animate={{ width: `${(p.solved / 843) * 100}%` }}
                                                transition={{ duration: 1, delay: 0.8 }}
                                                style={{ background: p.color }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
