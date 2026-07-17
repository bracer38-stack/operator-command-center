import type { BeatName, Scene, VideoBrief } from "../types.js";
import { OBJECTIVE_PROFILES } from "../data/objectives.js";
import { PLATFORM_PROFILES } from "../data/platforms.js";
import { buildToolPrompts, buildBasePrompt, buildNegativePrompt } from "./promptEngine.js";

const CAMERA_ANGLES = ["eye-level medium shot", "low-angle hero shot", "high-angle establishing shot", "over-the-shoulder shot", "extreme close-up", "wide establishing shot"];
const LENSES = ["35mm anamorphic", "50mm prime", "85mm portrait prime", "24mm wide-angle", "100mm macro"];
const CAMERA_MOVEMENTS = ["slow dolly-in", "smooth handheld push-in", "static locked-off frame", "gentle gimbal orbit", "slider move left to right", "crane rise revealing the scene"];
const TRANSITIONS = ["hard cut on action", "smooth match cut", "whip pan transition", "cross-dissolve", "speed ramp cut", "cut to black then hard cut"];
const TIME_OF_DAY = ["golden hour", "bright midday", "soft overcast daylight", "blue hour evening", "warm interior practicals at night"];

const BEAT_WEIGHTS: Record<BeatName, number> = {
  Hook: 0.15,
  Problem: 0.15,
  Solution: 0.2,
  Benefits: 0.2,
  Proof: 0.15,
  "Call To Action": 0.15,
};

const BEAT_ACTION_TEMPLATES: Record<BeatName, (b: VideoBrief) => string> = {
  Hook: (b) =>
    `A striking cold open that stops the scroll: an evocative moment that visually teases the core promise of ${b.product}, ` +
    `no logos yet, pure intrigue and motion.`,
  Problem: (b) =>
    `The everyday frustration ${b.targetAudience ?? "the target customer"} feels before finding ${b.brandName} is dramatized ` +
    `through a relatable, slightly tense real-world moment.`,
  Solution: (b) =>
    `${b.brandName}'s ${b.product} is revealed with a confident, elegant hero reveal shot that lets the product or experience breathe.`,
  Benefits: (b) =>
    `A dynamic montage beat demonstrating the key benefits of ${b.product}${
      b.keyBenefits && b.keyBenefits.length ? `: ${b.keyBenefits.join(", ")}` : ""
    }, cut for energy and clarity.`,
  Proof: (b) =>
    `Real-world validation: a satisfied customer or measurable result moment that builds trust in ${b.brandName}.`,
  "Call To Action": (b) =>
    `Clean brand ending with the ${b.brandName} logo/wordmark and a clear, confident call to action: "${
      b.callToAction ?? `Get ${b.product} today`
    }".`,
};

function pick<T>(arr: readonly T[], seed: number): T {
  return arr[seed % arr.length];
}

export function buildScenes(brief: VideoBrief): Scene[] {
  const objective = OBJECTIVE_PROFILES[brief.objective];
  const platform = PLATFORM_PROFILES[brief.platform];
  const totalDuration = brief.durationSecondsOverride ?? platform.recommendedDurationSeconds;

  const beats = objective.beats;
  const weightSum = beats.reduce((sum, beat) => sum + BEAT_WEIGHTS[beat], 0);

  const scenes: Scene[] = beats.map((beat, index) => {
    const durationSeconds = Math.max(1, Math.round((BEAT_WEIGHTS[beat] / weightSum) * totalDuration));
    const coverage = objective.requiredCoverage[index % objective.requiredCoverage.length];

    const location = brief.locationNotes ?? objective.locationDefault;
    const timeOfDay = pick(TIME_OF_DAY, index);
    const cameraAngle = pick(CAMERA_ANGLES, index);
    const lens = pick(LENSES, index + 1);
    const cameraMovement = pick(CAMERA_MOVEMENTS, index + 2);
    const transition = pick(TRANSITIONS, index);
    const wardrobe = brief.wardrobeNotes ?? objective.wardrobeDefault;
    const props = `${brief.product} (hero product), ${coverage} coverage element`;
    const action = `${BEAT_ACTION_TEMPLATES[beat](brief)} Includes a ${coverage} to satisfy required coverage for this objective.`;

    const baseSpec = {
      location,
      timeOfDay,
      cameraAngle,
      lens,
      cameraMovement,
      lighting: `${objective.moodKeywords[0]} volumetric lighting, natural motivated sources, golden hour warmth where applicable`,
      mood: objective.moodKeywords.join(", "),
      colorPalette: objective.colorPalette,
      wardrobe,
      props,
      action,
      durationSeconds,
    };

    const aiPrompt = buildBasePrompt(baseSpec);
    const negativePrompt = buildNegativePrompt();
    const toolPrompts = buildToolPrompts(baseSpec);

    const scene: Scene = {
      sceneNumber: index + 1,
      beat,
      durationSeconds,
      location,
      timeOfDay,
      cameraAngle,
      lens,
      cameraMovement,
      lighting: baseSpec.lighting,
      mood: baseSpec.mood,
      colorPalette: baseSpec.colorPalette,
      wardrobe,
      props,
      action,
      voiceover: "", // filled in by the voiceover generator
      soundEffects: beat === "Hook" ? "sharp whoosh transition in, ambient room tone" : "ambient room tone, subtle foley matching action",
      music: `${objective.musicDefault} (${beat === "Call To Action" ? "resolves/lifts here" : "continues under scene"})`,
      transition,
      aiPrompt,
      negativePrompt,
      toolPrompts,
    };
    return scene;
  });

  return scenes;
}
