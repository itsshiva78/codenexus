import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Problem bank per topic (used for plan generation)
const PROBLEM_BANK: Record<string, Array<{ name: string; platform: string; difficulty: "easy" | "medium" | "hard"; url: string }>> = {
    "Arrays": [
        { name: "Two Sum", platform: "LeetCode", difficulty: "easy", url: "https://leetcode.com/problems/two-sum/" },
        { name: "Maximum Subarray", platform: "LeetCode", difficulty: "medium", url: "https://leetcode.com/problems/maximum-subarray/" },
        { name: "Product of Array Except Self", platform: "LeetCode", difficulty: "medium", url: "https://leetcode.com/problems/product-of-array-except-self/" },
    ],
    "Dynamic Programming": [
        { name: "Climbing Stairs", platform: "LeetCode", difficulty: "easy", url: "https://leetcode.com/problems/climbing-stairs/" },
        { name: "Coin Change", platform: "LeetCode", difficulty: "medium", url: "https://leetcode.com/problems/coin-change/" },
        { name: "Longest Increasing Subsequence", platform: "LeetCode", difficulty: "medium", url: "https://leetcode.com/problems/longest-increasing-subsequence/" },
    ],
    "Graphs": [
        { name: "Number of Islands", platform: "LeetCode", difficulty: "medium", url: "https://leetcode.com/problems/number-of-islands/" },
        { name: "Clone Graph", platform: "LeetCode", difficulty: "medium", url: "https://leetcode.com/problems/clone-graph/" },
    ],
    "Trees": [
        { name: "Maximum Depth of Binary Tree", platform: "LeetCode", difficulty: "easy", url: "https://leetcode.com/problems/maximum-depth-of-binary-tree/" },
        { name: "Binary Tree Level Order Traversal", platform: "LeetCode", difficulty: "medium", url: "https://leetcode.com/problems/binary-tree-level-order-traversal/" },
    ],
    "Binary Search": [
        { name: "Binary Search", platform: "LeetCode", difficulty: "easy", url: "https://leetcode.com/problems/binary-search/" },
        { name: "Search in Rotated Sorted Array", platform: "LeetCode", difficulty: "medium", url: "https://leetcode.com/problems/search-in-rotated-sorted-array/" },
    ],
    "Backtracking": [
        { name: "Subsets", platform: "LeetCode", difficulty: "medium", url: "https://leetcode.com/problems/subsets/" },
        { name: "Permutations", platform: "LeetCode", difficulty: "medium", url: "https://leetcode.com/problems/permutations/" },
    ],
};

function getDefaultProblem(topic: string, type: "weak" | "revision") {
    const problems = PROBLEM_BANK[topic];
    if (problems && problems.length > 0) {
        const idx = Math.floor(Math.random() * problems.length);
        return problems[idx];
    }
    return {
        name: `Practice ${topic} Problem`,
        platform: "LeetCode",
        difficulty: type === "weak" ? "medium" as const : "easy" as const,
        url: `https://leetcode.com/tag/${topic.toLowerCase().replace(/ /g, "-")}/`,
    };
}

// Generate today's practice plan
export const generateDailyPlan = mutation({
    args: { force: v.optional(v.boolean()) },
    handler: async (ctx, args) => {
        const identity = await ctx.auth.getUserIdentity();
        if (!identity) throw new Error("Not authenticated");

        const user = await ctx.db
            .query("users")
            .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
            .unique();
        if (!user) throw new Error("User not found");

        const today = new Date().toISOString().split("T")[0];

        // Check if plan already exists
        const existing = await ctx.db
            .query("dailyPlans")
            .withIndex("by_userId_date", (q) =>
                q.eq("userId", user._id).eq("date", today)
            )
            .unique();

        if (existing) {
            if (args.force) {
                // Delete existing plan to allow re-generation
                await ctx.db.delete(existing._id);
            } else {
                return existing._id;
            }
        }

        // Get topic scores for weak + neglected
        const allScores = await ctx.db
            .query("topicScores")
            .withIndex("by_userId", (q) => q.eq("userId", user._id))
            .collect();

        const now = Date.now();
        const fourteenDaysAgo = now - 14 * 24 * 60 * 60 * 1000;

        const weakTopics = allScores
            .filter((s) => s.strengthScore < 30)
            .sort((a, b) => a.strengthScore - b.strengthScore)
            .slice(0, 2);

        const neglectedTopics = allScores
            .filter((s) => s.lastPracticed < fourteenDaysAgo)
            .sort((a, b) => a.lastPracticed - b.lastPracticed)
            .slice(0, 1);

        // Fallbacks if not enough data
        const fallbackTopics = ["Arrays", "Dynamic Programming", "Graphs"];
        const tasks = [];

        for (let i = 0; i < 2; i++) {
            const topic = weakTopics[i]?.topic ?? fallbackTopics[i];
            const problem = getDefaultProblem(topic, "weak");
            tasks.push({
                topic,
                problem: problem.name,
                platform: problem.platform,
                difficulty: problem.difficulty,
                type: "weak" as const,
                completed: false,
                url: problem.url,
            });
        }

        const revisionTopic = neglectedTopics[0]?.topic ?? "Binary Search";
        const revisionProblem = getDefaultProblem(revisionTopic, "revision");
        tasks.push({
            topic: revisionTopic,
            problem: revisionProblem.name,
            platform: revisionProblem.platform,
            difficulty: revisionProblem.difficulty,
            type: "revision" as const,
            completed: false,
            url: revisionProblem.url,
        });

        return await ctx.db.insert("dailyPlans", {
            userId: user._id,
            date: today,
            tasks,
            status: "pending",
        });
    },
});

// Get today's plan
export const getTodaysPlan = query({
    args: {},
    handler: async (ctx) => {
        const identity = await ctx.auth.getUserIdentity();
        if (!identity) return null;

        const user = await ctx.db
            .query("users")
            .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
            .unique();
        if (!user) return null;

        const today = new Date().toISOString().split("T")[0];
        return await ctx.db
            .query("dailyPlans")
            .withIndex("by_userId_date", (q) =>
                q.eq("userId", user._id).eq("date", today)
            )
            .unique();
    },
});

// Mark a task as complete
export const markTaskComplete = mutation({
    args: {
        planId: v.id("dailyPlans"),
        taskIndex: v.number(),
    },
    handler: async (ctx, args) => {
        const plan = await ctx.db.get(args.planId);
        if (!plan) throw new Error("Plan not found");

        const tasks = [...plan.tasks];
        tasks[args.taskIndex] = { ...tasks[args.taskIndex], completed: true };

        const allCompleted = tasks.every((t) => t.completed);
        const anyCompleted = tasks.some((t) => t.completed);

        await ctx.db.patch(args.planId, {
            tasks,
            status: allCompleted
                ? "completed"
                : anyCompleted
                    ? "in-progress"
                    : "pending",
        });
    },
});

// Get last 7 days plans
export const getWeeklyPlans = query({
    args: {},
    handler: async (ctx) => {
        const identity = await ctx.auth.getUserIdentity();
        if (!identity) return [];

        const user = await ctx.db
            .query("users")
            .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
            .unique();
        if (!user) return [];

        const plans = await ctx.db
            .query("dailyPlans")
            .withIndex("by_userId", (q) => q.eq("userId", user._id))
            .collect();

        // Get last 7 dates
        const dates = Array.from({ length: 7 }, (_, i) => {
            const d = new Date();
            d.setDate(d.getDate() - i);
            return d.toISOString().split("T")[0];
        });

        return dates.map((date) => {
            const plan = plans.find((p) => p.date === date);
            return {
                date,
                plan: plan ?? null,
                completed: plan?.status === "completed",
                partial: plan?.status === "in-progress",
            };
        });
    },
});
