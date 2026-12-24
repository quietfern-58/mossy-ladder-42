#!/usr/bin/env node
// Technical check of a silent render: format, exact length, no sound, black or frozen stretches, plus validate.mjs --render.
// Writes report.md and report.json next to the video. Exit 1 when a check fails.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { FPS, totalFrames } from './lib/timing.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2), opt = (n) => { const i = args.indexOf(n); return i < 0 ? null : args[i + 1]; };
const video = args[0], sheetPath = opt('--sheet'), end = opt('--end');
if (!video || !sheetPath) { console.error('usage: check.mjs <video.mp4> --sheet <sheet.json> [--end seconds]'); process.exit(2); }
const dir = path.dirname(path.resolve(video)), rows = [];
const add = (level, name, value) => rows.push({ level, name, value });
const run = (cmd, a) => spawnSync(cmd, a, { encoding: 'utf8', maxBuffer: 1 << 28 });
const sha = (f) => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const raw = fs.readFileSync(sheetPath), sheet = JSON.parse(raw);
const full = totalFrames(sheet.track), want = end ? Math.min(full, Math.round(+end * FPS)) : full;
let frames = 0;

if (!fs.existsSync(video)) add('FAIL', 'file', 'no video was produced');
else {
  const p = run('ffprobe', ['-v', 'error', '-count_frames', '-show_streams', '-of', 'json', video]);
  const streams = p.status === 0 ? JSON.parse(p.stdout).streams : [], v = streams.find((s) => s.codec_type === 'video');
  if (!v) add('FAIL', 'video', 'cannot be read');
  else {
    frames = Number(v.nb_read_frames);
    const is = (ok, n, t) => add(ok ? 'PASS' : 'FAIL', n, t);
    is(v.width === 1080 && v.height === 1920, 'size', `${v.width}x${v.height}`);
    is(v.r_frame_rate === `${FPS}/1`, 'frame rate', v.r_frame_rate);
    is(end ? Math.abs(frames - want) <= 1 : frames === want, 'frames', `${frames} (expected ${want})`);
    is(v.codec_name === 'h264' && v.pix_fmt === 'yuv420p', 'codec', `${v.codec_name} ${v.pix_fmt}`);
    is(!streams.some((s) => s.codec_type === 'audio'), 'silent', streams.some((s) => s.codec_type === 'audio') ? 'has an audio track' : 'no audio track');
    const f = run('ffmpeg', ['-hide_banner', '-i', video, '-an', '-vf', 'blackdetect=d=0.4:pix_th=0.06,freezedetect=n=0.0005:d=2.5', '-f', 'null', '-']).stderr;
    const T = frames / FPS;
    const black = [...f.matchAll(/black_start:([\d.]+) black_end:([\d.]+)/g)].map((m) => [+m[1], +m[2]]).filter(([, b]) => b < T - 0.1);
    const frozen = [...f.matchAll(/freeze_start: ([\d.]+)/g)].map((m) => +m[1]);
    add(black.length ? 'FAIL' : 'PASS', 'black picture', black.map(([a, b]) => `${a}-${b} s`).join(', ') || 'none before the end');
    add(frozen.length ? 'WARN' : 'PASS', 'frozen picture', frozen.map((a) => `from ${a} s`).join(', ') || 'none over 2.5 s');
    if (!end) {
      const tmp = path.join(dir, 'validate.json');
      run(process.execPath, [path.join(HERE, 'validate.mjs'), '--render', video, '--sheet', sheetPath, '--json', tmp]);
      if (fs.existsSync(tmp)) { for (const r of JSON.parse(fs.readFileSync(tmp, 'utf8')).results) add(r.level, r.name, r.msg || ''); fs.rmSync(tmp); }
      else add('FAIL', 'validate --render', 'did not run');
    }
  }
}
const speed = (() => {
  const f = path.join(HERE, '..', 'renders', 'render_log.csv');
  if (!frames || !fs.existsSync(f)) return null;
  const r = fs.readFileSync(f, 'utf8').trim().split('\n').map((l) => l.split(',')).filter((x) => x[1] === sheet.id).pop();
  return r ? { workers: r[4], render_seconds: +r[5], seconds_per_frame: +(+r[5] / frames).toFixed(3), full_scene_minutes: +(+r[5] / frames * full / 60).toFixed(1) } : null;
})();
if (speed) add('INFO', 'speed', `${speed.workers} workers: ${speed.render_seconds} s for ${frames} frames, about ${speed.full_scene_minutes} min for the whole scene`);
const fails = rows.filter((r) => r.level === 'FAIL').length;
const version = fs.readFileSync(path.join(HERE, '..', 'VERSION'), 'utf8').trim();
fs.writeFileSync(path.join(dir, 'report.json'), JSON.stringify({ sheet: sheet.id, sheet_sha256: crypto.createHash('sha256').update(raw.toString('utf8').replace(/\r\n/g, '\n')).digest('hex'),
  engine: version, partial: !!end, frames, frames_expected: want, speed, video: path.basename(video), video_sha256: fs.existsSync(video) ? sha(video) : null, passed: !fails, checks: rows }, null, 2));
const md = `# ${sheet.id}: ${fails ? `${fails} check(s) failed` : 'all checks passed'}\n\nEngine ${version}, ${frames} frames${end ? ` (first ${end} s only)` : ''}\n\n| | Check | Result |\n|---|---|---|\n${rows.map((r) => `| ${r.level} | ${r.name} | ${String(r.value).replace(/\|/g, '/')} |`).join('\n')}\n`;
fs.writeFileSync(path.join(dir, 'report.md'), md);
console.log(md);
process.exit(fails ? 1 : 0);
