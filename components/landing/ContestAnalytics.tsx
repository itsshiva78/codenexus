"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
    ResponsiveContainer,
} from "recharts";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

const ratingHistory = [
    { contest: "Rd 870", rating: 1480 },
    { contest: "Rd 871", rating: 1512 },
    { contest: "Rd 872", rating: 1498 },
    { contest: "Rd 873", rating: 1556 },
    { contest: "Rd 874", rating: 1530 },
    { contest: "Rd 875", rating: 1589 },
    { contest: "Rd 876", rating: 1612 },
    { contest: "Rd 877", rating: 1642 },
];

const recentContests = [
    { name: "CF Round 877 (Div. 2)", rank: 847, change: +56, platform: "Codeforces", date: "Feb 20" },
    { name: "CodeChef Starters 121", rank: 312, change: +87, platform: "CodeChef", date: "Feb 18" },
    { name: "LeetCode Weekly 386", rank: 2341, change: -12, platform: "LeetCode", date: "Feb 17" },
    { name: "CF Round 875 (Div. 2)", rank: 1204, change: +30, platform: "Codeforces", date: "Feb 13" },
];

const platformColors: Record<string, string> = {
    Codeforces: "#318CE7",
    CodeChef: "#b45309",
    LeetCode: "#FFA116",
};

export default function ContestAnalytics() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    return (
        <section id="contests" className="section-padding bg-black" ref={ref}>
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    className="text-center mb-14"
                >
                    <p className="text-orange-400 text-sm font-semibold uppercase tracking-widest mb-3">
                        Competitions
                    </p>
                    <h2
                        className="text-4xl lg:text-5xl font-black mb-4"
                        style={{ fontFamily: "var(--font-orbitron)" }}
                    >
                        <span className="text-white">Contest </span>
                        <span className="text-gradient">Analytics</span>
                    </h2>
                    <p className="text-white/50 max-w-xl mx-auto">
                        Watch your rating curve climb across every competitive platform.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-6">
                    {/* Rating Line Chart */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.2 }}
                        className="glass-card p-6 rounded-2xl"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-white font-bold">Codeforces Rating</h3>
                            <div className="flex items-center gap-2 text-green-400 text-sm font-medium">
                                <TrendingUp size={16} />
                                <span>+162 this month</span>
                            </div>
                        </div>
                        <ResponsiveContainer width="100%" height={200}>
                            <LineChart data={ratingHistory}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                <XAxis
                                    dataKey="contest"
                                    tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }}
                                    axisLine={false}
                                    tickLine={false}
                                />
                                <YAxis
                                    domain={[1440, 1680]}
                                    tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }}
                                    axisLine={false}
                                    tickLine={false}
                                />
                                <Tooltip
                                    contentStyle={{
                                        background: "rgba(0,0,0,0.8)",
                                        border: "1px solid rgba(255,255,255,0.1)",
                                        borderRadius: 8,
                                        color: "#fff",
                                    }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="rating"
                                    stroke="#ff7b00"
                                    strokeWidth={2.5}
                                    dot={{ fill: "#ff7b00", strokeWidth: 0, r: 4 }}
                                    activeDot={{ r: 6 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>

                        {/* Current rating badge */}
                        <div className="mt-4 flex items-center justify-between p-3 rounded-xl" style={{ background: "rgba(255,123,0,0.08)", border: "1px solid rgba(255,123,0,0.2)" }}>
                            <span className="text-white/60 text-sm">Current Rating</span>
                            <span className="text-orange-400 font-black text-xl">1642</span>
                        </div>
                    </motion.div>

                    {/* Recent contests */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.2 }}
                        className="space-y-3"
                    >
                        <h3 className="text-white font-bold mb-4">Recent Contests</h3>
                        {recentContests.map((c, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 15 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: 0.3 + i * 0.08 }}
                                className="glass-card-hover p-4 rounded-xl"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div className="min-w-0">
                                        <p className="text-white font-medium text-sm truncate">{c.name}</p>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span
                                                className="text-xs px-2 py-0.5 rounded-full font-medium"
                                                style={{
                                                    color: platformColors[c.platform],
                                                    background: `${platformColors[c.platform]}20`,
                                                }}
                                            >
                                                {c.platform}
                                            </span>
                                            <span className="text-white/40 text-xs">{c.date}</span>
                                        </div>
                                    </div>
                                    <div className="text-right flex-shrink-0">
                                        <p className="text-white font-bold">#{c.rank}</p>
                                        <div
                                            className="flex items-center gap-1 text-xs font-semibold justify-end"
                                            style={{ color: c.change > 0 ? "#22c55e" : c.change < 0 ? "#ef4444" : "#6b7280" }}
                                        >
                                            {c.change > 0 ? <TrendingUp size={12} /> : c.change < 0 ? <TrendingDown size={12} /> : <Minus size={12} />}
                                            {c.change > 0 ? `+${c.change}` : c.change}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
