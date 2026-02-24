import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const TOPIC_LIST = [
    "Arrays",
    "Strings",
    "Linked Lists",
    "Trees",
    "Graphs",
    "Dynamic Programming",
    "Greedy",
    "Binary Search",
    "Stack & Queue",
    "Hashing",
    "Math",
    "Backtracking",
    "Sorting",
    "Two Pointers",
    "Sliding Window",
    "Bit Manipulation",
] as const;

// Calculate strength score based on solved count + recency
function calculateStrength(solvedCount: number, lastPracticed: number): number {
    const daysSince = (Date.now() - lastPracticed) / (1000 * 60 * 60 * 24);

    let recencyMultiplier: number;
    if (daysSince < 3) recencyMultiplier = 1.0;
    else if (daysSince < 7) recencyMultiplier = 0.8;
    else if (daysSince < 14) recencyMultiplier = 0.5;
    else if (daysSince < 30) recencyMultiplier = 0.3;
    else recencyMultiplier = 0.1;

    return Math.round(solvedCount * 10 * recencyMultiplier);
}

// Get label for a strength score
function getStrengthLabel(score: number): "strong" | "moderate" | "weak" | "neglected" {
    if (score >= 80) return "strong";
    if (score >= 40) return "moderate";
    if (score >= 10) return "weak";
    return "neglected";
}

// Get all topic scores with labels for the current user
export const getTopicScores = query({
    args: {},
    handler: async (ctx) => {
        const identity = await ctx.auth.getUserIdentity();
        if (!identity) return [];

        const user = await ctx.db
            .query("users")
            .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
            .unique();
        if (!user) return [];

        const scores = await ctx.db
            .query("topicScores")
            .withIndex("by_userId", (q) => q.eq("userId", user._id))
            .collect();

        return scores
            .map((s) => ({
                ...s,
                strengthScore: calculateStrength(s.solvedCount, s.lastPracticed),
                label: getStrengthLabel(calculateStrength(s.solvedCount, s.lastPracticed)),
            }))
            .sort((a, b) => a.strengthScore - b.strengthScore); // weakest first
    },
});

// Get only weak topics (score < 30)
export const getWeakTopics = query({
    args: {},
    handler: async (ctx) => {
        const identity = await ctx.auth.getUserIdentity();
        if (!identity) return [];

        const user = await ctx.db
            .query("users")
            .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
            .unique();
        if (!user) return [];

        const scores = await ctx.db
            .query("topicScores")
            .withIndex("by_userId", (q) => q.eq("userId", user._id))
            .collect();

        return scores
            .map((s) => ({
                ...s,
                strengthScore: calculateStrength(s.solvedCount, s.lastPracticed),
            }))
            .filter((s) => s.strengthScore < 30)
            .sort((a, b) => a.strengthScore - b.strengthScore);
    },
});

// Get neglected topics (not practiced in > 14 days)
export const getNeglectedTopics = query({
    args: {},
    handler: async (ctx) => {
        const identity = await ctx.auth.getUserIdentity();
        if (!identity) return [];

        const user = await ctx.db
            .query("users")
            .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
            .unique();
        if (!user) return [];

        const fourteenDaysAgo = Date.now() - 14 * 24 * 60 * 60 * 1000;

        const scores = await ctx.db
            .query("topicScores")
            .withIndex("by_userId", (q) => q.eq("userId", user._id))
            .collect();

        return scores
            .filter((s) => s.lastPracticed < fourteenDaysAgo)
            .sort((a, b) => a.lastPracticed - b.lastPracticed); // oldest first
    },
});

// Update topic score after solving a problem
export const updateTopicScore = mutation({
    args: {
        topic: v.string(),
        increment: v.optional(v.number()),
    },
    handler: async (ctx, args) => {
        const identity = await ctx.auth.getUserIdentity();
        if (!identity) throw new Error("Not authenticated");

        const user = await ctx.db
            .query("users")
            .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
            .unique();
        if (!user) throw new Error("User not found");

        const existing = await ctx.db
            .query("topicScores")
            .withIndex("by_userId_topic", (q) =>
                q.eq("userId", user._id).eq("topic", args.topic)
            )
            .unique();

        const increment = args.increment ?? 1;
        const now = Date.now();

        if (existing) {
            const newCount = existing.solvedCount + increment;
            await ctx.db.patch(existing._id, {
                solvedCount: newCount,
                lastPracticed: now,
                strengthScore: calculateStrength(newCount, now),
            });
        } else {
            await ctx.db.insert("topicScores", {
                userId: user._id,
                topic: args.topic,
                solvedCount: increment,
                lastPracticed: now,
                strengthScore: calculateStrength(increment, now),
            });
        }
    },
});

// Seed demo topic data for a new user
export const seedDemoTopicData = mutation({
    args: {},
    handler: async (ctx) => {
        const identity = await ctx.auth.getUserIdentity();
        if (!identity) throw new Error("Not authenticated");

        const user = await ctx.db
            .query("users")
            .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
            .unique();
        if (!user) throw new Error("User not found");

        const existing = await ctx.db
            .query("topicScores")
            .withIndex("by_userId", (q) => q.eq("userId", user._id))
            .collect();

        if (existing.length > 0) return; // already seeded

        const now = Date.now();
        const day = 24 * 60 * 60 * 1000;

        const demoData: Array<{ topic: string; solvedCount: number; daysAgo: number }> = [
            { topic: "Arrays", solvedCount: 45, daysAgo: 1 },
            { topic: "Strings", solvedCount: 32, daysAgo: 3 },
            { topic: "Dynamic Programming", solvedCount: 8, daysAgo: 20 },
            { topic: "Graphs", solvedCount: 12, daysAgo: 15 },
            { topic: "Trees", solvedCount: 28, daysAgo: 5 },
            { topic: "Binary Search", solvedCount: 20, daysAgo: 7 },
            { topic: "Linked Lists", solvedCount: 15, daysAgo: 10 },
            { topic: "Backtracking", solvedCount: 5, daysAgo: 35 },
            { topic: "Hashing", solvedCount: 25, daysAgo: 2 },
            { topic: "Greedy", solvedCount: 18, daysAgo: 8 },
            { topic: "Sorting", solvedCount: 30, daysAgo: 4 },
            { topic: "Two Pointers", solvedCount: 22, daysAgo: 6 },
            { topic: "Sliding Window", solvedCount: 14, daysAgo: 12 },
            { topic: "Bit Manipulation", solvedCount: 6, daysAgo: 40 },
            { topic: "Stack & Queue", solvedCount: 19, daysAgo: 9 },
            { topic: "Math", solvedCount: 10, daysAgo: 18 },
        ];

        for (const item of demoData) {
            const lastPracticed = now - item.daysAgo * day;
            await ctx.db.insert("topicScores", {
                userId: user._id,
                topic: item.topic,
                solvedCount: item.solvedCount,
                lastPracticed,
                strengthScore: calculateStrength(item.solvedCount, lastPracticed),
            });
        }
    },
});
