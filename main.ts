// Entry program for the make.fun boost-x-daily-20261204-0800 bounty (Node 22, standard library only).
// It reads POSTS.json from the repository root, checks it is the {"posts": [...]} list form the
// house expects, and copies it byte for byte to /output/POSTS.json, then exits 0. Nothing this
// program writes is scored: the house reads POSTS.json from the repository and the posts
// themselves from X. The posts are the entry: up to 4 of your own posts on X, each quoting or
// replying directly to a different one of make.fun's newest posts on x.com/makefunai, each in
// words of its own carrying make.fun or @makefunai and your play code, liked by the same account.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const raw = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
const data: unknown = JSON.parse(raw);
if (typeof data !== 'object' || data === null || !Array.isArray((data as { posts?: unknown }).posts)) {
  console.error('POSTS.json must be the list form {"posts": [...]}');
  process.exit(1);
}
const posts = (data as { posts: unknown[] }).posts;
for (const post of posts) {
  if (typeof post !== 'string') {
    console.error(`POSTS.json holds an entry that is no post address: ${String(post)}`);
    process.exit(1);
  }
}
if (posts.length > 4) {
  console.error(`POSTS.json names ${posts.length} posts; the bounty takes at most 4`);
  process.exit(1);
}
// The shape of each address (x.com or twitter.com, /status/<digits>) is the house's to
// judge at the gate; this program only copies, so a placeholder list still runs cleanly.
if (posts.length > 4) {
  console.error(`POSTS.json names ${posts.length} posts; the bounty takes at most 4`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
console.log(`copied POSTS.json (${posts.length} post${posts.length === 1 ? '' : 's'}) to ${OUTPUT_DIR}`);
