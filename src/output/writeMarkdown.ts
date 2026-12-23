import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { toSrt } from "../generators/subtitles.js";
import type { ProductionPackage, Scene } from "../types.js";

function codeBlock(text: string, language = "text"): string {
  return `\`\`\`${language}\n${text}\n\`\`\``;
}

function tableCell(value: string | number): string {
  return String(value).replace(/\|/g, "\\|").replace(/\s*\n\s*/g, " ");
}

function renderScene(scene: Scene): string {
  const details: [string, string][] = [
    ["Location", scene.location],
    ["Time of day", scene.timeOfDay],
    ["Camera angle", scene.cameraAngle],
    ["Lens", scene.lens],
    ["Camera movement", scene.cameraMovement],
    ["Lighting", scene.lighting],
    ["Mood", scene.mood],
    ["Color palette", scene.colorPalette],
    ["Wardrobe", scene.wardrobe],
    ["Props", scene.props],
    ["Action", scene.action],
    ["Voiceover", scene.voiceover],
    ["Sound effects", scene.soundEffects],
    ["Music", scene.music],
    ["Transition", scene.transition],
  ];

  return [
    `## Scene ${scene.sceneNumber}: ${scene.beat} (${scene.durationSeconds}s)`,
    details.map(([label, value]) => `- **${label}:** ${value}`).join("\n"),
    `### AI prompt`,
    codeBlock(scene.aiPrompt),
    `### Negative prompt`,
    codeBlock(scene.negativePrompt),
    `### Tool prompts`,
    ...scene.toolPrompts.flatMap(({ tool, prompt }) => [
      `#### ${tool.charAt(0).toUpperCase()}${tool.slice(1)}`,
      codeBlock(prompt),
    ]),
  ].join("\n\n");
}

function renderStoryboard(pkg: ProductionPackage): string {
  return [
    `# Storyboard: ${pkg.brief.projectName}`,
    pkg.logline,
    [
      `- **Brand:** ${pkg.brief.brandName}`,
      `- **Product:** ${pkg.brief.product}`,
      `- **Aspect ratio:** ${pkg.aspectRatio}`,
      `- **Total duration:** ${pkg.totalDurationSeconds}s`,
      `- **Scenes:** ${pkg.scenes.length}`,
      `- **Color grade:** ${pkg.colorGradeNotes}`,
    ].join("\n"),
    ...pkg.scenes.map(renderScene),
    `## Final assembly (FFmpeg)`,
    codeBlock(pkg.ffmpegAssemblyCommand, "bash"),
  ].join("\n\n");
}

function renderShotList(pkg: ProductionPackage): string {
  const rows = pkg.shotList.map((shot) =>
    [
      shot.sceneNumber,
      shot.shotType,
      shot.description,
      `${shot.estimatedDurationSeconds}s`,
      shot.broll ? "Yes" : "No",
    ].map(tableCell)
  );
  const table = [["Scene", "Shot type", "Description", "Duration", "B-roll"], Array(5).fill("---"), ...rows];
  return [
    `# Shot List: ${pkg.brief.projectName}`,
    table.map((row) => `| ${row.join(" | ")} |`).join("\n"),
  ].join("\n\n");
}

function renderVoiceoverScript(pkg: ProductionPackage): string {
  return [
    `# Voiceover Script: ${pkg.brief.projectName}`,
    ...pkg.voiceoverScript.flatMap((line) => [
      `## Scene ${line.sceneNumber}: ${line.beat}`,
      `> ${line.text}`,
      [
        `- **Delivery:** ${line.deliveryStyle}`,
        `- **Pacing:** ${line.pacing}`,
        `- **Emphasis:** ${line.emphasis}`,
        `- **Pauses:** ${line.pauseNotes}`,
      ].join("\n"),
    ]),
  ].join("\n\n");
}

function renderMarketing(pkg: ProductionPackage): string {
  const { marketing } = pkg;
  // Code blocks keep line breaks and hashtags intact for copy and paste.
  const sections: [string, string][] = [
    ["YouTube title", codeBlock(marketing.youtubeTitle)],
    ["YouTube description", codeBlock(marketing.youtubeDescription)],
    ["SEO keywords", marketing.seoKeywords.map((k) => `- ${k}`).join("\n")],
    ["Hashtags", codeBlock(marketing.hashtags.join(" "))],
    ["Thumbnail concept", marketing.thumbnailConcept],
    ["Instagram caption", codeBlock(marketing.instagramCaption)],
    ["TikTok caption", codeBlock(marketing.tiktokCaption)],
    ["LinkedIn post", codeBlock(marketing.linkedinPost)],
    ["Facebook post", codeBlock(marketing.facebookPost)],
  ];
  return [
    `# Marketing & SEO: ${pkg.brief.projectName}`,
    ...sections.flatMap(([heading, body]) => [`## ${heading}`, body]),
  ].join("\n\n");
}

/** Writes the Markdown documents and SRT subtitles, and returns the paths written. */
export async function writeProductionPackageMarkdown(pkg: ProductionPackage, outDir: string): Promise<string[]> {
  await mkdir(outDir, { recursive: true });
  const files: [string, string][] = [
    ["storyboard.md", `${renderStoryboard(pkg)}\n`],
    ["shot-list.md", `${renderShotList(pkg)}\n`],
    ["voiceover-script.md", `${renderVoiceoverScript(pkg)}\n`],
    ["marketing-seo.md", `${renderMarketing(pkg)}\n`],
    ["subtitles.srt", toSrt(pkg.subtitles)],
  ];
  return Promise.all(
    files.map(async ([name, content]) => {
      const filePath = path.join(outDir, name);
      await writeFile(filePath, content, "utf-8");
      return filePath;
    })
  );
}
