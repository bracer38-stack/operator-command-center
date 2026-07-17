import type { GenTool, ToolPrompt } from "../types.js";

export const CINEMATIC_QUALITY_TAGS = [
  "ultra realistic",
  "photorealistic",
  "cinematic",
  "8K",
  "HDR",
  "natural skin texture",
  "global illumination",
  "subtle film grain",
  "shallow depth of field",
  "physics accurate",
  "commercial quality",
  "high production value",
] as const;

export const NEGATIVE_PROMPT_BASE =
  "cartoon, low resolution, artifacts, extra limbs, bad anatomy, flickering, unnatural motion, oversharpening, poor lighting, warped hands, distorted face, watermark, text overlay errors, inconsistent character identity";

export interface SceneVisualSpec {
  location: string;
  timeOfDay: string;
  cameraAngle: string;
  lens: string;
  cameraMovement: string;
  lighting: string;
  mood: string;
  colorPalette: string;
  wardrobe: string;
  props: string;
  action: string;
  durationSeconds: number;
}

/** Builds the master cinematic description shared across all generation tools. */
export function buildBasePrompt(spec: SceneVisualSpec): string {
  const quality = CINEMATIC_QUALITY_TAGS.join(", ");
  return (
    `${spec.action} ${spec.location}, ${spec.timeOfDay}. ` +
    `Shot on ${spec.lens} lens, ${spec.cameraAngle}, camera performs a ${spec.cameraMovement}. ` +
    `Lighting: ${spec.lighting}. Mood: ${spec.mood}. Color palette: ${spec.colorPalette}. ` +
    `Wardrobe: ${spec.wardrobe}. Props: ${spec.props}. ` +
    `${quality}, professional color grading, natural motion, luxury advertising aesthetic.`
  );
}

/** Formats the shared base prompt into each tool's preferred prompt dialect. */
export function buildToolPrompts(spec: SceneVisualSpec): ToolPrompt[] {
  const base = buildBasePrompt(spec);
  const tools: { tool: GenTool; build: () => string }[] = [
    {
      tool: "veo",
      build: () =>
        `${base} Camera: ${spec.cameraMovement}, ${spec.lens}. Audio: ambient room tone matching the scene, ` +
        `no dialogue unless specified. Duration ${spec.durationSeconds}s.`,
    },
    {
      tool: "sora",
      build: () =>
        `A ${spec.durationSeconds}-second cinematic shot. ${base} ` +
        `The scene unfolds with continuous, physically accurate motion and consistent character and object identity throughout.`,
    },
    {
      tool: "runway",
      build: () =>
        `${base} camera motion: ${spec.cameraMovement} | lens: ${spec.lens} | lighting: ${spec.lighting} | ` +
        `style: cinematic, anamorphic lens flare, volumetric lighting, film grain.`,
    },
    {
      tool: "kling",
      build: () =>
        `${base} Emphasize physics-accurate cloth, hair and liquid simulation, natural weight and momentum, ` +
        `smooth ${spec.cameraMovement}, consistent subject identity across the full ${spec.durationSeconds}s duration.`,
    },
    {
      tool: "pika",
      build: () =>
        `${base} Smooth ${spec.cameraMovement}, clean composition, social-native framing, high dynamic range.`,
    },
    {
      tool: "luma",
      build: () =>
        `${base} Keyframe-driven ${spec.cameraMovement} with stable, coherent geometry from first to last frame, ` +
        `photoreal lighting continuity.`,
    },
  ];
  return tools.map(({ tool, build }) => ({ tool, prompt: build() }));
}

/** Extends the shared negative prompt with any scene-specific exclusions. */
export function buildNegativePrompt(extra: string[] = []): string {
  return [NEGATIVE_PROMPT_BASE, ...extra].join(", ");
}
