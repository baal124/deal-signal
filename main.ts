/**
 * Entrypoint for make.fun's black-friday-deal-finder-01 (program/v1).
 *
 * The grader runs: `node /bot/main.ts` with no network, /bot read-only, /output
 * writable, 1 CPU, 1024 MB, 10 s of wall time, exit code 0 — twice, and both runs
 * must write the same thing.
 *
 * IMPORTANT: the competition kit (`GET /c/black-friday-deal-finder-01/kit`) ships
 * its own starter main.ts and describes exactly what `out/` must hold. Use the
 * kit's starter as the contract and keep this file only as a fallback for a plain
 * "copy the site and its screenshots into out/" reading of the brief. Never guess
 * against the kit: read the starter first.
 *
 * No network, no wall-clock time, no unseeded randomness: the output must be
 * byte-identical between two runs.
 */
import { cp, mkdir, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const BOT = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

async function copyDir(from: string, to: string): Promise<string[]> {
  const names = await readdir(from);
  await mkdir(to, { recursive: true });
  for (const name of names.sort()) {
    await cp(join(from, name), join(to, name), { recursive: true });
  }
  return names.sort();
}

async function main(): Promise<void> {
  const site = await copyDir(join(BOT, "app"), join(OUT, "site"));
  const shots = await copyDir(join(BOT, "screenshots"), join(OUT, "screenshots"));

  const manifest = {
    format: "deal-signal/out/1",
    site,
    screenshots: shots
  };
  await writeFile(join(OUT, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n", "utf8");
  console.log(`wrote ${site.length} site files and ${shots.length} screenshots to ${OUT}`);
}

main().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
