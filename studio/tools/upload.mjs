#!/usr/bin/env node
// Makes the small, still silent, AV1 version of a checked render and adds it to report.md and report.json.
//   node upload.mjs <video.mp4> [--threads N] [--minutes N | --until <unix seconds>] [--preset N] [--keep] [--retry N:M]      (time for the whole step, normally 9 minutes)
// A quarter of the video is encoded first. That tells which quality (crf 26 to 50) fits the size limit with room for the sound, and how fast
// this computer is; the encoder uses preset 8, or 10 when time is short. Then one full pass, a second only if it is
// still too big. The result must match the render (SSIM).
// --preset N: a slower, better encoder (4, 3); then it looks for the best quality that fits. --keep: a result just under the wanted SSIM is kept and marked.
// --retry 4:40: when the usual encoding is too big or too far from the render, once more with preset 4 and 40 minutes; that result is kept as with --keep.
// --sound 256: leaves room for 256 kb/s sound instead of 192 (for songs that need it).
// A problem here never spoils the render itself: it is reported as a warning and the job goes on.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { FPS } from './lib/timing.mjs';

const args = process.argv.slice(2), video = path.resolve(args[0] || ''), opt = (n) => { const i = args.indexOf(n); return i < 0 ? null : args[i + 1]; }, lp = opt('--threads');
let until = opt('--until') ? Number(opt('--until')) * 1000 : Date.now() + Number(opt('--minutes') || 9) * 60e3;
const left = () => (until - Date.now()) / 1000;
const dir = path.dirname(video), repFile = path.join(dir, 'report.json'), mdFile = path.join(dir, 'report.md');
if (!args[0] || !fs.existsSync(video) || !fs.existsSync(repFile)) { console.error('usage: upload.mjs <video.mp4>   (after check.mjs)'); process.exit(2); }
const rep = JSON.parse(fs.readFileSync(repFile, 'utf8')), out = video.replace(/\.mp4$/, '_av1.mp4');
const TOTAL = 9.8e6, SOUND = Math.round((Number(opt('--sound')) || 192) * 134.375), MIN_SSIM = 0.99;   // bytes in all, bytes of sound per second (192 kb/s and its index: 25800)
const limit = Math.floor(Math.min(8.8e6, TOTAL - rep.frames / FPS * SOUND));
const run = (cmd, a, secs = left()) => spawnSync(cmd, a, { encoding: 'utf8', maxBuffer: 1 << 28, timeout: Math.round(Math.max(1, secs) * 1000), killSignal: 'SIGKILL', env: { ...process.env, SVT_LOG: '1' } });
const kb = (n) => (n / 1e6).toFixed(2) + ' MB';
let slow = Number(opt('--preset')) || 0, keep = args.includes('--keep');
let PRESETS = slow ? [[slow, 1, 1]] : [[8, 1, 1], [10, 0.55, 1.1]];     // preset, time and size compared with preset 8 (rough)
const stepUp = (crf, tooBig) => Math.min(50, crf + Math.max(1, Math.ceil(Math.log(tooBig) / 0.066)));   // one crf step is worth about 6.5% of the size
const encode = (file, preset, crf, vf, secs) => run('ffmpeg', ['-v', 'error', '-y', '-i', video, '-map', '0:v:0', '-an', ...vf, '-c:v', 'libsvtav1', '-preset', String(preset), '-crf', String(crf), '-g', '60', ...(lp ? ['-svtav1-params', `lp=${lp}`] : []),
  '-pix_fmt', 'yuv420p', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-color_range', 'tv', '-movflags', '+faststart', file], secs);
const packets = (f) => JSON.parse(run('ffprobe', ['-v', 'error', '-count_packets', '-show_streams', '-of', 'json', f]).stdout || '{"streams":[]}').streams;

function make() {
  if (!/libsvtav1/.test(run('ffmpeg', ['-hide_banner', '-encoders']).stdout || '')) return { why: 'this ffmpeg has no SVT-AV1' };
  // 1. the sample: 2 seconds out of every 8
  const sample = out.replace(/\.mp4$/, '_sample.mp4'), t = Date.now(), first = encode(sample, PRESETS[0][0], 26, ['-vf', "select='lt(mod(n,240),60)',setpts=N/30/TB"], left() * 0.35);
  let crf = 35, pick = PRESETS.at(-1), full = Infinity, size, last;
  if (first.status === 0) {
    const part = Number(packets(sample)[0]?.nb_read_packets) / rep.frames, guess = fs.statSync(sample).size / part * 0.95; full = (Date.now() - t) / 1000 / part;
    pick = PRESETS.find(([, time]) => full * time <= 0.6 * (left() - 30)) || PRESETS.at(-1);
    crf = guess * pick[2] <= limit * 0.97 ? 26 : stepUp(26, guess * pick[2] / (limit * 0.97));
    console.log(`sample: about ${kb(guess)} at crf 26 and ${Math.round(full)} s at preset ${PRESETS[0][0]} for the whole video, ${Math.round(left())} s left -> preset ${pick[0]}, crf ${crf}`);
  } else if (first.error?.code !== 'ETIMEDOUT') return { why: 'encoding failed: ' + String(first.stderr || first.error || '').trim().split('\n').pop() };
  fs.rmSync(sample, { force: true });
  // 2. the whole video
  const tried = new Set(), good = out.replace(/\.mp4$/, '_good.mp4'); let best = null;
  for (let n = 1; ; n++) {
    const s0 = Date.now(), r = encode(out, pick[0], crf, []);
    if (r.error?.code === 'ETIMEDOUT' && best) break;
    if (r.error?.code === 'ETIMEDOUT') return { why: `no time left (try ${n}, preset ${pick[0]}, crf ${crf})` };
    if (r.status !== 0) return { why: 'encoding failed: ' + String(r.stderr || r.error || '').trim().split('\n').pop() };
    last = (Date.now() - s0) / 1000; size = fs.statSync(out).size; console.log(`preset ${pick[0]}, crf ${crf}: ${kb(size)} (limit ${kb(limit)}), ${Math.round(last)} s`);
    tried.add(crf);
    if (slow && size <= limit) {                                // room left: a better quality, as long as there is time
      if (!best || crf < best.crf) { best = { crf, size }; fs.copyFileSync(out, good); }
      const next = crf - Math.max(1, Math.floor(Math.log(limit / size) / 0.066)); if (tried.has(next) || next < 18 || last * 1.2 > left() - 60) break;
      crf = next; continue;
    }
    if (slow && best) { if (crf + 1 < best.crf && !tried.has(crf + 1) && last * 1.2 < left() - 60) { crf += 1; continue; } break; }
    if (size <= limit || crf >= 50) break;
    crf = stepUp(crf, size / (limit * 0.97)); if (last > left() - 30) pick = PRESETS.at(-1);
  }
  if (best) { fs.renameSync(good, out); ({ crf, size } = best); } fs.rmSync(good, { force: true });
  if (size > limit) return { why: `still ${kb(size)} at crf ${crf}, the limit is ${kb(limit)}` };
  const p = packets(out);
  const frames = Number(p[0]?.nb_read_packets);
  if (p.length !== 1 || p[0].codec_name !== 'av1') return { why: 'the file is not one silent AV1 picture track' };
  if (frames !== rep.frames) return { why: `${frames} frames, expected ${rep.frames}` };
  const s = run('ffmpeg', ['-v', 'error', '-i', out, '-i', video, '-lavfi', '[0:v][1:v]ssim=stats_file=-', '-an', '-f', 'null', '-']);
  const all = [...String(s.stdout).matchAll(/All:([\d.]+)/g)].map((m) => +m[1]);
  if (all.length !== frames) return { why: 'the comparison with the render did not finish' };
  const mean = +(all.reduce((a, b) => a + b, 0) / all.length).toFixed(4), low = Math.min(...all);
  if (mean < MIN_SSIM && !keep) return { why: `SSIM ${mean}, wanted at least ${MIN_SSIM}` };
  return { file: path.basename(out), bytes: size, limit_bytes: limit, preset: pick[0], crf, frames, ...(mean < MIN_SSIM ? { under: MIN_SSIM } : {}), ssim: mean, ssim_lowest: low, sha256: crypto.createHash('sha256').update(fs.readFileSync(out)).digest('hex') };
}
const t0 = Date.now(); let up = make(), first = '';
const again = /^(\d+):(\d+)$/.exec(opt('--retry') || '');
if (again && !slow && /^(SSIM|still|no time)/.test(up.why || '')) {
  first = up.why; console.log(`usual encoding: ${first}; once more with preset ${again[1]}`);
  slow = +again[1]; keep = true; PRESETS = [[slow, 1, 1]]; until = Date.now() + again[2] * 60e3; up = make();
}
const secs = Math.round((Date.now() - t0) / 1000);
if (up.why) fs.rmSync(out, { force: true });
const row = { level: up.why || up.under ? 'WARN' : 'PASS', name: 'upload version', value: up.why ? 'FAILED, not made: ' + up.why : `AV1 preset ${up.preset}, crf ${up.crf}, ${kb(up.bytes)}, SSIM ${up.ssim} (lowest ${up.ssim_lowest}), ${secs} s${up.under ? `; under the wanted ${up.under}, look at it` : ''}${first ? ` (second try, the first: ${first})` : ''}` };
rep.checks.push(row); rep.upload = up.why ? null : up;
fs.writeFileSync(repFile, JSON.stringify(rep, null, 2));
fs.appendFileSync(mdFile, `| ${row.level} | ${row.name} | ${row.value.replace(/\|/g, '/')} |\n`);
console.log(`${row.level}  ${row.name}: ${row.value}`);
