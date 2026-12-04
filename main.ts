// Boost make.fun's newest posts on X — entry program (Node 22, standard library only).
// It copies POSTS.json from the repository root to /output/POSTS.json and exits 0.
// The entry itself is the posts on X: up to 4 posts from one public account, each one
// quoting or replying directly to a different post of @makefunai's pool, with make.fun
// or @makefunai and the play code in each post's own words. The house reads POSTS.json
// from the repository and the posts' counts from X; nothing this program writes is scored.
//
// Outside the grader, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Guard: POSTS.json must be the list form {"posts": [...]} holding 1-4 post addresses
// of the shape https://x.com/<handle>/status/<id>. Anything else is refused by the
// house before grading, so fail loudly here instead of copying a bad file through.
const POST_URL = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;
let posts: unknown;
try {
  posts = JSON.parse(readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8'));
} catch (err) {
  console.error(`POSTS.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
const list = (posts as { posts?: unknown }).posts;
if (!Array.isArray(list) || list.length < 1 || list.length > 4 || !list.every((u) => typeof u === 'string' && POST_URL.test(u))) {
  console.error('POSTS.json must be {"posts": [...]} with 1-4 https://x.com/<handle>/status/<id> addresses.');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
