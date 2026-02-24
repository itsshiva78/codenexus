"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
    RadarChart, PolarGrid, PolarAngleAxis, Radar,
    ResponsiveContainer, Tooltip,
} from "recharts";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { RollingNumber } from "@/components/ui/RollingNumber";
import { Brain } from "lucide-react";

const topicData = [
    { topic: "Arrays", score: 85, solved: 45, daysAgo: 1, status: "strong" },
    { topic: "Strings", score: 65, solved: 32, daysAgo: 3, status: "moderate" },
    { topic: "DP", score: 18, solved: 8, daysAgo: 20, status: "weak" },
    { topic: "Graphs", score: 22, solved: 12, daysAgo: 15, status: "weak" },
    { topic: "Trees", score: 55, solved: 28, daysAgo: 5, status: "moderate" },
    { topic: "Binary Search", score: 48, solved: 20, daysAgo: 7, status: "moderate" },
    { topic: "Linked Lists", score: 38, solved: 15, daysAgo: 10, status: "moderate" },
    { topic: "Backtracking", score: 5, solved: 5, daysAgo: 35, status: "neglected" },
];

const radarData = [
    { topic: "Arrays", score: 85 },
    { topic: "Strings", score: 65 },
    { topic: "DP", score: 18 },
    { topic: "Graphs", score: 22 },
    { topic: "Trees", score: 55 },
    { topic: "Binary Search", score: 48 },
    { topic: "Backtracking", score: 5 },
    { topic: "Hashing", score: 70 },
];

const statusConfig = {
    strong: { label: "Strong", color: "#22c55e", border: "#22c55e33", glow: "" },
    moderate: { label: "Moderate", color: "#eab308", border: "#eab30833", glow: "" },
    weak: { label: "Weak", color: "#ef4444", border: "#ef444433", glow: "0 0 12px rgba(239,68,68,0.2)" },
    neglected: { label: "Neglected", color: "#6b7280", border: "#6b728033", glow: "" },
};

export default function TopicMastery() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    return (
        <section id="topics" className="section-padding bg-black" ref={ref}>
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-14"
                >
                    <p className="text-orange-400 text-sm font-semibold uppercase tracking-widest mb-3">
                        Topic Intelligence
                    </p>
                    <h2
                        className="text-4xl lg:text-5xl font-black mb-4"
                        style={{ fontFamily: "var(--font-orbitron)" }}
                    >
                        <span className="text-white">Know Your </span>
                        <span className="text-gradient">Weak Spots</span>
                    </h2>
                    <p className="text-white/50 max-w-xl mx-auto">
                        Our algorithm scores every topic by how many you&apos;ve solved and
                        how recently — so you never practice blind.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-8 items-start">
                    {/* Radar Chart */}
                    <SpotlightCard className="rounded-2xl" spotlightColor="rgba(255, 123, 0, 0.1)">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="glass-card p-6 rounded-2xl h-full"
                        >
                            <h3 className="text-white font-bold mb-4">Skill Radar</h3>
                            <div className="relative h-[300px]">
                                {/* Parallax Decoration */}
                                <div
                                    className="absolute -right-8 -bottom-8 opacity-[0.05] text-white rotate-12 pointer-events-none"
                                    style={{ transform: "translateZ(40px)" }}
                                >
                                    <Brain size={120} />
                                </div>
                                <ResponsiveContainer width="100%" height="100%">
                                    <RadarChart data={radarData}>
                                        <PolarGrid stroke="rgba(255,255,255,0.08)" />
                                        <PolarAngleAxis
                                            dataKey="topic"
                                            tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 11 }}
                                        />
                                        <Radar
                                            dataKey="score"
                                            stroke="#ff7b00"
                                            fill="#ff7b00"
                                            fillOpacity={0.15}
                                            strokeWidth={2}
                                        />
                                        <Tooltip
                                            contentStyle={{
                                                background: "rgba(0,0,0,0.8)",
                                                border: "1px solid rgba(255,255,255,0.1)",
                                                borderRadius: 8,
                                                color: "#fff",
                                            }}
                                        />
                                    </RadarChart>
                                </ResponsiveContainer>
                            </div>
                        </motion.div>
                    </SpotlightCard>

                    {/* Topic List */}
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
                        className="space-y-3"
                    >
                        {topicData.map((topic, i) => {
                            const cfg = statusConfig[topic.status as keyof typeof statusConfig];
                            return (
                                <motion.div
                                    key={topic.topic}
                                    variants={{
                                        hidden: { opacity: 0, x: 20 },
                                        show: { opacity: 1, x: 0 }
                                    }}
                                >
                                    <SpotlightCard
                                        spotlightColor={`${cfg.color}15`}
                                        className="rounded-xl"
                                    >
                                        <div
                                            className="glass-card p-4 rounded-xl h-full relative overflow-hidden preserve-3d"
                                            style={{
                                                borderColor: cfg.border,
                                                boxShadow: cfg.glow,
                                            }}
                                        >
                                            <div className="relative z-10">
                                                <div className="flex items-center justify-between mb-2">
                                                    <div className="flex items-center gap-3">
                                                        <span className="topic-tag">{topic.topic}</span>
                                                        {(topic.status === "weak" || topic.status === "neglected") && (
                                                            <span className="text-xs" style={{ color: cfg.color }}>
                                                                {topic.status === "weak" ? "⚠ Needs practice" : `⏰ ${topic.daysAgo}d ago`}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <span
                                                        className="text-xs font-semibold px-2 py-0.5 rounded-full"
                                                        style={{ color: cfg.color, background: `${cfg.color}18` }}
                                                    >
                                                        {cfg.label}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <div className="progress-bar flex-1">
                                                        <motion.div
                                                            className="progress-bar-fill"
                                                            initial={{ width: 0 }}
                                                            animate={isInView ? { width: `${topic.score}%` } : {}}
                                                            transition={{ duration: 1, delay: 0.5 + i * 0.07 }}
                                                            style={{ background: cfg.color }}
                                                        />
                                                    </div>
                                                    <span className="text-white/50 text-xs w-8 text-right underline decoration-white/20">
                                                        <RollingNumber value={topic.score} />
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </SpotlightCard>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
