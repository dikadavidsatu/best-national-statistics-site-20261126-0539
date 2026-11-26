// NusaAngka — Indonesia National Statistics: the hand-in program.
//
// The site itself is the plain static folder app/ beside this file: HTML, CSS and ES modules with no build
// step and no network loads, openable at app/index.html from any static server. This program's one job is to
// hand that site to the grader exactly as the bounty requires: copy app/ and screenshots/ into the output
// directory and write dossier.json there with the vendored make.fun library, byte for byte as the scorer's
// own copy would write it. Leave vendor/makefun-frontend.ts untouched.
//
// Run it the way the grader does (Node 22, standard library only):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output.

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps, mirrored so a local run fails loudly instead of handing in an entry the gate refuses:
// at most 4 screenshots of 256 KiB each, at most 993 files and directories in app/, at most 16 MiB of app/.
const DOSSIER_OPTIONS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

// Fail with our own words, not a copy error, if the site itself is missing: app/index.html is the page
// every route hangs off, and an entry without it is not a site at all.
if (!existsSync(join(here, 'app', 'index.html'))) {
  throw new Error('NusaAngka hand-in: app/index.html is missing — the site must sit in app/ beside main.ts.');
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

writeFileSync(join(out, 'dossier.json'), buildDossier(out, DOSSIER_OPTIONS));

const shots = existsSync(join(out, 'screenshots')) ? readdirSync(join(out, 'screenshots')).length : 0;
const appFiles = readdirSync(join(out, 'app'), { recursive: true }).length;
console.log(`NusaAngka handed in: app/ (${appFiles} entries) and ${shots} screenshot(s) copied to ${out}, dossier.json written.`);
