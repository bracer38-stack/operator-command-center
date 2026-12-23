import { mkdtemp, readFile, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { toSrt } from "../src/generators/subtitles.js";
import { writeProductionPackageJson } from "../src/output/writeJson.js";
import { writeProductionPackageMarkdown } from "../src/output/writeMarkdown.js";
import { generateProductionPackage } from "../src/pipeline.js";

const pkg = generateProductionPackage({
  projectName: "Test Spot",
  objective: "product_sales",
  platform: "instagram_reels",
  brandName: "Acme",
  product: "Acme Widget",
});

let root: string;
let outDir: string;

beforeEach(async () => {
  root = await mkdtemp(path.join(tmpdir(), "occ-"));
  outDir = path.join(root, "nested", "out"); // does not exist yet
});

afterEach(() => rm(root, { recursive: true, force: true }));

describe("output writers", () => {
  it("writes the full package as JSON", async () => {
    const file = await writeProductionPackageJson(pkg, outDir);
    expect(file).toBe(path.join(outDir, "production-package.json"));
    expect(JSON.parse(await readFile(file, "utf-8"))).toEqual(pkg);
  });

  it("writes every documented Markdown and subtitle file", async () => {
    const files = await writeProductionPackageMarkdown(pkg, outDir);
    const expected = ["marketing-seo.md", "shot-list.md", "storyboard.md", "subtitles.srt", "voiceover-script.md"];
    expect(files.map((f) => path.basename(f)).sort()).toEqual(expected);
    expect((await readdir(outDir)).sort()).toEqual(expected);
  });

  it("includes every scene's tool prompts in the storyboard and valid subtitles", async () => {
    await writeProductionPackageMarkdown(pkg, outDir);
    const storyboard = await readFile(path.join(outDir, "storyboard.md"), "utf-8");
    for (const scene of pkg.scenes) {
      for (const { prompt } of scene.toolPrompts) expect(storyboard).toContain(prompt);
    }
    expect(await readFile(path.join(outDir, "subtitles.srt"), "utf-8")).toBe(toSrt(pkg.subtitles));
  });
});
