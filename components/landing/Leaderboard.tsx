"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Trophy, Medal, Flame, Code2 } from "lucide-react";

const leaderboardData = [
    { rank: 1, name: "Ravi Kumar", handle: "@ravi_cp", solved: 1247, streak: 89, rating: 2100, country: "🇮🇳" },
    { rank: 2, name: "Ananya Singh", handle: "@ananya_code", solved: 1143, streak: 67, rating: 1987, country: "🇮🇳" },
    { rank: 3, name: "Alex Johnson", handle: "@alex_j", solved: 1089, streak: 55, rating: 1923, country: "🇺🇸" },
    { rank: 4, name: "Priya Patel", handle: "@priya_dev", solved: 987, streak: 48, rating: 1876, country: "🇮🇳" },
    { rank: 5, name: "Shiva Dev", handle: "@shiva_codes", solved: 843, streak: 32, rating: 1642, country: "🇮🇳", isYou: true },
    { rank: 6, name: "Kenji Tanaka", handle: "@kenji_t", solved: 791, streak: 21, rating: 1589, country: "🇯🇵" },
    { rank: 7, name: "Elena Petrova", handle: "@elena_cp", solved: 734, streak: 19, rating: 1512, country: "🇷🇺" },
];

const rankColors = ["#FFD700", "#C0C0C0", "#CD7F32"];
const rankIcons = [
    <Trophy key={1} size={18} className="text-yellow-400" />,
    <Medal key={2} size={18} className="text-slate-400" />,
    <Medal key={3} size={18} className="text-amber-700" />,
];

const filterOptions = ["Overall", "LeetCode", "Codeforces", "CodeChef", "GFG"];

export default function Leaderboard() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });
    const [activeFilter, setActiveFilter] = useState("Overall");

    return (
        <section id="leaderboard" className="section-padding bg-black" ref={ref}>
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    className="text-center mb-12"
                >
                    <p className="text-orange-400 text-sm font-semibold uppercase tracking-widest mb-3">
                        Global Rankings
                    </p>
                    <h2
                        className="text-4xl lg:text-5xl font-black mb-4"
                        style={{ fontFamily: "var(--font-orbitron)" }}
                    >
                        <span className="text-white">Top </span>
                        <span className="text-gradient">Coders</span>
                    </h2>
                    <p className="text-white/50 max-w-md mx-auto">
                        Where do you rank globally? See how you stack up against the best.
                    </p>
                </motion.div>

                {/* Filter tabs */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.2 }}
                    className="flex flex-wrap gap-2 justify-center mb-8"
                >
                    {filterOptions.map((f) => (
                        <button
                            key={f}
                            onClick={() => setActiveFilter(f)}
                            className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
                            style={{
                                background: activeFilter === f ? "#ff7b00" : "rgba(255,255,255,0.05)",
                                color: activeFilter === f ? "#000" : "rgba(255,255,255,0.5)",
                                border: activeFilter === f ? "none" : "1px solid rgba(255,255,255,0.08)",
                            }}
                        >
                            {f}
                        </button>
                    ))}
                </motion.div>

                {/* Table */}
                <div className="space-y-2">
                    {/* Header */}
                    <div className="grid grid-cols-12 text-xs text-white/30 px-4 pb-2">
                        <span className="col-span-1">#</span>
                        <span className="col-span-5">Name</span>
                        <span className="col-span-2 text-right">Solved</span>
                        <span className="col-span-2 text-right">Streak</span>
                        <span className="col-span-2 text-right">Rating</span>
                    </div>

                    {leaderboardData.map((user, i) => (
                        <motion.div
                            key={user.rank}
                            initial={{ opacity: 0, x: -20 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ delay: 0.3 + i * 0.07 }}
                            className="grid grid-cols-12 items-center px-4 py-3 rounded-xl transition-all duration-200"
                            style={{
                                background: user.isYou
                                    ? "rgba(255,123,0,0.08)"
                                    : "rgba(255,255,255,0.03)",
                                border: user.isYou
                                    ? "1px solid rgba(255,123,0,0.25)"
                                    : "1px solid rgba(255,255,255,0.05)",
                            }}
                        >
                            {/* Rank */}
                            <div className="col-span-1 flex items-center">
                                {user.rank <= 3 ? (
                                    rankIcons[user.rank - 1]
                                ) : (
                                    <span
                                        className="font-bold text-sm"
                                        style={{ color: user.isYou ? "#ff7b00" : "rgba(255,255,255,0.4)" }}
                                    >
                                        {user.rank}
                                    </span>
                                )}
                            </div>

                            {/* Name */}
                            <div className="col-span-5 flex items-center gap-3">
                                <div
                                    className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-black"
                                    style={{
                                        background: user.rank <= 3
                                            ? `${rankColors[user.rank - 1]}20`
                                            : user.isYou
                                                ? "rgba(255,123,0,0.2)"
                                                : "rgba(255,255,255,0.08)",
                                        border: `1px solid ${user.rank <= 3 ? rankColors[user.rank - 1] + "40" : user.isYou ? "rgba(255,123,0,0.4)" : "rgba(255,255,255,0.1)"}`,
                                        color: user.rank <= 3 ? rankColors[user.rank - 1] : user.isYou ? "#ff7b00" : "rgba(255,255,255,0.5)",
                                    }}
                                >
                                    {user.name[0]}
                                </div>
                                <div className="min-w-0">
                                    <div className="flex items-center gap-1.5">
                                        <span className="text-sm font-semibold text-white truncate">{user.name}</span>
                                        <span>{user.country}</span>
                                        {user.isYou && (
                                            <span className="text-xs bg-orange-500/20 text-orange-400 px-1.5 py-0.5 rounded-full">You</span>
                                        )}
                                    </div>
                                    <span className="text-xs text-white/40">{user.handle}</span>
                                </div>
                            </div>

                            {/* Solved */}
                            <div className="col-span-2 text-right">
                                <div className="flex items-center justify-end gap-1">
                                    <Code2 size={12} className="text-orange-400/60" />
                                    <span className="text-sm font-bold text-white">{user.solved}</span>
                                </div>
                            </div>

                            {/* Streak */}
                            <div className="col-span-2 text-right">
                                <div className="flex items-center justify-end gap-1">
                                    <Flame size={12} className="text-orange-400" />
                                    <span className="text-sm font-semibold" style={{ color: user.streak > 50 ? "#ef4444" : user.streak > 20 ? "#ff7b00" : "rgba(255,255,255,0.5)" }}>
                                        {user.streak}d
                                    </span>
                                </div>
                            </div>

                            {/* Rating */}
                            <div className="col-span-2 text-right">
                                <span className="text-sm font-bold" style={{ color: user.rank <= 3 ? rankColors[user.rank - 1] : "rgba(255,255,255,0.7)" }}>
                                    {user.rating}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.8 }}
                    className="text-center mt-10"
                >
                    <p className="text-white/40 mb-4">
                        You&apos;re ranked <span className="text-orange-400 font-bold">#5 globally</span>. Keep grinding to reach the top!
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
