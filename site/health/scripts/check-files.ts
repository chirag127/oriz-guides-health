// Cloudflare Workers Free allows 20,000 asset files per version. CI fails above 19,000 to keep headroom.
// Usage: node scripts/check-files.ts [outDir]   (default: out)
import { existsSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const LIMIT = 19_000;
const out = resolve(process.cwd(), process.argv[2] ?? 'out');

if (!existsSync(out)) {
  console.error(`Missing ${out}. Run pnpm build first.`);
  process.exit(1);
}

function count(dir: string): number {
  let total = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    total += entry.isDirectory() ? count(join(dir, entry.name)) : 1;
  }
  return total;
}

const files = count(out);
if (files > LIMIT) {
  console.error(
    `File count FAILED: ${files} files in out/ (limit ${LIMIT}). Split the hub or cut output files.`,
  );
  process.exit(1);
}
console.log(`File count OK: ${files} files in out/ (limit ${LIMIT}).`);
