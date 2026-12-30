import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const html = await readFile(path.join(dist, 'index.html'), 'utf8');
const config = JSON.parse(await readFile(path.join(root, 'capacitor.config.json'), 'utf8'));
const checks = [];
function check(name, ok, detail = '') { checks.push({ name, ok: Boolean(ok), detail }); }
check('Android package id retained', config.appId === 'com.gossaigaonbazar.admin', config.appId);
check('App name retained', config.appName === 'GB Admin', config.appName);
check('HTML title retained', html.includes('Gossaigaon Bazar - Master Admin Command Center'), 'index.html title');
const refs = [...html.matchAll(/(?:src|href)="([^"]+\\.(?:js|css))"/g)].map(m => m[1]);
check('HTML contains JS/CSS entry assets', refs.length >= 2, refs.join(', '));
for (const ref of refs) {
  const file = path.join(dist, ref.replace(/^\\//, ''));
  try { const s = await stat(file); check('Asset exists: ' + ref, s.isFile() && s.size > 0, s.size + ' bytes'); }
  catch { check('Asset exists: ' + ref, false, 'missing'); }
}
const jsFiles = [];
for (const ref of refs.filter(x => x.endsWith('.js'))) {
  try { jsFiles.push(await readFile(path.join(dist, ref.replace(/^\\//, '')), 'utf8')); } catch {}
}
check('Known API base retained', jsFiles.join('\\n').includes('https://chutki-api.nurhussainpramanik15.workers.dev'), 'Cloudflare Worker base URL');
let failures = 0;
for (const c of checks) {
  console.log((c.ok ? 'PASS  ' : 'FAIL  ') + c.name + (c.detail ? ' — ' + c.detail : ''));
  if (!c.ok) failures++;
}
console.log((checks.length - failures) + '/' + checks.length + ' checks passed.');
if (failures) process.exit(1);
