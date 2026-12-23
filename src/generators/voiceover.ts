import type { BeatName, Scene, VideoBrief, VoiceoverLine } from "../types.js";

const BEAT_VO_TEMPLATES: Record<BeatName, (b: VideoBrief) => string> = {
  Hook: (b) => `What if ${b.targetAudience ?? "you"} never had to worry about this again?`,
  Problem: (b) => `Most people struggle with this every single day...`,
  Solution: (b) => `That's why we built ${b.product} — by ${b.brandName}.`,
  Benefits: (b) =>
    b.keyBenefits && b.keyBenefits.length
      ? `${b.keyBenefits.slice(0, 3).join(". ")}.`
      : `Designed to make your life easier, faster, and better — every day.`,
  // Never invent evidence: without a supplied proof point, make no factual claim.
  Proof: (b) => b.proofPoint?.trim() || `See for yourself what ${b.product} can do.`,
  "Call To Action": (b) => `${b.callToAction ?? `Get ${b.product} today`}. Only from ${b.brandName}.`,
};

const BEAT_DELIVERY: Record<BeatName, { style: string; pacing: string; emphasis: string; pause: string }> = {
  Hook: { style: "intriguing, slightly urgent, rising intonation", pacing: "quick, punchy", emphasis: "stress the question's final word", pause: "brief beat before the next scene's cut" },
  Problem: { style: "empathetic, grounded, slower", pacing: "measured, deliberate", emphasis: "stress the pain point word", pause: "short pause after 'every single day'" },
  Solution: { style: "confident, warm reveal", pacing: "medium, with a lift on the brand name", pause: "micro-pause before the brand name for emphasis", emphasis: "stress the product and brand name" },
  Benefits: { style: "energetic, list-cadence", pacing: "fast with clear breaks between benefits", emphasis: "stress each benefit's key verb/adjective", pause: "brief breath between each benefit clause" },
  Proof: { style: "sincere, credible, slightly slower", pacing: "measured, trustworthy", emphasis: "stress the proof point (number/outcome)", pause: "settle before transitioning to CTA" },
  "Call To Action": { style: "confident, inviting, clear close", pacing: "deliberate, unhurried", emphasis: "stress the action verb and the brand name", pause: "hold half a second after the brand name before silence" },
};

export function buildVoiceoverScript(brief: VideoBrief, scenes: Scene[]): VoiceoverLine[] {
  return scenes.map((scene) => {
    const delivery = BEAT_DELIVERY[scene.beat];
    return {
      sceneNumber: scene.sceneNumber,
      beat: scene.beat,
      text: BEAT_VO_TEMPLATES[scene.beat](brief),
      deliveryStyle: delivery.style,
      pacing: delivery.pacing,
      emphasis: delivery.emphasis,
      pauseNotes: delivery.pause,
    };
  });
}

/** Merges generated voiceover lines back into each scene's `voiceover` field. */
export function applyVoiceoverToScenes(scenes: Scene[], voiceover: VoiceoverLine[]): Scene[] {
  const byScene = new Map(voiceover.map((line) => [line.sceneNumber, line]));
  return scenes.map((scene) => ({
    ...scene,
    voiceover: byScene.get(scene.sceneNumber)?.text ?? "",
  }));
}
