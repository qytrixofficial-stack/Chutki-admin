import { cp, mkdir, rm, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'web');
const output = path.join(root, 'dist');
try {
  const sourceStat = await stat(path.join(source, 'index.html'));
  if (!sourceStat.isFile()) throw new Error('web/index.html is not a file');
} catch {
  throw new Error('Recovered frontend is incomplete: web/index.html is missing. Import web assets from the recovery archive first.');
}
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(source, output, { recursive: true });
console.log('Copied recovered web build to dist.');
