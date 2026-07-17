import type { AspectRatio, PlatformType } from "../types.js";

export interface PlatformProfile {
  label: string;
  aspectRatio: AspectRatio;
  recommendedDurationSeconds: number;
  pacing: string;
  captionStyle: string;
}

export const PLATFORM_PROFILES: Record<PlatformType, PlatformProfile> = {
  instagram_reels: {
    label: "Instagram Reels",
    aspectRatio: "9:16",
    recommendedDurationSeconds: 20,
    pacing: "fast cuts, hook in first 1.5s, trending audio energy",
    captionStyle: "punchy, emoji-forward, 1-2 lines with a strong first line",
  },
  tiktok: {
    label: "TikTok",
    aspectRatio: "9:16",
    recommendedDurationSeconds: 18,
    pacing: "ultra-fast cuts, native/raw feel, hook in first 1s",
    captionStyle: "casual, trend-aware, direct hook, minimal punctuation",
  },
  youtube_shorts: {
    label: "YouTube Shorts",
    aspectRatio: "9:16",
    recommendedDurationSeconds: 30,
    pacing: "fast but with room for a mini narrative arc",
    captionStyle: "clear value proposition, searchable phrasing",
  },
  linkedin: {
    label: "LinkedIn",
    aspectRatio: "1:1",
    recommendedDurationSeconds: 45,
    pacing: "measured, credibility-first, data/proof forward",
    captionStyle: "professional tone, insight-led opening line",
  },
  facebook: {
    label: "Facebook",
    aspectRatio: "4:5",
    recommendedDurationSeconds: 30,
    pacing: "moderate cuts, works with sound off (rely on captions)",
    captionStyle: "conversational, community-oriented, clear CTA",
  },
  pinterest: {
    label: "Pinterest",
    aspectRatio: "9:16",
    recommendedDurationSeconds: 15,
    pacing: "aspirational, aesthetic-led, slower dwell shots",
    captionStyle: "keyword-rich, idea/inspiration framing",
  },
  website_hero: {
    label: "Website Hero Video",
    aspectRatio: "16:9",
    recommendedDurationSeconds: 20,
    pacing: "cinematic, looping-friendly, minimal text dependency",
    captionStyle: "brand tagline only, no platform captions needed",
  },
  google_play: {
    label: "Google Play Listing",
    aspectRatio: "16:9",
    recommendedDurationSeconds: 30,
    pacing: "feature-forward, UI capture blended with lifestyle",
    captionStyle: "benefit-led, store-listing tone",
  },
  app_store: {
    label: "Apple App Store Preview",
    aspectRatio: "9:16",
    recommendedDurationSeconds: 25,
    pacing: "polished, UI-first, Apple-style restraint",
    captionStyle: "minimal on-screen text, product-first",
  },
  tv_commercial: {
    label: "TV Commercial",
    aspectRatio: "16:9",
    recommendedDurationSeconds: 30,
    pacing: "classic 3-act commercial pacing, broadcast-safe",
    captionStyle: "brand-safe, tagline-driven",
  },
};
