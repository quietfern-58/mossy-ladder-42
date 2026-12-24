#!/usr/bin/env node
// Reads the workflow inputs, checks them, validates every scene, and writes the job list. Nothing renders when a scene fails.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HERE, '..', '..');
const die = (m) => { console.error(m); process.exit(1); };
const list = (v) => [...new Set(String(v || '').split(/[\s,]+/).filter(Boolean))];
const sheets = list(process.env.SHEETS), workers = list(process.env.WORKERS || '4');
const atOnce = String(process.env.AT_ONCE || '12').trim(), seconds = String(process.env.SECONDS_ONLY || '').trim();
if (!sheets.length) die('sheets: type at least one scene name');
if (!/^\d{1,2}$/.test(atOnce) || +atOnce < 1 || +atOnce > 15) die('at_once: a whole number from 1 to 15');
if (seconds && !/^[1-9]\d?$/.test(seconds)) die('seconds: a whole number from 1 to 99');
for (const w of workers) if (!/^[1-8]$/.test(w)) die('workers: numbers from 1 to 8');
let bad = 0;
for (const s of sheets) {
  const f = path.join(ROOT, 'sheets', s + '.json');
  if (!/^[a-z0-9_]+$/.test(s) || !fs.existsSync(f)) { console.error(`${s}: not found in sheets/`); bad++; continue; }
  if (JSON.parse(fs.readFileSync(f, 'utf8')).id !== s) { console.error(`${s}: the id inside the file is different`); bad++; continue; }
  if (spawnSync(process.execPath, [path.join(HERE, 'validate.mjs'), '--sheet', f], { stdio: 'inherit' }).status) bad++;
}
if (bad) die(`${bad} scene(s) are not ready, nothing was rendered`);
const include = sheets.flatMap((sheet) => workers.map((w) => ({ sheet, workers: w, seconds })));
if (include.length > 256) die('too many jobs for one run (at most 256)');
const out = `matrix=${JSON.stringify(include)}\nat_once=${+atOnce}\n`;
if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, out);
console.log(`\n${include.length} job(s), at most ${+atOnce} at the same time\n${out}`);
