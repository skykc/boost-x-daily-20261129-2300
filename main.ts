// Boost make.fun's newest posts on X — entry program (Node 22, standard library only).
//
// The entry itself is the posts on X: up to four of your own posts, each one a
// quote of, or a direct reply to, a different one of make.fun's newest posts on
// x.com/makefunai, all from one public account, every post carrying make.fun
// or @makefunai and your play code in its own words. This program does the one
// mechanical job the bounty asks of code: it hands the list of those posts,
// POSTS.json, to the grader, byte for byte, and exits 0. Nothing it writes is
// scored — the house reads POSTS.json from the repository and the posts from X.
//
// How it finds its files: the repository directory is taken from this script's
// own location (import.meta.url), never from the current working directory, so
// the program behaves the same no matter where it is started from. The two
// environment variables below only override that for local runs and for the
// grader's sandbox layout:
//   MAKEFUN_BOT_DIR     — where POSTS.json lives (default: this script's folder)
//   MAKEFUN_OUTPUT_DIR  — where the copy goes (default: /output)
//
// Local run, the way the kit documents it:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// Afterwards out/POSTS.json is byte-identical to POSTS.json in this repo.
//
// The output directory itself is never removed: on the grader it is a mount
// point, and deleting it fails. Only its previous contents are cleared, one
// entry at a time, before the fresh copy is written.

import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? SCRIPT_DIR;
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

// Read the list exactly as the repository holds it, and check its shape.
let raw: Buffer;
try {
  raw = readFileSync(join(BOT_DIR, 'POSTS.json'));
} catch (err) {
  fail(`could not read POSTS.json from ${BOT_DIR}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString('utf8'));
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${(err as Error).message}`);
}

if (
  typeof parsed !== 'object' ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts)
) {
  fail('POSTS.json must be an object with a "posts" array, e.g. {"posts": [...]}');
}
const posts = (parsed as { posts: unknown[] }).posts;
if (posts.length < 1 || posts.length > 4) {
  fail(`POSTS.json must name 1 to 4 posts, found ${posts.length}`);
}
for (const entry of posts) {
  if (typeof entry !== 'string' || entry.length === 0) {
    fail('every entry in POSTS.json "posts" must be a non-empty string address');
  }
}

// Create the output directory (and any missing parents); never delete it.
try {
  mkdirSync(OUTPUT_DIR, { recursive: true });
} catch (err) {
  fail(`could not create ${OUTPUT_DIR}: ${(err as Error).message}`);
}

// Clear only what is already inside the output directory, one entry at a time.
for (const name of readdirSync(OUTPUT_DIR)) {
  rmSync(join(OUTPUT_DIR, name), { recursive: true, force: true });
}

// Write the copy, byte for byte, so the grader reads exactly the list in the repo.
let writtenPath: string;
try {
  writtenPath = join(OUTPUT_DIR, 'POSTS.json');
  writeFileSync(writtenPath, raw);
} catch (err) {
  fail(`could not write POSTS.json to ${OUTPUT_DIR}: ${(err as Error).message}`);
}

// Read the copy back and prove it matches the source byte for byte: the
// grader runs this program twice and requires identical bytes both times, so
// a silent short write here must fail loudly instead of passing quietly.
let written: Buffer;
try {
  written = readFileSync(writtenPath);
} catch (err) {
  fail(`could not read back ${writtenPath}: ${(err as Error).message}`);
}
if (!written.equals(raw)) {
  fail(`${writtenPath} does not match POSTS.json byte for byte after writing`);
}
