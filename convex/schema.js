import { defineSchema, defineTable } from "convex/server";
import { authTables } from "@convex-dev/auth/server";
import { v } from "convex/values";

export default defineSchema({
  ...authTables,

  users: defineTable({
    name: v.optional(v.string()),
    email: v.optional(v.string()),
    emailVerificationTime: v.optional(v.number()),
    image: v.optional(v.string()),
    isAnonymous: v.optional(v.boolean()),
  }).index("email", ["email"]),

  products: defineTable({
    name: v.string(),
    subtitle: v.string(),
    category: v.string(),
    price: v.string(),
    badge: v.optional(v.string()),
    rating: v.number(),
    reviewCount: v.number(),
    description: v.string(),
    ingredients: v.string(),
    colorGradient: v.string(),
    capGradient: v.string(),
  }),

  comments: defineTable({
    productId: v.id("products"),
    userId: v.id("users"),
    authorName: v.string(),
    authorImage: v.optional(v.string()),
    rating: v.number(),
    text: v.string(),
  })
    .index("by_product", ["productId"])
    .index("by_user", ["userId"]),
});
