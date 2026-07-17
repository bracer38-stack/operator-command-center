import type { Scene, SubtitleCue, VoiceoverLine } from "../types.js";

export function buildSubtitles(scenes: Scene[], voiceover: VoiceoverLine[]): SubtitleCue[] {
  const cues: SubtitleCue[] = [];
  let cursor = 0;
  const voByScene = new Map(voiceover.map((v) => [v.sceneNumber, v]));

  for (const scene of scenes) {
    const line = voByScene.get(scene.sceneNumber);
    const start = cursor;
    const end = cursor + scene.durationSeconds;
    if (line && line.text.trim()) {
      cues.push({ index: cues.length + 1, startSeconds: start, endSeconds: end, text: line.text });
    }
    cursor = end;
  }
  return cues;
}

function formatSrtTimestamp(totalSeconds: number): string {
  const ms = Math.round((totalSeconds % 1) * 1000);
  const totalWhole = Math.floor(totalSeconds);
  const hours = Math.floor(totalWhole / 3600);
  const minutes = Math.floor((totalWhole % 3600) / 60);
  const seconds = totalWhole % 60;
  const pad = (n: number, len = 2) => n.toString().padStart(len, "0");
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)},${pad(ms, 3)}`;
}

export function toSrt(cues: SubtitleCue[]): string {
  return cues
    .map(
      (cue) =>
        `${cue.index}\n${formatSrtTimestamp(cue.startSeconds)} --> ${formatSrtTimestamp(cue.endSeconds)}\n${cue.text}\n`
    )
    .join("\n");
}
