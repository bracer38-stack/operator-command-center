#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import path from "node:path";
import { generateProductionPackage } from "./pipeline.js";
import { writeProductionPackageJson } from "./output/writeJson.js";
import { writeProductionPackageMarkdown } from "./output/writeMarkdown.js";
import type { VideoBrief } from "./types.js";

function printUsage(): void {
  console.log(
    [
      "Usage: occ <brief.json> [--out <dir>]",
      "",
      "  brief.json   Path to a VideoBrief JSON file (see examples/brief.sample.json)",
      "  --out <dir>  Output directory (default: ./output/<projectName>)",
    ].join("\n")
  );
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  if (args.length === 0 || args.includes("-h") || args.includes("--help")) {
    printUsage();
    process.exit(args.length === 0 ? 1 : 0);
  }

  const briefPath = args[0];
  const outIndex = args.indexOf("--out");
  const outDirArg = outIndex !== -1 ? args[outIndex + 1] : undefined;

  const raw = await readFile(briefPath, "utf-8");
  const brief: VideoBrief = JSON.parse(raw);

  const pkg = generateProductionPackage(brief);
  const outDir = outDirArg ?? path.join("output", brief.projectName.replace(/\s+/g, "_"));

  const jsonPath = await writeProductionPackageJson(pkg, outDir);
  const mdPaths = await writeProductionPackageMarkdown(pkg, outDir);

  console.log(`Production package generated for "${brief.projectName}":`);
  console.log(`  ${jsonPath}`);
  for (const p of mdPaths) console.log(`  ${p}`);
  console.log(`\nTotal duration: ${pkg.totalDurationSeconds}s | Aspect ratio: ${pkg.aspectRatio} | Scenes: ${pkg.scenes.length}`);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
