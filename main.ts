// Deal Signal — entrypoint for make.fun's black-friday-deal-finder-01
// (program/v1 harness, Node 22, standard library only).
//
// The site is the app/ folder beside this file: plain static files a browser
// opens at app/index.html, no build step, and nothing it shows loads over
// the network. This program hands the entry in: it copies app/ and
// screenshots/ into the output directory and writes dossier.json there —
// the summary the judge reads — using the vendored make.fun library.
// vendor/makefun-frontend.ts stays byte-for-byte the kit's file, because
// the scorer requires dossier.json to be exactly what its own copy writes.
//
// The run is deterministic: no network, no clock, no randomness, so two
// runs write the same bytes. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// The scorer's own caps (the kit's gate): only text_max_bytes shapes the
// dossier bytes; the rest refuse an entry the scorer would refuse anyway —
// more than 4 screenshots or one over 256 KiB, more than 993 files and
// directories in app/, or more than 16 MiB of app files.
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216
  })
);
