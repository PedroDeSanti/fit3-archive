/**
 * Writes manifest.json: every archived file with its size and sha256, so a copy fetched from any
 * mirror can be checked against this one. Usage: node scripts/manifest.mjs
 */
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = join(import.meta.dirname, '..');
const ARCHIVED = ['stock', 'firmware', 'fonts'];

const filesUnder = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? filesUnder(join(dir, entry.name)) : [join(dir, entry.name)]
  );

const files = ARCHIVED.flatMap((dir) => filesUnder(join(ROOT, dir)))
  .map((path) => ({
    path: relative(ROOT, path),
    size: statSync(path).size,
    sha256: createHash('sha256').update(readFileSync(path)).digest('hex'),
  }))
  .sort((a, b) => a.path.localeCompare(b.path));

writeFileSync(join(ROOT, 'manifest.json'), `${JSON.stringify({ version: 1, files }, null, 2)}\n`);
console.log(`${files.length} files in manifest.json`);
