import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

// ─── Current User ────────────────────────────────────────
export const currentUser = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;
    return await ctx.db.get(userId);
  },
});

// ─── Products ─────────────────────────────────────────────
export const listProducts = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("products").collect();
  },
});

export const getProduct = query({
  args: { id: v.id("products") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const seedProducts = mutation({
  args: {},
  handler: async (ctx) => {
    const existing = await ctx.db.query("products").first();
    if (existing) return { seeded: false };

    const products = [
      {
        name: "Glow Serum",
        subtitle: "No. 01",
        category: "Serum",
        price: "$88",
        badge: "Bestseller",
        rating: 4.9,
        reviewCount: 42,
        description: "A luminosity-boosting serum that works overnight to resurface, hydrate, and illuminate skin. Formulated with stabilized vitamin C, hyaluronic acid, and cold-pressed rosehip to deliver visible radiance from first use.",
        ingredients: "Vitamin C (15%) · Hyaluronic Acid · Rosehip Oil · Niacinamide · Bakuchiol",
        colorGradient: "linear-gradient(145deg, #fff8f5 0%, #e8c4b4 40%, #c4967e 100%)",
        capGradient: "linear-gradient(180deg, #c4967e, #9e6b54)",
      },
      {
        name: "Velvet Moisturizer",
        subtitle: "No. 02",
        category: "Moisturizer",
        price: "$72",
        badge: "New",
        rating: 4.7,
        reviewCount: 18,
        description: "An ultra-rich cream that melts into skin, delivering 72 hours of continuous hydration. Shea butter, ceramides, and squalane form a protective barrier that keeps moisture locked in.",
        ingredients: "Shea Butter · Ceramides · Squalane · Peptide Complex · Aloe Vera",
        colorGradient: "linear-gradient(145deg, #f5f0e8 0%, #d4c4b0 40%, #a89070 100%)",
        capGradient: "linear-gradient(180deg, #b0905e, #8a6840)",
      },
      {
        name: "Cloud Cleanser",
        subtitle: "No. 03",
        category: "Cleanser",
        price: "$48",
        badge: null,
        rating: 4.8,
        reviewCount: 31,
        description: "A gentle yet thorough cleansing milk that dissolves impurities without stripping. Formulated with micellar technology and calming chamomile for a clean that feels like a ritual.",
        ingredients: "Micellar Technology · Chamomile Extract · Rose Water · Glycerin · Centella",
        colorGradient: "linear-gradient(145deg, #f8f5f0 0%, #e8e0d4 40%, #c4b8a8 100%)",
        capGradient: "linear-gradient(180deg, #c8bfb0, #a89880)",
      },
      {
        name: "Midnight Oil",
        subtitle: "No. 04",
        category: "Treatment",
        price: "$110",
        badge: "Limited",
        rating: 5.0,
        reviewCount: 12,
        description: "A rare-botanicals face oil crafted for overnight regeneration. Seven precious plant oils work in synergy to restore luminosity and smooth texture while you sleep.",
        ingredients: "Marula Oil · Bakuchiol · Sea Buckthorn · Rosehip · Frankincense",
        colorGradient: "linear-gradient(145deg, #f0e8f5 0%, #d4b8e0 40%, #9e78c0 100%)",
        capGradient: "linear-gradient(180deg, #a080c8, #7858a0)",
      },
      {
        name: "Eye Elixir",
        subtitle: "No. 05",
        category: "Eye Care",
        price: "$68",
        badge: null,
        rating: 4.6,
        reviewCount: 25,
        description: "A precision eye treatment that targets dark circles, puffiness, and fine lines with a triple-peptide complex. Lightweight yet intensely nourishing.",
        ingredients: "Tripeptide-5 · Caffeine · Vitamin K · Arnica · Cucumber Extract",
        colorGradient: "linear-gradient(145deg, #f5f8e8 0%, #d0dca4 40%, #9aac60 100%)",
        capGradient: "linear-gradient(180deg, #a0b870, #7a9050)",
      },
      {
        name: "Rose Mist",
        subtitle: "No. 06",
        category: "Essence",
        price: "$42",
        badge: null,
        rating: 4.5,
        reviewCount: 37,
        description: "A balancing facial mist with Bulgarian rose water and hyaluronic acid. Use throughout the day to refresh, hydrate, and set makeup for a dewy, alive finish.",
        ingredients: "Bulgarian Rose Water · Hyaluronic Acid · Aloe · Green Tea · Rosewater",
        colorGradient: "linear-gradient(145deg, #fff5f5 0%, #f0c8c8 40%, #e09090 100%)",
        capGradient: "linear-gradient(180deg, #e09090, #c86060)",
      },
    ];

    for (const p of products) {
      await ctx.db.insert("products", p);
    }
    return { seeded: true };
  },
});

// ─── Comments ─────────────────────────────────────────────
export const getComments = query({
  args: { productId: v.id("products") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("comments")
      .withIndex("by_product", (q) => q.eq("productId", args.productId))
      .order("desc")
      .collect();
  },
});

export const addComment = mutation({
  args: {
    productId: v.id("products"),
    rating: v.number(),
    text: v.string(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Must be logged in to comment");

    const user = await ctx.db.get(userId);
    if (!user) throw new Error("User not found");

    return await ctx.db.insert("comments", {
      productId: args.productId,
      userId,
      authorName: user.name || user.email || "Anonymous",
      authorImage: user.image,
      rating: args.rating,
      text: args.text,
    });
  },
});
