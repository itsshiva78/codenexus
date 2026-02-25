"use client";

import { motion } from "framer-motion";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Trophy, Flame, Code2, Medal } from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { RollingNumber } from "@/components/ui/RollingNumber";

const RANK_CONFIG = [
    { label: "1st", color: "#ffd700", glow: "rgba(255,215,0,0.2)", icon: "🥇" },
    { label: "2nd", color: "#c0c0c0", glow: "rgba(192,192,192,0.2)", icon: "🥈" },
    { label: "3rd", color: "#cd7f32", glow: "rgba(205,127,50,0.2)", icon: "🥉" },
];

// XP formula: totalSolved * 10 + streak * 50
function calcXP(totalSolved: number, streak: number) {
    return totalSolved * 10 + streak * 50;
}

function getRankLabel(xp: number) {
    if (xp >= 5000) return { label: "Legend", color: "#ff7b00" };
    if (xp >= 2000) return { label: "Expert", color: "#a855f7" };
    if (xp >= 1000) return { label: "Pro", color: "#3b82f6" };
    if (xp >= 500) return { label: "Coder", color: "#22c55e" };
    return { label: "Rookie", color: "#6b7280" };
}

export default function LeaderboardPage() {
    const profiles = useQuery(api.platforms.getPlatformProfiles);

    // Build a synthetic leaderboard from the current user's platform data
    // In a real multi-user app this would be a Convex leaderboard query
    const totalSolved = profiles?.reduce((s, p) => s + p.stats.totalSolved, 0) ?? 0;
    const streak = profiles?.reduce((s, p) => s + (p.stats.streak ?? 0), 0) ?? 0;
    const xp = calcXP(totalSolved, streak);
    const rankLabel = getRankLabel(xp);

    // Demo leaderboard rows (replace with real Convex query when multi-user ships)
    const rows = [
        { name: "You", avatar: "Y", totalSolved, streak, xp, isYou: true },
        { name: "AlgoKing", avatar: "A", totalSolved: 892, streak: 124, xp: calcXP(892, 124), isYou: false },
        { name: "ByteWizard", avatar: "B", totalSolved: 740, streak: 87, xp: calcXP(740, 87), isYou: false },
        { name: "NeetCode", avatar: "N", totalSolved: 680, streak: 65, xp: calcXP(680, 65), isYou: false },
        { name: "CodingNinja", avatar: "C", totalSolved: 520, streak: 42, xp: calcXP(520, 42), isYou: false },
        { name: "DSAMaster", avatar: "D", totalSolved: 410, streak: 31, xp: calcXP(410, 31), isYou: false },
        { name: "ProGrammer", avatar: "P", totalSolved: 320, streak: 18, xp: calcXP(320, 18), isYou: false },
    ].sort((a, b) => b.xp - a.xp);

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            {/* Header */}
            <div>
                <h1
                    className="text-2xl font-black text-white"
                    style={{ fontFamily: "var(--font-orbitron)" }}
                >
                    Leaderboard
                </h1>
                <p className="text-white/50 text-sm mt-1">
                    Ranked by XP · <span className="text-orange-400">solved × 10 + streak × 50</span>
                </p>
            </div>

            {/* Your rank card */}
            <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-5 rounded-2xl flex items-center gap-4"
                style={{ border: "1px solid rgba(255,123,0,0.25)" }}
            >
                <Trophy size={28} className="text-orange-400 flex-shrink-0" />
                <div className="flex-1">
                    <p className="text-white/50 text-xs mb-0.5">Your rank</p>
                    <p className="text-white font-black text-xl">
                        #{rows.findIndex((r) => r.isYou) + 1}
                        <span
                            className="ml-3 text-sm font-semibold px-2 py-0.5 rounded-full"
                            style={{ color: rankLabel.color, background: `${rankLabel.color}18` }}
                        >
                            {rankLabel.label}
                        </span>
                    </p>
                </div>
                <div className="text-right">
                    <p className="text-orange-400 font-black text-2xl">
                        <RollingNumber value={xp} />
                        <span className="text-sm text-white/40 font-normal ml-1">XP</span>
                    </p>
                </div>
            </motion.div>

            {/* Table */}
            <div className="space-y-2">
                {rows.map((row, i) => {
                    const rankCfg = RANK_CONFIG[i];
                    const rowRank = getRankLabel(row.xp);
                    return (
                        <SpotlightCard
                            key={row.name}
                            spotlightColor={rankCfg?.glow ?? "rgba(255,255,255,0.05)"}
                            className="rounded-2xl"
                        >
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.06 }}
                                className={`glass-card p-4 rounded-2xl flex items-center gap-4 transition-all ${row.isYou ? "ring-1 ring-orange-500/30" : ""
                                    }`}
                                style={
                                    rankCfg
                                        ? { border: `1px solid ${rankCfg.color}30` }
                                        : undefined
                                }
                            >
                                {/* Rank */}
                                <div className="w-10 text-center flex-shrink-0">
                                    {rankCfg ? (
                                        <span className="text-2xl">{rankCfg.icon}</span>
                                    ) : (
                                        <span className="text-white/40 font-bold text-lg">
                                            {i + 1}
                                        </span>
                                    )}
                                </div>

                                {/* Avatar */}
                                <div
                                    className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm flex-shrink-0"
                                    style={{
                                        background: row.isYou
                                            ? "rgba(255,123,0,0.2)"
                                            : "rgba(255,255,255,0.06)",
                                        color: row.isYou ? "#ff7b00" : "rgba(255,255,255,0.6)",
                                        border: row.isYou
                                            ? "1px solid rgba(255,123,0,0.4)"
                                            : "1px solid rgba(255,255,255,0.08)",
                                    }}
                                >
                                    {row.avatar}
                                </div>

                                {/* Name */}
                                <div className="flex-1 min-w-0">
                                    <p className="text-white font-semibold truncate">
                                        {row.name}
                                        {row.isYou && (
                                            <span className="ml-2 text-xs text-orange-400 font-normal">
                                                (you)
                                            </span>
                                        )}
                                    </p>
                                    <span
                                        className="text-xs px-1.5 py-0.5 rounded-full font-medium"
                                        style={{
                                            color: rowRank.color,
                                            background: `${rowRank.color}18`,
                                        }}
                                    >
                                        {rowRank.label}
                                    </span>
                                </div>

                                {/* Stats */}
                                <div className="flex items-center gap-4 text-right flex-shrink-0">
                                    <div className="hidden sm:block">
                                        <p className="text-white font-bold">
                                            <RollingNumber value={row.totalSolved} />
                                        </p>
                                        <p className="text-white/40 text-xs flex items-center gap-1 justify-end">
                                            <Code2 size={10} /> solved
                                        </p>
                                    </div>
                                    <div className="hidden sm:block">
                                        <p className="text-orange-400 font-bold">
                                            <RollingNumber value={row.streak} />d
                                        </p>
                                        <p className="text-white/40 text-xs flex items-center gap-1 justify-end">
                                            <Flame size={10} /> streak
                                        </p>
                                    </div>
                                    <div>
                                        <p
                                            className="font-black text-lg"
                                            style={{ color: rankCfg?.color ?? "rgba(255,255,255,0.7)" }}
                                        >
                                            <RollingNumber value={row.xp} />
                                        </p>
                                        <p className="text-white/40 text-xs text-right">XP</p>
                                    </div>
                                </div>
                            </motion.div>
                        </SpotlightCard>
                    );
                })}
            </div>

            {/* Note */}
            <p className="text-white/20 text-xs text-center">
                <Medal size={12} className="inline mb-0.5 mr-1" />
                Multi-user leaderboard coming soon · Currently showing demo data + your real stats
            </p>
        </div>
    );
}
