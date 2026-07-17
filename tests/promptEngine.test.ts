import { describe, expect, it } from "vitest";
import { buildBasePrompt, buildNegativePrompt, buildToolPrompts, NEGATIVE_PROMPT_BASE } from "../src/generators/promptEngine.js";

const spec = {
  location: "minimalist studio",
  timeOfDay: "golden hour",
  cameraAngle: "low-angle hero shot",
  lens: "35mm anamorphic",
  cameraMovement: "slow dolly-in",
  lighting: "volumetric warm key light",
  mood: "confident, aspirational",
  colorPalette: "neutral studio tones with a brand accent",
  wardrobe: "modern tailored casual",
  props: "hero product on pedestal",
  action: "The product rotates slowly on a pedestal.",
  durationSeconds: 5,
};

describe("buildBasePrompt", () => {
  it("includes cinematic quality tags and scene details", () => {
    const prompt = buildBasePrompt(spec);
    expect(prompt).toContain("photorealistic");
    expect(prompt).toContain("8K");
    expect(prompt).toContain(spec.lens);
    expect(prompt).toContain(spec.action);
  });
});

describe("buildToolPrompts", () => {
  it("returns one prompt per supported generation tool", () => {
    const prompts = buildToolPrompts(spec);
    expect(prompts.map((p) => p.tool).sort()).toEqual(["kling", "luma", "pika", "runway", "sora", "veo"].sort());
  });

  it("tailors each tool's prompt with tool-specific language", () => {
    const prompts = Object.fromEntries(buildToolPrompts(spec).map((p) => [p.tool, p.prompt]));
    expect(prompts.sora).toContain("cinematic shot");
    expect(prompts.kling).toContain("physics-accurate");
    expect(prompts.runway).toContain("camera motion:");
    expect(prompts.luma).toContain("Keyframe-driven");
  });
});

describe("buildNegativePrompt", () => {
  it("includes the shared negative prompt base", () => {
    expect(buildNegativePrompt()).toBe(NEGATIVE_PROMPT_BASE);
  });

  it("appends extra exclusions", () => {
    const result = buildNegativePrompt(["logo visible too early"]);
    expect(result).toContain(NEGATIVE_PROMPT_BASE);
    expect(result).toContain("logo visible too early");
  });
});
