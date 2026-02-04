// convex/users.ts
import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// CREATE USER (called by webhook)
export const createUser = mutation({
  args: {
    clerkId: v.string(),
    email: v.string(),
    firstName: v.string(),
    lastName: v.string(),
  },
  handler: async (ctx, args) => {
    // Check if already exists
    const existing = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", args.clerkId))
      .unique();

    if (existing) {
      console.log("User already exists:", args.clerkId);
      return existing._id;
    }

    // Create new user
    const userId = await ctx.db.insert("users", {
      clerkId: args.clerkId,
      email: args.email,
      firstName: args.firstName,
      lastName: args.lastName,
      isDeleted: false,
    });

    console.log("✅ Created user:", userId);
    return userId;
  },
});

// UPDATE USER (called by webhook)
export const updateUser = mutation({
  args: {
    clerkId: v.string(),
    email: v.string(),
    firstName: v.string(),
    lastName: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", args.clerkId))
      .unique();

    if (!user) {
      throw new Error("User not found");
    }

    await ctx.db.patch(user._id, {
      email: args.email,
      firstName: args.firstName,
      lastName: args.lastName,
    });

    console.log("✅ Updated user:", user._id);
    return user._id;
  },
});

// DELETE USER (called by webhook) - SOFT DELETE
export const deleteUser = mutation({
  args: { clerkId: v.string() },
  handler: async (ctx, args) => {
    const user = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", args.clerkId))
      .unique();

    if (!user) {
      console.log("User not found, already deleted");
      return;
    }

    // Soft delete
    await ctx.db.patch(user._id, {
      isDeleted: true,
      deletedAt: Date.now(),
    });

    console.log("✅ Soft deleted user:", user._id);
  },
});

// GET CURRENT USER (for your app to use)
export const getCurrentUser = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) return null;

    const user = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", identity.subject))
      .unique();

    if (!user || user.isDeleted) return null;

    return user;
  },
});
