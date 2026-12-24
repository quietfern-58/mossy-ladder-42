#!/usr/bin/env node
// Makes the small, still silent, AV1 version of a checked render and adds it to report.md and report.json.
//   node upload.mjs <video.mp4> [--threads N] [--minutes N]      (minutes: limit for the whole step, normally 5)
// The quality steps down (crf 26, 29, 32 ... at most 50) until the file leaves room for the sound under the size limit;
// steps that would clearly still be too big are skipped. The result must still match the render (SSIM).
// A problem here never spoils the render itself: it is reported as a warning and the job goes on.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { FPS } from './lib/timing.mjs';

const args = process.argv.slice(2), video = path.resolve(args[0] || ''), opt = (n) => { const i = args.indexOf(n); return i < 0 ? null : args[i + 1]; }, lp = opt('--threads'), minutes = Number(opt('--minutes') || 5), until = Date.now() + minutes * 60e3;
const dir = path.dirname(video), repFile = path.join(dir, 'report.json'), mdFile = path.join(dir, 'report.md');
if (!args[0] || !fs.existsSync(video) || !fs.existsSync(repFile)) { console.error('usage: upload.mjs <video.mp4>   (after check.mjs)'); process.exit(2); }
const rep = JSON.parse(fs.readFileSync(repFile, 'utf8')), out = video.replace(/\.mp4$/, '_av1.mp4');
const TOTAL = 9.8e6, SOUND = 25800, MIN_SSIM = 0.99;            // bytes in all, bytes of sound per second (192 kb/s and its index)
const limit = Math.floor(Math.min(8.8e6, TOTAL - rep.frames / FPS * SOUND));
const run = (cmd, a) => spawnSync(cmd, a, { encoding: 'utf8', maxBuffer: 1 << 28, timeout: Math.max(1000, until - Date.now()), killSignal: 'SIGKILL', env: { ...process.env, SVT_LOG: '1' } });
const kb = (n) => (n / 1e6).toFixed(2) + ' MB';

function make() {
  if (!/libsvtav1/.test(run('ffmpeg', ['-hide_banner', '-encoders']).stdout || '')) return { why: 'this ffmpeg has no SVT-AV1' };
  let crf = 26, size;
  for (;;) {
    const r = run('ffmpeg', ['-v', 'error', '-y', '-i', video, '-map', '0:v:0', '-an', '-c:v', 'libsvtav1', '-preset', '6', '-crf', String(crf), '-g', '60', ...(lp ? ['-svtav1-params', `lp=${lp}`] : []),
      '-pix_fmt', 'yuv420p', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-color_range', 'tv', '-movflags', '+faststart', out]);
    if (r.error?.code === 'ETIMEDOUT') return { why: `it took longer than ${minutes} minutes` };
    if (r.status !== 0) return { why: 'encoding failed: ' + String(r.stderr || r.error || '').trim().split('\n').pop() };
    size = fs.statSync(out).size; console.log(`crf ${crf}: ${kb(size)} (limit ${kb(limit)})`);
    if (size <= limit || crf >= 50) break;
    crf = Math.min(50, crf + 3 * Math.max(1, Math.floor(Math.log(size / limit) / 0.18)));   // three crf steps are worth about 16% of the size
  }
  if (size > limit) return { why: `still ${kb(size)} at crf ${crf}, the limit is ${kb(limit)}` };
  const p = JSON.parse(run('ffprobe', ['-v', 'error', '-count_packets', '-show_streams', '-of', 'json', out]).stdout || '{"streams":[]}').streams;
  const frames = Number(p[0]?.nb_read_packets);
  if (p.length !== 1 || p[0].codec_name !== 'av1') return { why: 'the file is not one silent AV1 picture track' };
  if (frames !== rep.frames) return { why: `${frames} frames, expected ${rep.frames}` };
  const s = run('ffmpeg', ['-v', 'error', '-i', out, '-i', video, '-lavfi', '[0:v][1:v]ssim=stats_file=-', '-an', '-f', 'null', '-']);
  const all = [...String(s.stdout).matchAll(/All:([\d.]+)/g)].map((m) => +m[1]);
  if (all.length !== frames) return { why: 'the comparison with the render did not finish' };
  const mean = +(all.reduce((a, b) => a + b, 0) / all.length).toFixed(4), low = Math.min(...all);
  if (mean < MIN_SSIM) return { why: `SSIM ${mean}, wanted at least ${MIN_SSIM}` };
  return { file: path.basename(out), bytes: size, limit_bytes: limit, crf, frames, ssim: mean, ssim_lowest: low, sha256: crypto.createHash('sha256').update(fs.readFileSync(out)).digest('hex') };
}
const t0 = Date.now(), up = make(), secs = Math.round((Date.now() - t0) / 1000);
if (up.why) fs.rmSync(out, { force: true });
const row = { level: up.why ? 'WARN' : 'PASS', name: 'upload version', value: up.why ? 'FAILED, not made: ' + up.why : `AV1 crf ${up.crf}, ${kb(up.bytes)}, SSIM ${up.ssim} (lowest ${up.ssim_lowest}), ${secs} s` };
rep.checks.push(row); rep.upload = up.why ? null : up;
fs.writeFileSync(repFile, JSON.stringify(rep, null, 2));
fs.appendFileSync(mdFile, `| ${row.level} | ${row.name} | ${row.value.replace(/\|/g, '/')} |\n`);
console.log(`${row.level}  ${row.name}: ${row.value}`);
