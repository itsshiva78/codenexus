import { mutation, query, action } from "./_generated/server";
import { v } from "convex/values";
import { api } from "./_generated/api";

const SUPPORTED_PLATFORMS = ["leetcode", "gfg", "codeforces", "codechef"] as const;

// Save or update a platform username
export const savePlatformUsername = mutation({
    args: {
        platform: v.union(
            v.literal("leetcode"),
            v.literal("gfg"),
            v.literal("codeforces"),
            v.literal("codechef")
        ),
        username: v.string(),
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
            .query("platformProfiles")
            .withIndex("by_userId_platform", (q) =>
                q.eq("userId", user._id).eq("platform", args.platform)
            )
            .unique();

        if (existing) {
            await ctx.db.patch(existing._id, { username: args.username });
            return existing._id;
        }

        return await ctx.db.insert("platformProfiles", {
            userId: user._id,
            platform: args.platform,
            username: args.username,
            stats: { totalSolved: 0 },
            lastSynced: Date.now(),
        });
    },
});

// Get all platform profiles for the current user
export const getPlatformProfiles = query({
    args: {},
    handler: async (ctx) => {
        const identity = await ctx.auth.getUserIdentity();
        if (!identity) return [];

        const user = await ctx.db
            .query("users")
            .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
            .unique();
        if (!user) return [];

        return await ctx.db
            .query("platformProfiles")
            .withIndex("by_userId", (q) => q.eq("userId", user._id))
            .collect();
    },
});

// Sync real platform data via Next.js API routes (Phase 5 — Axios)
export const syncPlatformData = action({
    args: {
        platform: v.union(
            v.literal("leetcode"),
            v.literal("gfg"),
            v.literal("codeforces"),
            v.literal("codechef")
        ),
        username: v.string(),
    },
    handler: async (ctx, args) => {
        const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
        const apiMap: Record<string, string> = {
            leetcode: `${baseUrl}/api/leetcode`,
            gfg: `${baseUrl}/api/gfg`,
            codeforces: `${baseUrl}/api/codeforces`,
            codechef: `${baseUrl}/api/codechef`,
        };

        const url = `${apiMap[args.platform]}?username=${encodeURIComponent(args.username)}`;

        let stats: {
            totalSolved: number;
            easySolved?: number;
            mediumSolved?: number;
            hardSolved?: number;
            rating?: number;
            streak?: number;
        } = { totalSolved: 0 };

        try {
            const res = await fetch(url, { cache: "no-store" });
            if (res.ok) {
                const data = await res.json();
                stats = data.stats ?? stats;
            }
        } catch (err) {
            console.error(`[syncPlatformData] Failed to fetch ${args.platform}:`, err);
        }

        await ctx.runMutation(api.platforms.updatePlatformStats, {
            platform: args.platform,
            stats,
        });
    },
});


// Internal: update stats after sync
export const updatePlatformStats = mutation({
    args: {
        platform: v.union(
            v.literal("leetcode"),
            v.literal("gfg"),
            v.literal("codeforces"),
            v.literal("codechef")
        ),
        stats: v.object({
            totalSolved: v.number(),
            easySolved: v.optional(v.number()),
            mediumSolved: v.optional(v.number()),
            hardSolved: v.optional(v.number()),
            rating: v.optional(v.number()),
            streak: v.optional(v.number()),
        }),
    },
    handler: async (ctx, args) => {
        const identity = await ctx.auth.getUserIdentity();
        if (!identity) throw new Error("Not authenticated");

        const user = await ctx.db
            .query("users")
            .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
            .unique();
        if (!user) throw new Error("User not found");

        const profile = await ctx.db
            .query("platformProfiles")
            .withIndex("by_userId_platform", (q) =>
                q.eq("userId", user._id).eq("platform", args.platform)
            )
            .unique();

        if (profile) {
            await ctx.db.patch(profile._id, {
                stats: args.stats,
                lastSynced: Date.now(),
            });
        }
    },
});

// Remove a platform profile
export const removePlatformProfile = mutation({
    args: {
        platform: v.union(
            v.literal("leetcode"),
            v.literal("gfg"),
            v.literal("codeforces"),
            v.literal("codechef")
        ),
    },
    handler: async (ctx, args) => {
        const identity = await ctx.auth.getUserIdentity();
        if (!identity) throw new Error("Not authenticated");

        const user = await ctx.db
            .query("users")
            .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
            .unique();
        if (!user) throw new Error("User not found");

        const profile = await ctx.db
            .query("platformProfiles")
            .withIndex("by_userId_platform", (q) =>
                q.eq("userId", user._id).eq("platform", args.platform)
            )
            .unique();

        if (profile) await ctx.db.delete(profile._id);
    },
});
