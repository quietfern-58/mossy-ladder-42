#!/usr/bin/env node
// Which heads and name labels leave the picture, and when? Plays a built scene in a hidden browser and measures the real figures.
//   node studio/tools/heads.mjs <build folder> <output folder>
// heads.txt:      every head whose centre is outside (OUT), head cut by more than a third (CUT) or cut name (NAME), for 4 frames or more.
// heads_half.txt: only half-cut heads and names, for 0.4 s or more (somebody fully out of the picture is on purpose).
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..'), [root, out] = process.argv.slice(2).map((p) => path.resolve(p));
const pp = createRequire(path.join(ROOT, 'package.json'))('puppeteer-core');
const find = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) { const f = find(p); if (f) return f; } else if (/^chrome-headless-shell(\.exe)?$/.test(e.name)) return p; } return null; };
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f, (e, b) => { if (e || !f.startsWith(root)) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': TYPE[path.extname(f)] || 'application/octet-stream' }); r.end(b); } }); });
await new Promise((ok) => srv.listen(0, '127.0.0.1', ok));
const br = await pp.launch({ executablePath: find(path.join(os.homedir(), '.cache/hyperframes/chrome')), headless: true, args: ['--no-sandbox'], protocolTimeout: 300000 }), pg = await br.newPage();
await pg.setViewport({ width: 1080, height: 1920 }); await pg.evaluateOnNewDocument(() => { window.__timelines = window.__timelines || {}; });
await pg.goto(`http://127.0.0.1:${srv.address().port}/index.html`, { waitUntil: 'domcontentloaded', timeout: 120000 });
await pg.waitForFunction(() => window.__timelines && window.__timelines.main && window.P3_DATA, { timeout: 120000 }); await new Promise((ok) => setTimeout(ok, 1500));
const info = await pg.evaluate(() => {
  const op = (e) => { const v = e.style.opacity || e.getAttribute('opacity'); return v === '' || v == null ? 1 : +v; };
  const seen = (e) => { for (; e && e.nodeType === 1 && e !== document.body; e = e.parentNode) if (op(e) < 0.3 || e.style.visibility === 'hidden') return false; return true; };
  const ch = [...document.querySelectorAll('g.char')].map((g) => ({ id: g.id.replace('char-', ''), g, h: [...g.querySelectorAll('g')].find((n) => n._p3j === 'head') })).filter((c) => c.h);
  const lab = [...document.querySelectorAll('#labels *')].filter((e) => !e.children.length && e.textContent.trim()), tl = window.__timelines.main, R = Math.round;
  window.__at = (f) => { tl.time(Math.max(0.002, f / 30), true); const o = [];          // [what, [position], half cut only]
    for (const c of ch) { if (!seen(c.g)) continue; const m = c.h.getScreenCTM(); if (!m) continue; const x = m.c * -29 + m.e, y = m.d * -29 + m.f, r = 29 * Math.hypot(m.a, m.b), d = Math.max(-x, x - 1080, -y, y - 1920); if (d > 0 && d < 900) o.push(['OUT  ' + c.id, [R(x), R(y)], d < r]); else if (d <= 0 && d > -r / 3) o.push(['CUT  ' + c.id, [R(x), R(y)], true]); }
    for (const e of lab) { if (!seen(e)) continue; const g = document.createRange(); g.selectNodeContents(e); const b = g.getBoundingClientRect(), d = Math.max(-b.left, b.right - 1080, -b.top, b.bottom - 1920); if (b.width && d > 8 && d < 900) o.push(['NAME ' + e.textContent.trim(), [R(b.left), R(b.right)], d < b.width - 8]); }
    return o; };
  return { N: window.P3_DATA.timing.totalFrames, chars: ch.length, labels: lab.length };
});
const all = {}, half = {};
for (let a = 0; a < info.N; a += 60) for (const [k, f, v, h] of await pg.evaluate((x, y) => { const r = []; for (let f = x; f < y; f += 2) for (const [k, v, h] of window.__at(f)) r.push([k, f, v, h]); return r; }, a, Math.min(info.N, a + 60))) { (all[k] ||= []).push([f, v]); if (h) (half[k] ||= []).push([f, v]); }
await br.close(); srv.close();
function report(res, min, name) {
  const lines = [];
  for (const [k, v] of Object.entries(res)) { let a = 0; for (let i = 1; i <= v.length; i++) if (i === v.length || v[i][0] - v[i - 1][0] > 2) { const n = v[i - 1][0] - v[a][0] + 2; if (n >= min) lines.push([v[a][0], `  ${k.padEnd(18)} ${(v[a][0] / 30).toFixed(2)}-${((v[i - 1][0] + 2) / 30).toFixed(2)} s  (${n} frames)  at ${v[(a + i - 1) >> 1][1]}`]); a = i; } }
  const text = [`${info.chars} figures, ${info.labels} labels, ${info.N} frames, ${lines.length} moments`, ...lines.sort((p, q) => p[0] - q[0]).map((l) => l[1])].join('\n') + '\n'; fs.writeFileSync(path.join(out, name), text); return text;
}
console.log(report(all, 4, 'heads.txt')); report(half, 12, 'heads_half.txt');
