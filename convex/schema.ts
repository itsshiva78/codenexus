import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
    // Users table — synced from Clerk via webhook
    users: defineTable({
        clerkId: v.string(),
        name: v.string(),
        email: v.string(),
        imageUrl: v.optional(v.string()),
        createdAt: v.number(),
    }).index("by_clerkId", ["clerkId"]),

    // Platform profiles — one per platform per user
    platformProfiles: defineTable({
        userId: v.id("users"),
        platform: v.union(
            v.literal("leetcode"),
            v.literal("gfg"),
            v.literal("codeforces"),
            v.literal("codechef")
        ),
        username: v.string(),
        stats: v.object({
            totalSolved: v.number(),
            easySolved: v.optional(v.number()),
            mediumSolved: v.optional(v.number()),
            hardSolved: v.optional(v.number()),
            rating: v.optional(v.number()),
            ranking: v.optional(v.number()),
            rank: v.optional(v.string()),
            streak: v.optional(v.number()),
        }),
        lastSynced: v.number(),
        syncStatus: v.optional(v.union(v.literal("ok"), v.literal("failed"))),
    })
        .index("by_userId", ["userId"])
        .index("by_userId_platform", ["userId", "platform"]),

    // Topic scores — strength tracking per topic per user
    topicScores: defineTable({
        userId: v.id("users"),
        topic: v.string(),
        solvedCount: v.number(),
        lastPracticed: v.number(),
        strengthScore: v.number(),
    })
        .index("by_userId", ["userId"])
        .index("by_userId_topic", ["userId", "topic"]),

    // Daily practice plans
    dailyPlans: defineTable({
        userId: v.id("users"),
        date: v.string(), // "YYYY-MM-DD"
        tasks: v.array(
            v.object({
                topic: v.string(),
                problem: v.string(),
                platform: v.string(),
                difficulty: v.union(
                    v.literal("easy"),
                    v.literal("medium"),
                    v.literal("hard")
                ),
                type: v.union(v.literal("weak"), v.literal("revision")),
                completed: v.boolean(),
                url: v.optional(v.string()),
            })
        ),
        status: v.union(
            v.literal("pending"),
            v.literal("in-progress"),
            v.literal("completed")
        ),
    })
        .index("by_userId", ["userId"])
        .index("by_userId_date", ["userId", "date"]),

    // Contest history
    contestHistory: defineTable({
        userId: v.id("users"),
        platform: v.string(),
        contestName: v.string(),
        rank: v.number(),
        ratingChange: v.number(),
        newRating: v.optional(v.number()),
        date: v.number(),
    }).index("by_userId", ["userId"]),
});
