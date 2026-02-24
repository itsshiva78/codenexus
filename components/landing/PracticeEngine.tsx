"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { CheckCircle, Circle, ExternalLink, RefreshCw, Target } from "lucide-react";

const planTasks = [
    {
        type: "weak",
        topic: "Dynamic Programming",
        problem: "Coin Change",
        platform: "LeetCode",
        difficulty: "medium",
        url: "https://leetcode.com/problems/coin-change/",
        completed: false,
    },
    {
        type: "weak",
        topic: "Graphs",
        problem: "Number of Islands",
        platform: "LeetCode",
        difficulty: "medium",
        url: "https://leetcode.com/problems/number-of-islands/",
        completed: false,
    },
    {
        type: "revision",
        topic: "Backtracking",
        problem: "Subsets",
        platform: "LeetCode",
        difficulty: "medium",
        url: "https://leetcode.com/problems/subsets/",
        completed: false,
    },
];

const weekDays = [
    { day: "M", status: "completed" },
    { day: "T", status: "completed" },
    { day: "W", status: "partial" },
    { day: "T", status: "completed" },
    { day: "F", status: "pending" },
    { day: "S", status: "pending" },
    { day: "S", status: "today" },
];

const difficultyColor: Record<string, string> = {
    easy: "#22c55e",
    medium: "#eab308",
    hard: "#ef4444",
};

export default function PracticeEngine() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });
    const [completed, setCompleted] = useState<boolean[]>([false, false, false]);

    const toggle = (i: number) =>
        setCompleted((prev) => prev.map((v, idx) => (idx === i ? !v : v)));

    const doneCount = completed.filter(Boolean).length;

    return (
        <section id="planner" className="section-padding bg-black" ref={ref}>
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    className="text-center mb-14"
                >
                    <p className="text-orange-400 text-sm font-semibold uppercase tracking-widest mb-3">
                        Smart Planner
                    </p>
                    <h2
                        className="text-4xl lg:text-5xl font-black mb-4"
                        style={{ fontFamily: "var(--font-orbitron)" }}
                    >
                        <span className="text-white">Your </span>
                        <span className="text-gradient">Daily Plan</span>
                    </h2>
                    <p className="text-white/50 max-w-xl mx-auto">
                        2 problems from your weakest topics + 1 revision pick. Generated
                        fresh every morning, just for you.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Today's Tasks */}
                    <div className="lg:col-span-2 space-y-4">
                        {/* Progress */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            className="glass-card p-4 rounded-2xl flex items-center gap-4"
                        >
                            <div className="flex-1 progress-bar">
                                <motion.div
                                    className="progress-bar-fill"
                                    initial={{ width: 0 }}
                                    animate={isInView ? { width: `${(doneCount / 3) * 100}%` } : {}}
                                    transition={{ duration: 0.5 }}
                                />
                            </div>
                            <span className="text-white font-bold text-sm whitespace-nowrap">
                                {doneCount} / 3 done
                            </span>
                        </motion.div>

                        {planTasks.map((task, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                animate={isInView ? { opacity: 1, x: 0 } : {}}
                                transition={{ delay: 0.2 + i * 0.1 }}
                                className={`glass-card p-5 rounded-2xl transition-all duration-300 ${completed[i] ? "opacity-50" : ""}`}
                            >
                                <div className="flex items-start gap-4">
                                    <button
                                        onClick={() => toggle(i)}
                                        className="mt-0.5 flex-shrink-0 transition-transform hover:scale-110"
                                    >
                                        <AnimatePresence mode="wait">
                                            {completed[i] ? (
                                                <motion.div
                                                    key="checked"
                                                    initial={{ scale: 0 }}
                                                    animate={{ scale: 1 }}
                                                    exit={{ scale: 0 }}
                                                >
                                                    <CheckCircle size={22} className="text-green-500" />
                                                </motion.div>
                                            ) : (
                                                <motion.div key="unchecked" initial={{ scale: 0 }} animate={{ scale: 1 }}>
                                                    <Circle size={22} className="text-white/30" />
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </button>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex flex-wrap items-center gap-2 mb-1">
                                            <span className="topic-tag">{task.topic}</span>
                                            <span
                                                className="text-xs px-2 py-0.5 rounded-full font-semibold"
                                                style={{
                                                    color: difficultyColor[task.difficulty],
                                                    background: `${difficultyColor[task.difficulty]}18`,
                                                }}
                                            >
                                                {task.difficulty}
                                            </span>
                                            <span className="text-xs text-white/40">
                                                {task.type === "weak" ? "🎯 Weakness" : "🔄 Revision"}
                                            </span>
                                        </div>
                                        <p className={`text-white font-semibold ${completed[i] ? "line-through" : ""}`}>
                                            {task.problem}
                                        </p>
                                        <p className="text-white/40 text-xs mt-0.5">{task.platform}</p>
                                    </div>

                                    <a
                                        href={task.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-orange-400 hover:text-orange-300 transition-colors flex-shrink-0"
                                    >
                                        <ExternalLink size={16} />
                                    </a>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Right Panel */}
                    <div className="space-y-4">
                        {/* Weekly Overview */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ delay: 0.3 }}
                            className="glass-card p-5 rounded-2xl"
                        >
                            <h3 className="text-white font-bold mb-4">This Week</h3>
                            <div className="flex gap-2 justify-between">
                                {weekDays.map((d, i) => (
                                    <div key={i} className="flex flex-col items-center gap-2">
                                        <div
                                            className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold"
                                            style={{
                                                background:
                                                    d.status === "completed" ? "rgba(34,197,94,0.2)" :
                                                        d.status === "partial" ? "rgba(255,123,0,0.2)" :
                                                            d.status === "today" ? "rgba(255,123,0,0.4)" :
                                                                "rgba(255,255,255,0.05)",
                                                border:
                                                    d.status === "completed" ? "1px solid rgba(34,197,94,0.4)" :
                                                        d.status === "partial" || d.status === "today" ? "1px solid rgba(255,123,0,0.4)" :
                                                            "1px solid rgba(255,255,255,0.08)",
                                                color:
                                                    d.status === "completed" ? "#22c55e" :
                                                        d.status === "today" ? "#ff7b00" :
                                                            d.status === "partial" ? "#ff7b00" :
                                                                "rgba(255,255,255,0.2)",
                                            }}
                                        >
                                            {d.status === "completed" ? "✓" : d.day}
                                        </div>
                                        <span className="text-white/30 text-xs">{d.day}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Focus Recommendations */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ delay: 0.4 }}
                            className="glass-card p-5 rounded-2xl"
                        >
                            <div className="flex items-center gap-2 mb-4">
                                <Target size={16} className="text-orange-400" />
                                <h3 className="text-white font-bold">Smart Focus</h3>
                            </div>
                            <div className="space-y-2">
                                {["🎯 Focus: DP", "🔄 Revise: Backtracking", "💪 Strengthen: Graphs"].map(
                                    (rec, i) => (
                                        <div
                                            key={i}
                                            className="text-sm text-white/60 px-3 py-2 rounded-lg"
                                            style={{ background: "rgba(255,255,255,0.03)" }}
                                        >
                                            {rec}
                                        </div>
                                    )
                                )}
                            </div>
                        </motion.div>

                        {/* Regenerate */}
                        <motion.button
                            initial={{ opacity: 0 }}
                            animate={isInView ? { opacity: 1 } : {}}
                            transition={{ delay: 0.5 }}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.97 }}
                            className="btn-secondary w-full flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm"
                        >
                            <RefreshCw size={14} />
                            Generate New Plan
                        </motion.button>
                    </div>
                </div>
            </div>
        </section>
    );
}
