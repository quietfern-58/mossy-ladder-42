#!/usr/bin/env node
// Reads the workflow inputs, checks them, validates every scene, and writes the job list. Nothing renders when a scene fails.
// Two places are kept free for still pictures (stills.yml).
// Several runs may go at once: each takes only the job places that earlier runs leave free, so all runs together stay within MAX jobs.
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

const MAX = 12, repo = process.env.GITHUB_REPOSITORY, self = Number(process.env.GITHUB_RUN_ID), base = process.env.GITHUB_API_URL || 'https://api.github.com';
const pause = Number(process.env.POLL_SECONDS || 15) * 1000, wait = () => new Promise((r) => setTimeout(r, pause));
async function api(url) {
  const r = await fetch(`${base}/repos/${repo}/actions/${url}`, { headers: { authorization: `Bearer ${process.env.GH_TOKEN}`, accept: 'application/vnd.github+json' }, signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error(`GitHub answered ${r.status}`);
  return r.json();
}
/** Places taken by earlier runs, or null while one of them is still planning (its jobs are not listed yet). */
async function taken() {
  const runs = (await api('workflows/render.yml/runs?per_page=50')).workflow_runs.filter((r) => r.status !== 'completed' && r.id < self);
  let n = 0;
  for (const r of runs) {
    const jobs = (await api(`runs/${r.id}/jobs?per_page=100`)).jobs, plan = jobs.find((j) => j.name === 'plan');
    if (!plan || plan.status !== 'completed') return null;
    if (plan.conclusion === 'success' && jobs.length === 1) return null;        // planned a moment ago
    n += jobs.filter((j) => j.status !== 'completed').length;
  }
  return n;
}
const want = Math.min(+atOnce, MAX), need = Math.min(want, include.length);
let places = want;
if (process.env.GH_TOKEN && repo && self) {
  for (let errors = 0; ;) {
    let n = null; try { n = await taken(); errors = 0; } catch (e) { console.log('cannot see the other runs: ' + e.message); if (++errors >= 8) die('GitHub does not tell how many jobs are running, so nothing was started. Try again.'); }
    const free = n === null ? 0 : MAX - n;
    if (free >= Math.min(need, 3)) { places = Math.min(want, free); console.log(`${n} job(s) of earlier runs are going, this run may use ${places}`); break; }
    console.log(n === null ? 'waiting for an earlier run to be planned' : `waiting: earlier runs use ${n} of ${MAX} places`); await wait();
  }
}
const out = `matrix=${JSON.stringify(include)}\nat_once=${places}\n`;
if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, out);
console.log(`\n${include.length} job(s), at most ${places} at the same time\n${out}`);
