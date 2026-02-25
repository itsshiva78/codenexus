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

const USER_AGENT = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36";

type PlatformStats = {
    totalSolved: number;
    easySolved?: number;
    mediumSolved?: number;
    hardSolved?: number;
    rating?: number;
    ranking?: number;
    rank?: string;
    streak?: number;
};

async function fetchLeetCode(username: string): Promise<PlatformStats> {
    const query = `query userProblemsSolved($username: String!) {
        matchedUser(username: $username) {
            submitStatsGlobal { acSubmissionNum { difficulty count } }
            profile { ranking reputation }
            userCalendar { streak totalActiveDays }
        }
    }`;
    const res = await fetch("https://leetcode.com/graphql", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Referer": "https://leetcode.com",
            "User-Agent": USER_AGENT,
        },
        body: JSON.stringify({ query, variables: { username } }),
    });
    if (!res.ok) throw new Error(`LeetCode API error: ${res.status}`);
    const json = await res.json();
    const matched = json?.data?.matchedUser;
    if (!matched) throw new Error("LeetCode: user not found");

    const acStats: { difficulty: string; count: number }[] = matched.submitStatsGlobal?.acSubmissionNum ?? [];
    return {
        totalSolved: acStats.find(s => s.difficulty === "All")?.count ?? 0,
        easySolved: acStats.find(s => s.difficulty === "Easy")?.count ?? 0,
        mediumSolved: acStats.find(s => s.difficulty === "Medium")?.count ?? 0,
        hardSolved: acStats.find(s => s.difficulty === "Hard")?.count ?? 0,
        streak: matched.userCalendar?.streak ?? 0,
        ranking: matched.profile?.ranking ?? 0,
    };
}

async function fetchCodeforces(username: string): Promise<PlatformStats> {
    const [userRes, statusRes] = await Promise.all([
        fetch(`https://codeforces.com/api/user.info?handles=${username}`, { headers: { "User-Agent": USER_AGENT } }),
        fetch(`https://codeforces.com/api/user.status?handle=${username}&from=1&count=1000`, { headers: { "User-Agent": USER_AGENT } }),
    ]);
    if (!userRes.ok) throw new Error(`Codeforces user.info error: ${userRes.status}`);
    const userData = await userRes.json();
    if (userData.status !== "OK") throw new Error("Codeforces: user not found");
    const user = userData.result[0];

    const solvedSet = new Set<string>();
    let easySolved = 0, mediumSolved = 0, hardSolved = 0;

    if (statusRes.ok) {
        const statusData = await statusRes.json();
        for (const sub of (statusData.result ?? [])) {
            if (sub.verdict === "OK") {
                const key = `${sub.problem?.contestId ?? "0"}-${sub.problem?.index ?? "?"}`;
                if (!solvedSet.has(key)) {
                    solvedSet.add(key);
                    const rating = sub.problem?.rating ?? 0;
                    if (rating === 0 || rating < 1200) easySolved++;
                    else if (rating < 1900) mediumSolved++;
                    else hardSolved++;
                }
            }
        }
    }

    return {
        totalSolved: solvedSet.size,
        easySolved, mediumSolved, hardSolved,
        rating: user.rating ?? 0,
        rank: user.rank ?? "unrated",
    };
}

async function fetchGFG(username: string): Promise<PlatformStats> {
    // Try two different unofficial GFG API endpoints for reliability
    const endpoints = [
        `https://geeks-for-geeks-api.vercel.app/${username}`,
        `https://gfg-stats-api.vercel.app/api/user/${username}`,
    ];

    for (const url of endpoints) {
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 8000);
            const res = await fetch(url, {
                headers: { "User-Agent": USER_AGENT },
                signal: controller.signal,
            });
            clearTimeout(timeoutId);
            if (!res.ok) continue;

            const data = await res.json();
            if (data.error) continue;

            // Handle geeks-for-geeks-api.vercel.app format
            if (data.solvedStats) {
                const s = data.solvedStats ?? {};
                const info = data.info ?? {};
                const easySolved = (s.school?.count ?? 0) + (s.basic?.count ?? 0) + (s.easy?.count ?? 0);
                const mediumSolved = s.medium?.count ?? 0;
                const hardSolved = s.hard?.count ?? 0;
                return {
                    totalSolved: easySolved + mediumSolved + hardSolved,
                    easySolved, mediumSolved, hardSolved,
                    streak: info.currentStreak ?? 0,
                };
            }

            // Handle gfg-stats-api format (if different shape)
            if (data.totalSolved !== undefined || data.total !== undefined) {
                return {
                    totalSolved: data.totalSolved ?? data.total ?? 0,
                    streak: data.currentStreak ?? data.streak ?? 0,
                };
            }
        } catch {
            // Try next endpoint
            continue;
        }
    }

    // Both APIs failed — return zeroed stats so the profile stays connected
    console.warn(`[fetchGFG] All endpoints failed for ${username}, returning zeroed stats`);
    return { totalSolved: 0 };
}


async function fetchCodeChef(username: string): Promise<PlatformStats> {
    const res = await fetch(`https://codechef-api.vercel.app/handle/${username}`, {
        headers: { "User-Agent": USER_AGENT },
    });
    if (!res.ok) throw new Error(`CodeChef API error: ${res.status}`);
    const data = await res.json();
    if (!data.success) throw new Error("CodeChef: user not found");

    return {
        totalSolved: data.totalSolved ?? 0,
        rating: data.currentRating ?? 0,
        rank: data.stars ?? "1★",
    };
}

// Sync real platform data — calls external APIs directly from Convex cloud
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
        try {
            let stats: PlatformStats;
            if (args.platform === "leetcode") stats = await fetchLeetCode(args.username);
            else if (args.platform === "codeforces") stats = await fetchCodeforces(args.username);
            else if (args.platform === "gfg") stats = await fetchGFG(args.username);
            else stats = await fetchCodeChef(args.username);

            await ctx.runMutation(api.platforms.updatePlatformStats, {
                platform: args.platform,
                stats,
            });
        } catch (err) {
            console.error(`[syncPlatformData] ${args.platform}:`, err);
            await ctx.runMutation(api.platforms.markSyncFailed, {
                platform: args.platform,
            });
        }
    },
});


// Internal: update stats after successful sync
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
            ranking: v.optional(v.number()),
            rank: v.optional(v.string()),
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
                syncStatus: "ok" as const,
            });
        }
    },
});

// Internal: mark sync as failed (keeps stale data)
export const markSyncFailed = mutation({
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

        if (profile) {
            await ctx.db.patch(profile._id, {
                syncStatus: "failed" as const,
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
