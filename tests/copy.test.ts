import { describe, expect, it } from "vitest";
import { generateProductionPackage } from "../src/pipeline.js";
import type { VideoBrief } from "../src/types.js";

const brief: VideoBrief = {
  projectName: "Test Spot",
  objective: "product_sales",
  platform: "instagram_reels",
  brandName: "Aurora",
  product: "Aurora Smart Water Bottle",
  keyBenefits: ["Tracks your hydration automatically every day", "leak-proof lid", "AURORA"],
};

const proofLine = (b: VideoBrief) =>
  generateProductionPackage(b).voiceoverScript.find((l) => l.beat === "Proof")?.text;

describe("proof voiceover", () => {
  it("makes no claim when the brief has no proof point", () => {
    const neutral = "See for yourself what Aurora Smart Water Bottle can do.";
    expect(proofLine(brief)).toBe(neutral);
    expect(proofLine({ ...brief, proofPoint: "  " })).toBe(neutral);
  });

  it("uses the supplied proof point", () => {
    expect(proofLine({ ...brief, proofPoint: "Rated 4.8 stars." })).toBe("Rated 4.8 stars.");
  });
});

describe("hashtags", () => {
  const { marketing } = generateProductionPackage(brief);

  it("builds one tag per phrase, without duplicates or full sentences", () => {
    expect(marketing.hashtags).toEqual(["#Aurora", "#AuroraSmartWaterBottle", "#ProductSales", "#LeakProofLid"]);
  });

  it("uses the same tags in the YouTube description", () => {
    expect(marketing.youtubeDescription.endsWith(marketing.hashtags.join(" "))).toBe(true);
  });

  it("keeps non-English letters", () => {
    const pkg = generateProductionPackage({ ...brief, brandName: "Café Niño" });
    expect(pkg.marketing.hashtags[0]).toBe("#CaféNiño");
  });
});
