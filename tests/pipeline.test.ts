import { describe, expect, it } from "vitest";
import { generateProductionPackage, validateBrief } from "../src/pipeline.js";
import type { VideoBrief } from "../src/types.js";

const baseBrief: VideoBrief = {
  projectName: "Test Spot",
  objective: "product_sales",
  platform: "instagram_reels",
  brandName: "Acme",
  product: "Acme Widget",
  targetAudience: "makers",
  keyBenefits: ["Fast", "Durable", "Affordable"],
  callToAction: "Buy now at acme.com",
};

describe("validateBrief", () => {
  it("accepts a valid brief", () => {
    expect(() => validateBrief(baseBrief)).not.toThrow();
  });

  it("rejects a brief missing a required field", () => {
    expect(() => validateBrief({ ...baseBrief, projectName: "" })).toThrow();
  });

  it("rejects an unknown objective", () => {
    expect(() => validateBrief({ ...baseBrief, objective: "not_real" as never })).toThrow();
  });
});

describe("generateProductionPackage", () => {
  it("produces scenes covering every beat for the objective", () => {
    const pkg = generateProductionPackage(baseBrief);
    expect(pkg.scenes.length).toBe(6); // product_sales has 6 beats
    expect(pkg.scenes.map((s) => s.beat)).toEqual([
      "Hook",
      "Problem",
      "Solution",
      "Benefits",
      "Proof",
      "Call To Action",
    ]);
  });

  it("derives aspect ratio from the platform by default", () => {
    const pkg = generateProductionPackage(baseBrief);
    expect(pkg.aspectRatio).toBe("9:16"); // instagram_reels
  });

  it("respects an aspect ratio override", () => {
    const pkg = generateProductionPackage({ ...baseBrief, aspectRatioOverride: "16:9" });
    expect(pkg.aspectRatio).toBe("16:9");
  });

  it("generates a non-empty AI prompt and negative prompt per scene, for every tool", () => {
    const pkg = generateProductionPackage(baseBrief);
    for (const scene of pkg.scenes) {
      expect(scene.aiPrompt.length).toBeGreaterThan(20);
      expect(scene.negativePrompt).toContain("bad anatomy");
      expect(scene.toolPrompts.map((tp) => tp.tool).sort()).toEqual(
        ["kling", "luma", "pika", "runway", "sora", "veo"].sort()
      );
      for (const tp of scene.toolPrompts) {
        expect(tp.prompt.length).toBeGreaterThan(20);
      }
    }
  });

  it("fills scene voiceover fields from the voiceover script", () => {
    const pkg = generateProductionPackage(baseBrief);
    for (const scene of pkg.scenes) {
      expect(scene.voiceover.length).toBeGreaterThan(0);
    }
  });

  it("total scene duration matches the reported total duration", () => {
    const pkg = generateProductionPackage(baseBrief);
    const sum = pkg.scenes.reduce((acc, s) => acc + s.durationSeconds, 0);
    expect(sum).toBe(pkg.totalDurationSeconds);
  });

  it("produces subtitle cues that stay within the total duration and are chronologically ordered", () => {
    const pkg = generateProductionPackage(baseBrief);
    expect(pkg.subtitles.length).toBeGreaterThan(0);
    let lastEnd = 0;
    for (const cue of pkg.subtitles) {
      expect(cue.startSeconds).toBeGreaterThanOrEqual(lastEnd);
      expect(cue.endSeconds).toBeLessThanOrEqual(pkg.totalDurationSeconds);
      lastEnd = cue.endSeconds;
    }
  });

  it("generates complete marketing copy", () => {
    const pkg = generateProductionPackage(baseBrief);
    expect(pkg.marketing.youtubeTitle).toContain("Acme");
    expect(pkg.marketing.hashtags.length).toBeGreaterThan(0);
    expect(pkg.marketing.instagramCaption.length).toBeGreaterThan(0);
  });

  it("produces a different beat structure for luxury_commercial", () => {
    const pkg = generateProductionPackage({ ...baseBrief, objective: "luxury_commercial" });
    expect(pkg.scenes.map((s) => s.beat)).toEqual(["Hook", "Solution", "Benefits", "Call To Action"]);
  });

  it("includes an ffmpeg assembly command referencing the project name", () => {
    const pkg = generateProductionPackage(baseBrief);
    expect(pkg.ffmpegAssemblyCommand).toContain("ffmpeg");
    expect(pkg.ffmpegAssemblyCommand).toContain("Test_Spot_final.mp4");
  });
});
