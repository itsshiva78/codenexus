import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Create user or return existing one (called on first sign-in)
export const createOrGetUser = mutation({
    args: {},
    handler: async (ctx) => {
        const identity = await ctx.auth.getUserIdentity();
        if (!identity) throw new Error("Not authenticated");

        const clerkId = identity.subject;

        // Check if user already exists
        const existing = await ctx.db
            .query("users")
            .withIndex("by_clerkId", (q) => q.eq("clerkId", clerkId))
            .unique();

        if (existing) return existing._id;

        // Create new user
        const userId = await ctx.db.insert("users", {
            clerkId,
            name: identity.name ?? "Anonymous",
            email: identity.email ?? "",
            imageUrl: identity.pictureUrl,
            createdAt: Date.now(),
        });

        return userId;
    },
});

// Get current authenticated user
export const getUser = query({
    args: {},
    handler: async (ctx) => {
        const identity = await ctx.auth.getUserIdentity();
        if (!identity) return null;

        return await ctx.db
            .query("users")
            .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
            .unique();
    },
});

// Update user profile  
export const updateUser = mutation({
    args: {
        name: v.optional(v.string()),
        imageUrl: v.optional(v.string()),
    },
    handler: async (ctx, args) => {
        const identity = await ctx.auth.getUserIdentity();
        if (!identity) throw new Error("Not authenticated");

        const user = await ctx.db
            .query("users")
            .withIndex("by_clerkId", (q) => q.eq("clerkId", identity.subject))
            .unique();

        if (!user) throw new Error("User not found");

        await ctx.db.patch(user._id, {
            ...(args.name && { name: args.name }),
            ...(args.imageUrl && { imageUrl: args.imageUrl }),
        });
    },
});

// Look up a user by their Clerk ID (used by webhook handler)
export const getUserByClerkId = query({
    args: { clerkId: v.string() },
    handler: async (ctx, { clerkId }) => {
        return await ctx.db
            .query("users")
            .withIndex("by_clerkId", (q) => q.eq("clerkId", clerkId))
            .unique();
    },
});

// Create or update a user from a Clerk webhook event
export const upsertUserFromWebhook = mutation({
    args: {
        clerkId: v.string(),
        name: v.string(),
        email: v.string(),
        imageUrl: v.optional(v.string()),
    },
    handler: async (ctx, { clerkId, name, email, imageUrl }) => {
        const existing = await ctx.db
            .query("users")
            .withIndex("by_clerkId", (q) => q.eq("clerkId", clerkId))
            .unique();

        if (existing) {
            await ctx.db.patch(existing._id, { name, email, imageUrl });
        } else {
            await ctx.db.insert("users", {
                clerkId,
                name,
                email,
                imageUrl,
                createdAt: Date.now(),
            });
        }
    },
});

// Delete a user by their Clerk ID (used by webhook handler on user.deleted event)
export const deleteUserByClerkId = mutation({
    args: { clerkId: v.string() },
    handler: async (ctx, { clerkId }) => {
        const user = await ctx.db
            .query("users")
            .withIndex("by_clerkId", (q) => q.eq("clerkId", clerkId))
            .unique();

        if (user) {
            await ctx.db.delete(user._id);
        }
    },
});
