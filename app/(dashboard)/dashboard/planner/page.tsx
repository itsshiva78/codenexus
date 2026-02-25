"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { CheckCircle, Circle, ExternalLink, RefreshCw, Calendar, Target } from "lucide-react";
import { useEffect, useState } from "react";
import { Id } from "@/convex/_generated/dataModel";
import { toast } from "sonner";

const diffColors: Record<string, string> = {
    easy: "#22c55e", medium: "#eab308", hard: "#ef4444",
};

export default function PlannerPage() {
    const todaysPlan = useQuery(api.plannerEngine.getTodaysPlan);
    const weeklyPlans = useQuery(api.plannerEngine.getWeeklyPlans);
    const generatePlan = useMutation(api.plannerEngine.generateDailyPlan);
    const markComplete = useMutation(api.plannerEngine.markTaskComplete);

    const doneCount = todaysPlan?.tasks.filter((t) => t.completed).length ?? 0;
    const total = todaysPlan?.tasks.length ?? 0;
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const handleMarkComplete = async (taskIndex: number) => {
        if (!todaysPlan) return;
        const task = todaysPlan.tasks[taskIndex];
        if (task.completed) return;
        await markComplete({
            planId: todaysPlan._id as Id<"dailyPlans">,
            taskIndex,
        });
        const remaining = todaysPlan.tasks.filter((t, i) => !t.completed && i !== taskIndex).length;
        if (remaining === 0) {
            toast.success("🎉 All tasks done! Great work today!");
        } else {
            toast.success(`"${task.topic}" marked complete!`, { description: `${remaining} task${remaining > 1 ? "s" : ""} remaining.` });
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-black text-white" style={{ fontFamily: "var(--font-orbitron)" }}>
                        Daily Planner
                    </h1>
                    <p className="text-white/50 text-sm mt-1 flex items-center gap-1.5 min-h-[20px]">
                        {mounted && (
                            <>
                                <Calendar size={13} />
                                {new Date().toLocaleDateString("en-US", {
                                    weekday: "long",
                                    month: "long",
                                    day: "numeric"
                                })}
                            </>
                        )}
                    </p>
                </div>
                <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={async () => {
                        toast.loading("Generating your plan…", { id: "gen-plan" });
                        try {
                            await generatePlan({ force: !!todaysPlan });
                            toast.success("Plan ready!", { id: "gen-plan", description: "Your daily practice plan has been generated." });
                        } catch {
                            toast.error("Failed to generate plan.", { id: "gen-plan" });
                        }
                    }}
                    className="btn-secondary flex items-center gap-2 text-sm cursor-pointer"
                >
                    <RefreshCw size={14} />
                    {todaysPlan ? "Regenerate" : "Generate Plan"}
                </motion.button>
            </div>

            {todaysPlan ? (
                <>
                    {/* Progress bar */}
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-card p-4 rounded-2xl"
                    >
                        <div className="flex items-center justify-between mb-2 text-sm">
                            <span className="text-white/60">Today&apos;s Progress</span>
                            <span className="text-white font-bold">{doneCount}/{total} completed</span>
                        </div>
                        <div className="progress-bar">
                            <motion.div
                                className="progress-bar-fill"
                                animate={{ width: `${total > 0 ? (doneCount / total) * 100 : 0}%` }}
                                transition={{ duration: 0.5 }}
                            />
                        </div>
                        {doneCount === total && total > 0 && (
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-green-400 text-sm mt-2 font-semibold"
                            >
                                🎉 All done! Great work today!
                            </motion.p>
                        )}
                    </motion.div>

                    {/* Tasks */}
                    <div className="space-y-4">
                        {todaysPlan.tasks.map((task, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className={`glass-card p-5 rounded-2xl transition-opacity duration-300 ${task.completed ? "opacity-50" : ""}`}
                            >
                                <div className="flex items-start gap-4">
                                    <button
                                        onClick={() => handleMarkComplete(i)}
                                        className="mt-0.5 flex-shrink-0 hover:scale-110 transition-transform"
                                    >
                                        <AnimatePresence mode="wait">
                                            {task.completed ? (
                                                <motion.div key="done" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                                                    <CheckCircle size={24} className="text-green-500" />
                                                </motion.div>
                                            ) : (
                                                <motion.div key="todo" initial={{ scale: 0 }} animate={{ scale: 1 }}>
                                                    <Circle size={24} className="text-white/30" />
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
                                                    color: diffColors[task.difficulty],
                                                    background: `${diffColors[task.difficulty]}18`,
                                                }}
                                            >
                                                {task.difficulty}
                                            </span>
                                            <span className="text-xs text-white/30">
                                                {task.type === "weak" ? "🎯 Weakness Focus" : "🔄 Revision"}
                                            </span>
                                        </div>
                                        <p className={`text-white font-semibold text-lg ${task.completed ? "line-through" : ""}`}>
                                            {task.problem}
                                        </p>
                                        <p className="text-white/40 text-sm">{task.platform}</p>
                                    </div>

                                    {task.url && (
                                        <a
                                            href={task.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-orange-400 hover:text-orange-300 transition-colors flex-shrink-0 mt-1"
                                        >
                                            <ExternalLink size={18} />
                                        </a>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </>
            ) : (
                <div className="glass-card p-12 rounded-2xl text-center">
                    <Target size={48} className="text-orange-400/30 mx-auto mb-4" />
                    <h2 className="text-white font-bold text-xl mb-2">No plan for today</h2>
                    <p className="text-white/50 mb-6">Generate your personalized daily practice plan based on your weak topics.</p>
                    <button onClick={() => generatePlan({ force: true })} className="btn-primary">
                        Generate Today&apos;s Plan
                    </button>
                </div>
            )}

            {/* Weekly overview */}
            {weeklyPlans && weeklyPlans.length > 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-card p-5 rounded-2xl"
                >
                    <h2 className="text-white font-bold mb-4">Weekly Overview</h2>
                    <div className="flex gap-3">
                        {weeklyPlans.map((day, i) => {
                            const d = new Date(day.date);
                            const isToday = day.date === new Date().toISOString().split("T")[0];
                            return (
                                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                                    <div
                                        className="w-full aspect-square rounded-xl flex items-center justify-center text-sm font-bold"
                                        style={{
                                            background: day.completed ? "rgba(34,197,94,0.2)"
                                                : day.partial ? "rgba(255,123,0,0.2)"
                                                    : isToday ? "rgba(255,123,0,0.1)"
                                                        : "rgba(255,255,255,0.04)",
                                            border: isToday ? "1px solid rgba(255,123,0,0.4)"
                                                : day.completed ? "1px solid rgba(34,197,94,0.3)"
                                                    : "1px solid rgba(255,255,255,0.06)",
                                            color: day.completed ? "#22c55e"
                                                : day.partial ? "#ff7b00"
                                                    : isToday ? "#ff7b00"
                                                        : "rgba(255,255,255,0.2)",
                                        }}
                                    >
                                        {day.completed ? "✓" : d.getDate()}
                                    </div>
                                    <span className="text-white/30 text-xs text-center">
                                        {mounted ? d.toLocaleDateString("en-US", { weekday: "short" }) : "---"}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </motion.div>
            )}
        </div>
    );
}
