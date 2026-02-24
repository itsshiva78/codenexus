"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
    PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis,
    CartesianGrid, ResponsiveContainer,
} from "recharts";
import { Code2, Flame, Brain, Trophy, TrendingUp, Globe } from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { RollingNumber } from "@/components/ui/RollingNumber";

const difficultyData = [
    { name: "Easy", value: 312, color: "#22c55e" },
    { name: "Medium", value: 389, color: "#eab308" },
    { name: "Hard", value: 142, color: "#ef4444" },
];

const weeklyData = [
    { day: "Mon", solved: 8 },
    { day: "Tue", solved: 12 },
    { day: "Wed", solved: 5 },
    { day: "Thu", solved: 15 },
    { day: "Fri", solved: 9 },
    { day: "Sat", solved: 18 },
    { day: "Sun", solved: 11 },
];

const platformCards = [
    { name: "LeetCode", solved: 347, rating: null, streak: 32, color: "#FFA116", label: "Problems" },
    { name: "Codeforces", solved: 189, rating: 1642, streak: null, color: "#318CE7", label: "Rating" },
    { name: "GeeksForGeeks", solved: 213, rating: null, streak: 14, color: "#2F8D46", label: "Problems" },
    { name: "CodeChef", solved: 94, rating: 1887, streak: null, color: "#5B4638", label: "Rating" },
];

const statCards = [
    { label: "Total Solved", value: 843, icon: Code2, color: "#ff7b00", suffix: "" },
    { label: "Day Streak", value: 32, icon: Flame, color: "#ef4444", suffix: "d" },
    { label: "Topics Covered", value: 14, icon: Brain, color: "#a855f7", suffix: "" },
    { label: "Platforms", value: 4, icon: Trophy, color: "#eab308", suffix: "" },
];

const Counter = ({ value, suffix = "" }: { value: number; suffix?: string }) => (
    <>
        <RollingNumber value={value} />
        {suffix}
    </>
);

const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ name: string; value: number; payload: { color: string } }> }) => {
    if (active && payload && payload.length) {
        return (
            <div className="glass-card px-3 py-2 text-sm">
                <p style={{ color: payload[0].payload.color }}>{payload[0].name}</p>
                <p className="text-white font-bold">{payload[0].value} solved</p>
            </div>
        );
    }
    return null;
};

export default function StatsMatrix() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    return (
        <section id="features" className="section-padding bg-black" ref={ref}>
            <div className="max-w-7xl mx-auto">
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-14"
                >
                    <p className="text-orange-400 text-sm font-semibold uppercase tracking-widest mb-3">
                        Your Stats
                    </p>
                    <h2
                        className="text-4xl lg:text-5xl font-black mb-4"
                        style={{ fontFamily: "var(--font-orbitron)" }}
                    >
                        <span className="text-white">Unified </span>
                        <span className="text-gradient">Dashboard</span>
                    </h2>
                    <p className="text-white/50 max-w-xl mx-auto">
                        All your coding stats in one beautiful view. See exactly where you
                        stand across every platform.
                    </p>
                </motion.div>

                {/* Stat Cards */}
                <motion.div
                    initial="hidden"
                    animate={isInView ? "show" : "hidden"}
                    variants={{
                        hidden: { opacity: 0 },
                        show: {
                            opacity: 1,
                            transition: { staggerChildren: 0.1 }
                        }
                    }}
                    className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10"
                >
                    {statCards.map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                show: { opacity: 1, y: 0 }
                            }}
                        >
                            <SpotlightCard spotlightColor={`${stat.color}15`} className="rounded-2xl h-full">
                                <div className="glass-card-hover p-5 rounded-2xl h-full relative overflow-hidden preserve-3d">
                                    {/* Parallax Icon */}
                                    <div
                                        className="absolute -right-4 -bottom-4 opacity-[0.03] text-white rotate-12 pointer-events-none"
                                        style={{ transform: "translateZ(20px)" }}
                                    >
                                        <stat.icon size={100} />
                                    </div>

                                    <div className="relative z-10">
                                        <stat.icon size={22} style={{ color: stat.color }} className="mb-3" />
                                        <p className="text-3xl font-black text-white mb-1">
                                            <Counter value={stat.value} suffix={stat.suffix} />
                                        </p>
                                        <p className="text-white/50 text-sm">{stat.label}</p>
                                    </div>
                                </div>
                            </SpotlightCard>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Charts Row */}
                <div className="grid lg:grid-cols-2 gap-6 mb-6">
                    {/* Pie Chart */}
                    <SpotlightCard className="rounded-2xl" spotlightColor="rgba(255, 123, 0, 0.1)">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="glass-card p-6 rounded-2xl h-full"
                        >
                            <div className="flex items-center gap-2 mb-4">
                                <TrendingUp size={18} className="text-orange-400" />
                                <h3 className="text-white font-bold">Difficulty Breakdown</h3>
                            </div>
                            <div className="flex items-center gap-6">
                                <ResponsiveContainer width={160} height={160}>
                                    <PieChart>
                                        <Pie
                                            data={difficultyData}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={45}
                                            outerRadius={70}
                                            dataKey="value"
                                            strokeWidth={0}
                                        >
                                            {difficultyData.map((entry, index) => (
                                                <Cell key={index} fill={entry.color} />
                                            ))}
                                        </Pie>
                                        <Tooltip content={<CustomTooltip />} />
                                    </PieChart>
                                </ResponsiveContainer>
                                <div className="space-y-3">
                                    {difficultyData.map((d) => (
                                        <div key={d.name} className="flex items-center gap-3">
                                            <div
                                                className="w-3 h-3 rounded-full flex-shrink-0"
                                                style={{ background: d.color }}
                                            />
                                            <div>
                                                <p className="text-white/60 text-xs">{d.name}</p>
                                                <p className="text-white font-bold">{d.value}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </SpotlightCard>

                    {/* Bar Chart */}
                    <SpotlightCard className="rounded-2xl" spotlightColor="rgba(255, 123, 0, 0.1)">
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="glass-card p-6 rounded-2xl h-full"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-2">
                                    <Flame size={18} className="text-orange-400" />
                                    <h3 className="text-white font-bold">Weekly Progress</h3>
                                </div>
                                <span className="topic-tag">This Week</span>
                            </div>
                            <ResponsiveContainer width="100%" height={160}>
                                <BarChart data={weeklyData} barSize={20}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                    <XAxis dataKey="day" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 12 }} axisLine={false} tickLine={false} />
                                    <YAxis hide />
                                    <Tooltip
                                        contentStyle={{
                                            background: "rgba(0,0,0,0.8)",
                                            border: "1px solid rgba(255,255,255,0.1)",
                                            borderRadius: 8,
                                            color: "#fff",
                                        }}
                                    />
                                    <Bar dataKey="solved" fill="url(#barGrad)" radius={[4, 4, 0, 0]} />
                                    <defs>
                                        <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#ff7b00" />
                                            <stop offset="100%" stopColor="#ff9a3c" stopOpacity={0.4} />
                                        </linearGradient>
                                    </defs>
                                </BarChart>
                            </ResponsiveContainer>
                        </motion.div>
                    </SpotlightCard>
                </div>

                {/* Platform Cards */}
                <motion.div
                    initial="hidden"
                    animate={isInView ? "show" : "hidden"}
                    variants={{
                        hidden: { opacity: 0 },
                        show: {
                            opacity: 1,
                            transition: { staggerChildren: 0.1, delayChildren: 0.5 }
                        }
                    }}
                    className="grid grid-cols-2 lg:grid-cols-4 gap-4"
                >
                    {platformCards.map((p, i) => (
                        <motion.div
                            key={p.name}
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                show: { opacity: 1, y: 0 }
                            }}
                        >
                            <SpotlightCard spotlightColor={`${p.color}20`} className="rounded-2xl h-full">
                                <div className="glass-card-hover p-5 rounded-2xl h-full relative overflow-hidden preserve-3d">
                                    {/* Floating Badge (Parallax) */}
                                    <div
                                        className="absolute -right-4 -bottom-4 opacity-[0.04] text-white rotate-12 pointer-events-none"
                                        style={{ transform: "translateZ(40px)" }}
                                    >
                                        <Globe size={80} />
                                    </div>

                                    <div className="relative z-10">
                                        <div
                                            className="text-xs font-bold px-2 py-0.5 rounded-full inline-block mb-3"
                                            style={{ color: p.color, background: `${p.color}20` }}
                                        >
                                            {p.name}
                                        </div>
                                        <p className="text-2xl font-black text-white">
                                            <RollingNumber value={p.rating ?? p.solved} />
                                        </p>
                                        <p className="text-white/40 text-xs mb-2">{p.label}</p>
                                        {p.streak && (
                                            <div className="flex items-center gap-1 text-orange-400 text-xs">
                                                <Flame size={12} />
                                                <RollingNumber value={p.streak} />d streak
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </SpotlightCard>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
