"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from "recharts";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Brain, Flame, TrendingDown } from "lucide-react";

const statusConfig = {
    strong: { label: "Strong", color: "#22c55e" },
    moderate: { label: "Moderate", color: "#eab308" },
    weak: { label: "Weak", color: "#ef4444" },
    neglected: { label: "Neglected", color: "#6b7280" },
};

export default function TopicsPage() {
    const topics = useQuery(api.topicEngine.getTopicScores);
    const seedTopics = useMutation(api.topicEngine.seedDemoTopicData);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const radarData = (topics ?? [])
        .slice(0, 8)
        .map((t) => ({ topic: t.topic.split(" ")[0], score: Math.min(t.strengthScore, 100) }));

    const weakTopics = (topics ?? []).filter((t) => t.strengthScore < 30);
    const neglectedTopics = (topics ?? []).filter(
        (t) => Date.now() - t.lastPracticed > 14 * 24 * 60 * 60 * 1000
    );

    return (
        <div className="max-w-5xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-black text-white" style={{ fontFamily: "var(--font-orbitron)" }}>
                        Topic Mastery
                    </h1>
                    <p className="text-white/50 text-sm mt-1">
                        Your strength score across all coding topics
                    </p>
                </div>
                {topics?.length === 0 && (
                    <button
                        onClick={() => seedTopics()}
                        className="btn-primary text-sm"
                    >
                        Load Demo Data
                    </button>
                )}
            </div>

            {/* Alerts */}
            {weakTopics.length > 0 && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-xl flex items-center gap-3"
                    style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)" }}
                >
                    <TrendingDown size={18} className="text-red-400 flex-shrink-0" />
                    <p className="text-red-400 text-sm">
                        <span className="font-bold">{weakTopics.length} weak topics</span> detected — {weakTopics.slice(0, 3).map(t => t.topic).join(", ")}
                    </p>
                </motion.div>
            )}

            <div className="grid lg:grid-cols-5 gap-6">
                {/* Radar */}
                <SpotlightCard className="lg:col-span-2 rounded-2xl" spotlightColor="rgba(168, 85, 247, 0.15)">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="glass-card p-5 rounded-2xl h-full"
                    >
                        <h2 className="text-white font-bold mb-3 flex items-center gap-2">
                            <Brain size={16} className="text-purple-400" /> Skill Radar
                        </h2>
                        <ResponsiveContainer width="100%" height={250}>
                            <RadarChart data={radarData}>
                                <PolarGrid stroke="rgba(255,255,255,0.06)" />
                                <PolarAngleAxis dataKey="topic" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }} />
                                <Radar dataKey="score" stroke="#ff7b00" fill="#ff7b00" fillOpacity={0.15} strokeWidth={2} />
                            </RadarChart>
                        </ResponsiveContainer>

                        {/* Summary stats */}
                        <div className="grid grid-cols-2 gap-2 mt-3">
                            <div className="text-center p-2 rounded-lg" style={{ background: "rgba(255,255,255,0.04)" }}>
                                <p className="text-red-400 font-bold text-xl">{weakTopics.length}</p>
                                <p className="text-white/40 text-xs">Weak</p>
                            </div>
                            <div className="text-center p-2 rounded-lg" style={{ background: "rgba(255,255,255,0.04)" }}>
                                <p className="text-green-400 font-bold text-xl">
                                    {(topics ?? []).filter(t => t.strengthScore >= 80).length}
                                </p>
                                <p className="text-white/40 text-xs">Mastered</p>
                            </div>
                        </div>
                    </motion.div>
                </SpotlightCard>

                {/* Topic List */}
                <div className="lg:col-span-3 space-y-2">
                    <h2 className="text-white font-bold mb-3">All Topics (Weakest First)</h2>
                    {topics && topics.length > 0 ? (
                        topics.map((topic, i) => {
                            const label = topic.strengthScore >= 80 ? "strong"
                                : topic.strengthScore >= 40 ? "moderate"
                                    : (mounted && Date.now() - topic.lastPracticed > 14 * 24 * 60 * 60 * 1000) ? "neglected"
                                        : "weak";
                            const cfg = statusConfig[label];
                            const daysAgo = mounted ? Math.floor((Date.now() - topic.lastPracticed) / (1000 * 60 * 60 * 24)) : 0;
                            return (
                                <SpotlightCard
                                    key={topic._id}
                                    spotlightColor={`${cfg.color}15`}
                                    className="rounded-xl"
                                >
                                    <motion.div
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.04 }}
                                        className="glass-card p-4 rounded-xl h-full"
                                    >
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="flex items-center gap-3">
                                                <span className="topic-tag">{topic.topic}</span>
                                                {mounted && daysAgo > 0 && (
                                                    <span className="text-xs text-white/30 flex items-center gap-1">
                                                        <Flame size={10} /> {daysAgo}d ago
                                                    </span>
                                                )}
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-white/60 text-xs">{topic.solvedCount} solved</span>
                                                <span
                                                    className="text-xs px-2 py-0.5 rounded-full font-semibold"
                                                    style={{ color: cfg.color, background: `${cfg.color}15` }}
                                                >
                                                    {cfg.label}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="progress-bar">
                                            <motion.div
                                                className="progress-bar-fill"
                                                initial={{ width: 0 }}
                                                animate={{ width: `${Math.min(topic.strengthScore, 100)}%` }}
                                                transition={{ duration: 0.8, delay: i * 0.04 }}
                                                style={{ background: cfg.color }}
                                            />
                                        </div>
                                    </motion.div>
                                </SpotlightCard>
                            );
                        })
                    ) : (
                        <div className="text-center py-12 text-white/30">
                            <Brain size={40} className="mx-auto mb-3 opacity-20" />
                            <p>No topic data yet. Connect platforms to track topics.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
