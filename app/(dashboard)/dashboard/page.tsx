"use client";

import { motion } from "framer-motion";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useEffect, useRef, useState } from "react";
import {
    Code2, Flame, Brain, Trophy, TrendingUp,
    Globe, ArrowRight, Plus,
} from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { RollingNumber } from "@/components/ui/RollingNumber";
import { StatCardSkeleton } from "@/components/ui/Skeleton";
import Link from "next/link";
import {
    RadarChart, PolarGrid, PolarAngleAxis, Radar,
    ResponsiveContainer,
} from "recharts";

function StatCard({
    label, value, icon: Icon, color, delay = 0,
}: {
    label: string; value: string | number; icon: React.ElementType;
    color: string; delay?: number;
}) {
    const isNum = typeof value === "number";
    const numericValue = isNum ? value : parseInt(String(value).replace(/[^0-9]/g, "")) || 0;

    return (
        <SpotlightCard className="rounded-2xl" spotlightColor={`${color}15`}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay }}
                className="glass-card-hover p-5 rounded-2xl h-full relative overflow-hidden preserve-3d"
            >
                {/* Floating Background Icon (Deep Parallax) */}
                <div
                    className="absolute -right-4 -bottom-4 opacity-[0.05] text-white rotate-12 pointer-events-none translate-z-10"
                >
                    <Icon size={100} />
                </div>

                <div className="relative z-10 translate-z-30 preserve-3d">
                    <div className="translate-z-50">
                        <Icon size={20} style={{ color }} className="mb-3" />
                        <p className="text-3xl font-black text-white">
                            {isNum || (typeof value === "string" && !isNaN(numericValue) && numericValue > 0) ? (
                                <>
                                    <RollingNumber value={numericValue} />
                                    {typeof value === "string" && value.includes("d") ? "d" : ""}
                                </>
                            ) : value}
                        </p>
                        <p className="text-white/50 text-sm mt-1">{label}</p>
                    </div>
                </div>
            </motion.div>
        </SpotlightCard>
    );
}

export default function DashboardPage() {
    const user = useQuery(api.users.getUser);
    const profiles = useQuery(api.platforms.getPlatformProfiles);
    const topics = useQuery(api.topicEngine.getTopicScores);
    const todaysPlan = useQuery(api.plannerEngine.getTodaysPlan);

    const generatePlan = useMutation(api.plannerEngine.generateDailyPlan);
    const seedTopics = useMutation(api.topicEngine.seedDemoTopicData);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const checkStarted = useRef(false);

    // Ensure demo data and daily plan exist
    useEffect(() => {
        if (topics === undefined || todaysPlan === undefined || checkStarted.current) return;

        if (topics.length === 0 || todaysPlan === null) {
            checkStarted.current = true;
            console.log("[Dashboard] Initializing data...");

            const tasks = [];
            if (topics.length === 0) tasks.push(seedTopics({}).catch(e => console.error("Seed error:", e)));
            if (todaysPlan === null) tasks.push(generatePlan({}).catch(e => console.error("Plan error:", e)));

            Promise.all(tasks).finally(() => {
                // Keep it true to prevent re-runs in this mount cycle
                // unless data becomes empty again for some reason
            });
        }
    }, [topics, todaysPlan, seedTopics, generatePlan]);

    // Compute totals
    const totalSolved = profiles?.reduce((sum, p) => sum + p.stats.totalSolved, 0) ?? 0;
    const maxStreak = profiles?.reduce((max, p) => Math.max(max, p.stats.streak ?? 0), 0) ?? 0;
    const connectedCount = profiles?.length ?? 0;
    const weakCount = topics?.filter((t) => t.strengthScore < 30).length ?? 0;

    const statCards = [
        { label: "Problems Solved", value: totalSolved || "—", icon: Code2, color: "#ff7b00" },
        { label: "Day Streak", value: maxStreak ? `${maxStreak}d` : "—", icon: Flame, color: "#ef4444" },
        { label: "Platforms", value: connectedCount || "0", icon: Globe, color: "#318CE7" },
        { label: "Weak Topics", value: weakCount || "0", icon: Brain, color: "#a855f7" },
    ];

    // Radar data from topic scores
    const radarData = (topics ?? [])
        .slice(0, 8)
        .map((t) => ({ topic: t.topic.replace(" & ", " "), score: Math.min(t.strengthScore, 100) }));

    const todayTasksDone = todaysPlan?.tasks.filter((t) => t.completed).length ?? 0;
    const todayTasksTotal = todaysPlan?.tasks.length ?? 0;

    return (
        <div className="max-w-6xl mx-auto space-y-6">
            {/* Welcome */}
            <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between"
            >
                <div>
                    {user === undefined ? (
                        <div className="h-8 w-48 bg-white/5 animate-pulse rounded-lg" />
                    ) : (
                        <h1
                            className="text-2xl font-black text-white"
                            style={{ fontFamily: "var(--font-orbitron)" }}
                        >
                            Welcome back{user?.name ? `, ${user.name.split(" ")[0]}` : ""} 👋
                        </h1>
                    )}
                    <p className="text-white/50 text-sm mt-0.5 min-h-[20px]">
                        {mounted && new Date().toLocaleDateString("en-US", {
                            weekday: "long",
                            month: "long",
                            day: "numeric"
                        })}
                    </p>
                </div>
                <Link href="/dashboard/platforms">
                    <motion.button
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        className="btn-primary flex items-center gap-2 text-sm"
                    >
                        <Plus size={14} />
                        Connect Platform
                    </motion.button>
                </Link>
            </motion.div>

            {/* Stat Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {profiles === undefined
                    ? [0, 1, 2, 3].map(i => <StatCardSkeleton key={i} />)
                    : statCards.map((s, i) => (
                        <StatCard key={s.label} {...s} delay={i * 0.08} />
                    ))
                }
            </div>

            {/* Middle Row */}
            <div className="grid lg:grid-cols-3 gap-6">
                {/* Radar Chart */}
                <SpotlightCard className="lg:col-span-2 rounded-2xl">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="glass-card p-5 rounded-2xl h-full preserve-3d"
                    >
                        <div className="flex items-center justify-between mb-2 translate-z-30">
                            <h2 className="text-white font-bold flex items-center gap-2">
                                <Brain size={16} className="text-purple-400" /> Skill Radar
                            </h2>
                            <Link href="/dashboard/topics" className="text-orange-400 text-xs hover:text-orange-300 flex items-center gap-1">
                                View all <ArrowRight size={12} />
                            </Link>
                        </div>
                        <div className="min-h-[220px] translate-z-50 preserve-3d">
                            {radarData.length > 0 ? (
                                <ResponsiveContainer width="100%" height={220}>
                                    <RadarChart data={radarData}>
                                        <PolarGrid stroke="rgba(255,255,255,0.06)" />
                                        <PolarAngleAxis dataKey="topic" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }} />
                                        <Radar dataKey="score" stroke="#ff7b00" fill="#ff7b00" fillOpacity={0.15} strokeWidth={2} />
                                    </RadarChart>
                                </ResponsiveContainer>
                            ) : topics === undefined ? (
                                <div className="h-[220px] flex items-center justify-center">
                                    <div className="w-32 h-32 rounded-full border-4 border-white/5 border-t-orange-500/20 animate-spin" />
                                </div>
                            ) : (
                                <div className="h-[220px] flex items-center justify-center text-white/30 text-sm">
                                    Connect platforms to see your skill radar
                                </div>
                            )}
                        </div>
                    </motion.div>
                </SpotlightCard>

                {/* Today's Plan */}
                <SpotlightCard className="rounded-2xl shadow-orange-500/5">
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="glass-card p-5 rounded-2xl flex flex-col h-full preserve-3d"
                    >
                        <div className="flex items-center justify-between mb-4 translate-z-20">
                            <h2 className="text-white font-bold flex items-center gap-2">
                                <Trophy size={16} className="text-orange-400" /> Today&apos;s Plan
                            </h2>
                            <Link href="/dashboard/planner" className="text-orange-400 text-xs hover:text-orange-300 flex items-center gap-1">
                                Full plan <ArrowRight size={12} />
                            </Link>
                        </div>

                        {todaysPlan ? (
                            <div className="flex-1 preserve-3d">
                                {/* Progress */}
                                <div className="flex items-center gap-2 mb-4 text-sm translate-z-10">
                                    <div className="progress-bar flex-1">
                                        <div
                                            className="progress-bar-fill"
                                            style={{ width: `${todayTasksTotal > 0 ? (todayTasksDone / todayTasksTotal) * 100 : 0}%` }}
                                        />
                                    </div>
                                    <span className="text-white/50 text-xs whitespace-nowrap">{todayTasksDone}/{todayTasksTotal}</span>
                                </div>

                                <div className="space-y-3 flex-1 translate-z-30 preserve-3d">
                                    {todaysPlan.tasks.map((task, i) => (
                                        <div
                                            key={i}
                                            className="flex items-start gap-2 p-3 rounded-xl transition-transform hover:translate-x-1"
                                            style={{ background: "rgba(255,255,255,0.03)", opacity: task.completed ? 0.5 : 1 }}
                                        >
                                            <div
                                                className="w-2 h-2 mt-1.5 rounded-full flex-shrink-0"
                                                style={{ background: task.type === "weak" ? "#ef4444" : "#ff7b00" }}
                                            />
                                            <div className="min-w-0">
                                                <p className={`text-white text-sm font-medium truncate ${task.completed ? "line-through" : ""}`}>
                                                    {task.problem}
                                                </p>
                                                <p className="text-white/40 text-xs">{task.topic}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div className="flex-1 flex flex-col items-center justify-center text-center gap-3 translate-z-50">
                                <TrendingUp size={32} className="text-orange-400/40" />
                                <p className="text-white/40 text-sm">No plan yet</p>
                                <motion.button
                                    onClick={() => generatePlan({ force: true })}
                                    whileHover={{ scale: 1.06 }}
                                    whileTap={{ scale: 0.94 }}
                                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                                    className="btn-primary text-xs py-2 px-4 inline-flex items-center gap-1.5 cursor-pointer"
                                >
                                    Generate Plan
                                </motion.button>
                            </div>
                        )}
                    </motion.div>
                </SpotlightCard>
            </div>

            {/* Platform Profiles or CTA */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="glass-card p-5 rounded-2xl"
            >
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-white font-bold flex items-center gap-2">
                        <Globe size={16} className="text-blue-400" /> Connected Platforms
                    </h2>
                    <Link href="/dashboard/platforms" className="text-orange-400 text-xs hover:text-orange-300 flex items-center gap-1">
                        Manage <ArrowRight size={12} />
                    </Link>
                </div>

                {profiles && profiles.length > 0 ? (
                    <motion.div
                        initial="hidden"
                        animate="show"
                        variants={{
                            hidden: { opacity: 0 },
                            show: {
                                opacity: 1,
                                transition: { staggerChildren: 0.1 }
                            }
                        }}
                        className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3"
                    >
                        {profiles.map((p) => {
                            const colors: Record<string, string> = {
                                leetcode: "#FFA116", gfg: "#2F8D46",
                                codeforces: "#318CE7", codechef: "#b45309",
                            };
                            const col = colors[p.platform] ?? "#ff7b00";
                            return (
                                <motion.div
                                    key={p._id}
                                    variants={{
                                        hidden: { opacity: 0, y: 20 },
                                        show: { opacity: 1, y: 0 }
                                    }}
                                >
                                    <SpotlightCard spotlightColor={`${col}20`} className="rounded-xl">
                                        <div
                                            className="p-4 rounded-xl h-full relative overflow-hidden preserve-3d"
                                            style={{ background: `${col}10`, border: `1px solid ${col}25` }}
                                        >
                                            {/* Floating Parallax Decor */}
                                            <div
                                                className="absolute -right-2 -bottom-2 opacity-[0.08] text-white rotate-12 pointer-events-none"
                                                style={{ transform: "translateZ(30px)" }}
                                            >
                                                <Globe size={60} />
                                            </div>

                                            <p className="font-bold capitalize text-sm relative z-10" style={{ color: col }}>{p.platform}</p>
                                            <p className="text-white/50 text-xs mt-0.5 relative z-10">@{p.username}</p>
                                            <p className="text-white font-black text-xl mt-2 relative z-10">
                                                <RollingNumber value={p.stats.totalSolved} />
                                            </p>
                                            <p className="text-white/40 text-xs relative z-10">solved</p>
                                        </div>
                                    </SpotlightCard>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                ) : (
                    <div className="text-center py-8">
                        <Globe size={36} className="text-white/10 mx-auto mb-3" />
                        <p className="text-white/40 text-sm mb-4">
                            No platforms connected yet. Add your coding profiles to see unified stats.
                        </p>
                        <Link href="/dashboard/platforms">
                            <button className="btn-primary text-sm flex items-center gap-2 mx-auto">
                                <Plus size={14} /> Connect First Platform
                            </button>
                        </Link>
                    </div>
                )}
            </motion.div>
        </div>
    );
}
