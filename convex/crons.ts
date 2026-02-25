import { cronJobs } from "convex/server";
import { internal } from "./_generated/api";
import { internalMutation } from "./_generated/server";

// Generate daily plans for all users at midnight UTC
export const generateAllDailyPlans = internalMutation({
    args: {},
    handler: async (ctx) => {
        const users = await ctx.db.query("users").collect();
        for (const user of users) {
            const today = new Date().toISOString().split("T")[0];
            const existing = await ctx.db
                .query("dailyPlans")
                .withIndex("by_userId_date", (q) =>
                    q.eq("userId", user._id).eq("date", today)
                )
                .unique();
            if (!existing) {
                const allScores = await ctx.db
                    .query("topicScores")
                    .withIndex("by_userId", (q) => q.eq("userId", user._id))
                    .collect();

                if (allScores.length === 0) continue;

                const weakTopics = allScores
                    .filter((s) => s.strengthScore < 30)
                    .sort((a, b) => a.strengthScore - b.strengthScore)
                    .slice(0, 2);

                const fourteenDaysAgo = Date.now() - 14 * 24 * 60 * 60 * 1000;
                const neglected = allScores
                    .filter((s) => s.lastPracticed < fourteenDaysAgo)
                    .sort((a, b) => a.lastPracticed - b.lastPracticed)[0];

                const tasks = [];
                for (const wt of weakTopics) {
                    tasks.push({
                        topic: wt.topic,
                        problem: `Practice ${wt.topic} Problem`,
                        platform: "LeetCode",
                        difficulty: "medium" as const,
                        type: "weak" as const,
                        completed: false,
                    });
                }
                if (neglected) {
                    tasks.push({
                        topic: neglected.topic,
                        problem: `Revise ${neglected.topic}`,
                        platform: "LeetCode",
                        difficulty: "easy" as const,
                        type: "revision" as const,
                        completed: false,
                    });
                }

                if (tasks.length > 0) {
                    await ctx.db.insert("dailyPlans", {
                        userId: user._id,
                        date: today,
                        tasks,
                        status: "pending",
                    });
                }
            }
        }
    },
});

const crons = cronJobs();

// Run daily at midnight UTC
crons.daily(
    "generate-daily-plans",
    { hourUTC: 0, minuteUTC: 0 },
    internal.crons.generateAllDailyPlans
);

export default crons;
