import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import type { ProductionPackage } from "../types.js";

/** Writes the full structured package and returns the path of the file written. */
export async function writeProductionPackageJson(pkg: ProductionPackage, outDir: string): Promise<string> {
  await mkdir(outDir, { recursive: true });
  const filePath = path.join(outDir, "production-package.json");
  await writeFile(filePath, `${JSON.stringify(pkg, null, 2)}\n`, "utf-8");
  return filePath;
}
