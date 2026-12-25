#!/usr/bin/env node
// Still pictures of a scene at given times, without rendering the video.
//   node studio/tools/stills.mjs <scene.json> --times "0.5,3.2,f410,f100-f120,every:0.5,every:0.5:10-20" [--heads] [--out out]
// Times are seconds; f410 is a frame; f100-f120 is every frame between; every:0.5 is one still each half second (:10-20 = only from second 10 to 20).
// --look: also the picture checks of validate.mjs (still frames, heads and names, brightness off the beat), written to look.txt.
// --times none --heads: only the list of heads and names that leave the picture (heads.mjs).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { totalFrames } from './lib/timing.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HERE, '..', '..'), argv = process.argv.slice(2);
const opt = (n, d) => { const i = argv.indexOf(n); return i < 0 ? d : argv[i + 1]; }, die = (m) => { console.error('stills: ' + m); process.exit(1); };
const file = argv[0], out = path.resolve(opt('--out', 'out')), heads = argv.includes('--heads'), look = argv.includes('--look'), t0 = Date.now(), sec = () => ((Date.now() - t0) / 1000).toFixed(0) + ' s';
if (!file || !fs.existsSync(file)) die('scene file not found: ' + file);
const sheet = JSON.parse(fs.readFileSync(file, 'utf8')); if (!/^[a-z0-9_]+$/.test(sheet.id || '')) die('the id must match [a-z0-9_]+');
const N = totalFrames(sheet.track), MAX = 160;

function times(spec) {
  const T = new Set(), add = (t) => { if (t < 0 || t > N / 30) die(`${t} s is outside the scene (0-${(N / 30).toFixed(2)} s)`); T.add(Math.min(+t.toFixed(4), Math.floor((N - 1) / 30 * 1e4) / 1e4)); };
  for (const p of String(spec || '').split(/[,\s]+/).filter(Boolean)) {
    let m; if (p === 'none') continue;
    if ((m = /^every:(\d*\.?\d+)(?::(\d*\.?\d+)-(\d*\.?\d+))?$/.exec(p)) && +m[1] > 0) { const a = +(m[2] ?? 0), b = Math.min(+(m[3] ?? 1e9), (N - 1) / 30); for (let i = 0; a + i * m[1] <= b + 1e-6 && i <= MAX; i++) add(a + i * +m[1]); }
    else if ((m = /^f(\d+)-f?(\d+)$/.exec(p)) && +m[2] >= +m[1]) for (let f = +m[1]; f <= +m[2] && f - m[1] <= MAX; f++) add(f / 30);
    else if ((m = /^f(\d+)$/.exec(p))) add(+m[1] / 30);
    else if (/^\d*\.?\d+$/.test(p)) add(+p);
    else die(`cannot read the time "${p}"`);
  }
  const L = [...T].sort((a, b) => a - b); if (L.length > MAX) die(`${L.length} stills are too many for one job (at most ${MAX})`); return L;
}
const list = times(opt('--times', 'every:0.5')); if (!list.length && !heads && !look) die('no times given');
fs.mkdirSync(out, { recursive: true });
const build = path.join(ROOT, 'studio', 'build', sheet.id);
if (spawnSync(process.execPath, [path.join(HERE, 'build_short.mjs'), file, '--skip-validate'], { stdio: 'inherit' }).status) die('the scene could not be built');

const run = (cmd, args, cwd) => new Promise((ok) => { const c = spawn(cmd, args, { cwd, stdio: ['ignore', 'inherit', 'inherit'] }); c.on('close', ok); c.on('error', () => ok(1)); });
const cli = path.join(ROOT, 'node_modules', 'hyperframes', 'dist', 'cli.js'), work = path.join(ROOT, 'studio', 'build', '_stills');
const key = (t) => String(+t.toFixed(4)), shot = new Map();
async function part(k, L) {                                     // neighbours go to the same browser
  const dir = path.join(work, String(k)); fs.cpSync(build, dir, { recursive: true });
  for (let go = 1; go <= 2; go++) {
    const todo = L.filter((t) => !shot.has(key(t))); if (!todo.length) return;
    const to = path.join(dir, 'shots' + go); await run(process.execPath, [cli, 'snapshot', '.', '--at', todo.map(key).join(','), '--no-end', '-o', to], dir);
    const got = fs.existsSync(to) ? fs.readdirSync(to).filter((f) => /^frame-\d+-.*\.png$/.test(f)).sort((a, b) => parseInt(a.slice(6)) - parseInt(b.slice(6))) : [];
    if (got.length === todo.length) todo.forEach((t, i) => shot.set(key(t), path.join(to, got[i])));
    else console.log(`part ${k}: ${got.length} of ${todo.length} stills${go === 1 ? ', trying again' : ''}`);
  }
}
const P = Math.max(1, Math.min(list.length, Math.max(1, os.cpus().length - (heads ? 1 : 0) - (look ? 1 : 0)))), jobs = [];
for (let k = 0; k < P && list.length; k++) jobs.push(part(k, list.slice(Math.round(k * list.length / P), Math.round((k + 1) * list.length / P))));
let headsFailed = 0; if (heads) jobs.push(run(process.execPath, [path.join(HERE, 'heads.mjs'), build, out], ROOT).then((c) => { headsFailed = c; console.log('heads done, ' + sec()); }));
let lookFailed = 0; if (look) jobs.push(new Promise((ok) => { let s = ''; const c = spawn(process.execPath, [path.join(HERE, 'validate.mjs'), '--sheet', file, '--look'], { cwd: ROOT, stdio: ['ignore', 'pipe', 'inherit'] }); c.stdout.on('data', (d) => (s += d));
  c.on('close', () => { fs.writeFileSync(path.join(out, 'look.txt'), s); console.log(s); lookFailed = !/look\.ending-moves/.test(s) && !/skipped until/.test(s); console.log('picture checks done, ' + sec()); ok(); }); }));   // findings are an answer, not an error
await Promise.all(jobs);

const names = []; list.forEach((t, i) => { const f = shot.get(key(t)); if (!f) return; const n = `frame-${String(i).padStart(2, '0')}-at-${key(t)}s.png`; fs.copyFileSync(f, path.join(out, n)); names.push([n, t]); });
if (names.length) {                                             // one overview picture
  const sharp = createRequire(path.join(ROOT, 'package.json'))('sharp'), W = 270, H = 480, cols = 7, bar = 26, rows = Math.ceil(names.length / cols);
  const tiles = await Promise.all(names.map(async ([n, t], i) => { const x = (i % cols) * (W + 6), y = Math.floor(i / cols) * (H + bar); return [
    { input: await sharp(path.join(out, n)).resize(W, H).png().toBuffer(), left: x, top: y + bar },
    { input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${bar}"><text x="4" y="19" font-family="DejaVu Sans, sans-serif" font-size="17" font-weight="bold" fill="#ffe066">${t.toFixed(2)} s  f${Math.round(t * 30)}</text></svg>`), left: x, top: y }]; }));
  await sharp({ create: { width: cols * (W + 6), height: rows * (H + bar), channels: 3, background: '#181818' } }).composite(tiles.flat()).jpeg({ quality: 86 }).toFile(path.join(out, 'stills.jpg'));
}
console.log(`${names.length} of ${list.length} stills, ${sec()}`);
if (names.length !== list.length || headsFailed || lookFailed) process.exit(1);
