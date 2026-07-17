import type { ProductionPackage, VideoBrief } from "./types.js";
import { OBJECTIVE_PROFILES } from "./data/objectives.js";
import { PLATFORM_PROFILES } from "./data/platforms.js";
import { buildScenes } from "./generators/sceneBuilder.js";
import { buildVoiceoverScript, applyVoiceoverToScenes } from "./generators/voiceover.js";
import { buildShotList } from "./generators/shotList.js";
import { buildSubtitles } from "./generators/subtitles.js";
import { buildMarketingCopy } from "./generators/marketingCopy.js";

export function validateBrief(brief: VideoBrief): void {
  if (!brief.projectName?.trim()) throw new Error("brief.projectName is required");
  if (!brief.brandName?.trim()) throw new Error("brief.brandName is required");
  if (!brief.product?.trim()) throw new Error("brief.product is required");
  if (!OBJECTIVE_PROFILES[brief.objective]) throw new Error(`Unknown objective: ${brief.objective}`);
  if (!PLATFORM_PROFILES[brief.platform]) throw new Error(`Unknown platform: ${brief.platform}`);
}

function buildFfmpegAssemblyCommand(brief: VideoBrief, sceneCount: number): string {
  const clips = Array.from({ length: sceneCount }, (_, i) => `scene_${i + 1}.mp4`);
  const listFile = "clips.txt";
  return [
    `# ${listFile} contents (one line per generated clip, in order):`,
    ...clips.map((c) => `# file '${c}'`),
    ``,
    `ffmpeg -f concat -safe 0 -i ${listFile} -i voiceover.wav -i music.mp3 \\`,
    `  -filter_complex "[1:a]volume=1.0[vo];[2:a]volume=0.25[mx];[vo][mx]amix=inputs=2:duration=first[aout]" \\`,
    `  -map 0:v -map "[aout]" -c:v libx264 -crf 18 -preset slow -c:a aac -b:a 192k \\`,
    `  -vf "subtitles=subtitles.srt" \\`,
    `  ${brief.projectName.replace(/\s+/g, "_")}_final.mp4`,
  ].join("\n");
}

export function generateProductionPackage(brief: VideoBrief): ProductionPackage {
  validateBrief(brief);

  const objective = OBJECTIVE_PROFILES[brief.objective];
  const platform = PLATFORM_PROFILES[brief.platform];
  const aspectRatio = brief.aspectRatioOverride ?? platform.aspectRatio;

  const rawScenes = buildScenes(brief);
  const voiceoverScript = buildVoiceoverScript(brief, rawScenes);
  const scenes = applyVoiceoverToScenes(rawScenes, voiceoverScript);

  const totalDurationSeconds = scenes.reduce((sum, s) => sum + s.durationSeconds, 0);
  const shotList = buildShotList(scenes);
  const subtitles = buildSubtitles(scenes, voiceoverScript);
  const marketing = buildMarketingCopy(brief);

  const logline =
    `A ${objective.moodKeywords[0]} ${objective.label.toLowerCase()} film for ${brief.brandName}'s ${brief.product}, ` +
    `built for ${platform.label} (${aspectRatio}), taking the viewer from "${scenes[0]?.beat ?? "Hook"}" to a confident call to action.`;

  const colorGradeNotes =
    `${objective.colorPalette}. Maintain natural, accurate skin tones. Soft shadow roll-off, filmic highlight rolloff, ` +
    `subtle film grain (fine, ~8-12 on a 0-100 scale), no crushed blacks, consistent LUT across all scenes for continuity.`;

  return {
    brief,
    aspectRatio,
    totalDurationSeconds,
    logline,
    colorGradeNotes,
    scenes,
    voiceoverScript,
    shotList,
    subtitles,
    marketing,
    ffmpegAssemblyCommand: buildFfmpegAssemblyCommand(brief, scenes.length),
  };
}
