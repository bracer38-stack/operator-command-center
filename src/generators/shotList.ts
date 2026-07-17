import type { Scene, ShotListItem } from "../types.js";

const BROLL_BEATS = new Set(["Benefits", "Proof"]);

export function buildShotList(scenes: Scene[]): ShotListItem[] {
  return scenes.map((scene) => ({
    sceneNumber: scene.sceneNumber,
    shotType: scene.cameraAngle,
    description: `${scene.beat}: ${scene.action}`,
    estimatedDurationSeconds: scene.durationSeconds,
    broll: BROLL_BEATS.has(scene.beat),
  }));
}
