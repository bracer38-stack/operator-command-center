import type { BeatName, ObjectiveType } from "../types.js";

export interface ObjectiveProfile {
  label: string;
  beats: BeatName[];
  moodKeywords: string[];
  colorPalette: string;
  wardrobeDefault: string;
  locationDefault: string;
  musicDefault: string;
  /** Extra shot/coverage notes automatically folded into scene actions, per master workflow rules. */
  requiredCoverage: string[];
}

export const OBJECTIVE_PROFILES: Record<ObjectiveType, ObjectiveProfile> = {
  product_sales: {
    label: "Product Sales",
    beats: ["Hook", "Problem", "Solution", "Benefits", "Proof", "Call To Action"],
    moodKeywords: ["confident", "aspirational", "clean", "high production value"],
    colorPalette: "neutral studio tones with a single brand accent color",
    wardrobeDefault: "modern, brand-neutral, tailored casual",
    locationDefault: "minimalist studio with soft backdrop",
    musicDefault: "upbeat, modern commercial underscore building to a lift at the CTA",
    requiredCoverage: ["close-up", "macro shot", "lifestyle scene", "feature demonstration", "customer outcome", "brand ending"],
  },
  brand_awareness: {
    label: "Brand Awareness",
    beats: ["Hook", "Problem", "Solution", "Benefits", "Call To Action"],
    moodKeywords: ["emotive", "cinematic", "aspirational", "memorable"],
    colorPalette: "brand primary and secondary colors, cinematic grade",
    wardrobeDefault: "on-brand lifestyle wardrobe",
    locationDefault: "varied real-world locations reflecting brand identity",
    musicDefault: "emotive orchestral-electronic hybrid, builds through the arc",
    requiredCoverage: ["brand ending", "lifestyle scene"],
  },
  app_demo: {
    label: "App Demonstration",
    beats: ["Hook", "Problem", "Solution", "Benefits", "Call To Action"],
    moodKeywords: ["clean", "modern", "efficient", "trustworthy"],
    colorPalette: "bright neutral with UI-accurate brand accent",
    wardrobeDefault: "smart casual, hands-and-screen focus",
    locationDefault: "bright modern interior, desk or on-the-go context",
    musicDefault: "light tech-pop, tight and unobtrusive under UI capture",
    requiredCoverage: ["feature demonstration", "close-up", "customer outcome"],
  },
  educational: {
    label: "Educational",
    beats: ["Hook", "Problem", "Solution", "Benefits", "Call To Action"],
    moodKeywords: ["clear", "trustworthy", "approachable", "well-lit"],
    colorPalette: "neutral, high-clarity, low-contrast grade",
    wardrobeDefault: "approachable professional",
    locationDefault: "clean educational set or relevant real-world environment",
    musicDefault: "subtle, low-key underscore that never competes with narration",
    requiredCoverage: ["close-up", "feature demonstration"],
  },
  podcast_promo: {
    label: "Podcast Promo",
    beats: ["Hook", "Problem", "Solution", "Proof", "Call To Action"],
    moodKeywords: ["intimate", "conversational", "moody", "authentic"],
    colorPalette: "warm low-key studio tones",
    wardrobeDefault: "casual, authentic, unpolished-cool",
    locationDefault: "podcast studio with mic and warm practicals",
    musicDefault: "lo-fi conversational bed, fades under key soundbites",
    requiredCoverage: ["close-up", "customer outcome"],
  },
  social_ad: {
    label: "Social Media Ad",
    beats: ["Hook", "Problem", "Solution", "Benefits", "Call To Action"],
    moodKeywords: ["scroll-stopping", "high energy", "authentic", "punchy"],
    colorPalette: "vivid, high-contrast, social-native grade",
    wardrobeDefault: "trend-current, relatable",
    locationDefault: "native-feeling real-world setting",
    musicDefault: "trending-style high-energy track with hook-synced cut",
    requiredCoverage: ["close-up", "lifestyle scene", "customer outcome"],
  },
  luxury_commercial: {
    label: "Luxury Commercial",
    beats: ["Hook", "Solution", "Benefits", "Call To Action"],
    moodKeywords: ["minimalist", "elegant", "editorial", "premium"],
    colorPalette: "warm, desaturated luxury grade with soft shadow roll-off",
    wardrobeDefault: "editorial, tailored, premium textures",
    locationDefault: "architecturally striking, minimalist premium interior",
    musicDefault: "premium orchestral or minimal piano, editorial restraint",
    requiredCoverage: ["macro shot", "brand ending"],
  },
  real_estate: {
    label: "Real Estate",
    beats: ["Hook", "Solution", "Benefits", "Call To Action"],
    moodKeywords: ["aspirational", "spacious", "warm", "inviting"],
    colorPalette: "warm natural light grade, true-to-life tones",
    wardrobeDefault: "n/a (architectural focus), or realtor in smart casual",
    locationDefault: "featured property, golden hour exteriors and staged interiors",
    musicDefault: "warm ambient piano/strings, unobtrusive",
    requiredCoverage: ["lifestyle scene", "brand ending"],
  },
  fitness: {
    label: "Health & Fitness",
    beats: ["Hook", "Problem", "Solution", "Benefits", "Proof", "Call To Action"],
    moodKeywords: ["high energy", "motivational", "powerful", "strong lighting"],
    colorPalette: "high-contrast, saturated, energetic grade",
    wardrobeDefault: "performance athletic wear",
    locationDefault: "professional gym or outdoor training environment",
    musicDefault: "driving, percussive, motivational track",
    requiredCoverage: ["exercise demonstration", "transformation", "healthy lifestyle", "customer outcome"],
  },
  fashion: {
    label: "Fashion",
    beats: ["Hook", "Solution", "Benefits", "Call To Action"],
    moodKeywords: ["editorial", "stylish", "confident", "dynamic"],
    colorPalette: "editorial fashion grade, bold or high-fashion desaturation",
    wardrobeDefault: "runway/editorial wardrobe, seasonal collection",
    locationDefault: "studio cyclorama or striking urban backdrop",
    musicDefault: "runway-style electronic or editorial fashion track",
    requiredCoverage: ["macro shot", "lifestyle scene", "brand ending"],
  },
  testimonial: {
    label: "Testimonial",
    beats: ["Hook", "Problem", "Solution", "Proof", "Call To Action"],
    moodKeywords: ["authentic", "warm", "trustworthy", "human"],
    colorPalette: "warm natural grade, true skin tones",
    wardrobeDefault: "authentic everyday wardrobe",
    locationDefault: "customer's real environment (home, office, gym)",
    musicDefault: "gentle emotional underscore, low in the mix under VO",
    requiredCoverage: ["close-up", "customer outcome"],
  },
  tutorial: {
    label: "Tutorial",
    beats: ["Hook", "Problem", "Solution", "Benefits", "Call To Action"],
    moodKeywords: ["clear", "helpful", "well-paced", "practical"],
    colorPalette: "neutral, high-clarity grade",
    wardrobeDefault: "approachable, brand-casual",
    locationDefault: "relevant demo environment, clean and well-lit",
    musicDefault: "light, unobtrusive instrumental bed",
    requiredCoverage: ["feature demonstration", "close-up"],
  },
};
