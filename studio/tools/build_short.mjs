#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { FPS, beatFrames, barFrames, totalFrames, sections } from "./lib/timing.mjs";
import { resolveSheet } from "./lib/track.mjs";
import { withRenderSlot, watchdog } from "./lib/queue.mjs";
const HERE = path.dirname(fileURLToPath(import.meta.url));
const P3 = path.resolve(HERE, "..");
const ROOT = path.resolve(P3, "..");
const TEMPLATE = path.join(P3, "template");
const SHARED = path.join(ROOT, "assets", "shared");
function arg(name, def) {
  const i = process.argv.indexOf(name);
  return i > 0 ? process.argv[i + 1] ?? true : def;
}
function flag(name) {
  return process.argv.includes(name);
}
function die(msg) {
  console.error("build_short: " + msg);
  process.exit(1);
}
function readJSON(p, def) {
  try {
    return JSON.parse(fs.readFileSync(p, "utf8"));
  } catch (e) {
    if (def !== void 0) return def;
    die(`cannot read ${p}: ${e.message}`);
  }
}
function copy(src, dst) {
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(src, dst);
}
function copyDir(src, dst, filter = () => true) {
  if (!fs.existsSync(src)) return [];
  const out2 = [];
  for (const f of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, f.name), d = path.join(dst, f.name);
    if (f.isDirectory()) out2.push(...copyDir(s, d, filter));
    else if (filter(f.name)) {
      copy(s, d);
      out2.push(d);
    }
  }
  return out2;
}
const sheetPath = process.argv[2];
if (!sheetPath || sheetPath.startsWith("--")) die("usage: build_short.mjs <sheet.json> [--render] [--out dir] [--quality draft|looks|high] [--output file.mp4]");
let sheet = readJSON(path.resolve(sheetPath));
try {
  const r = resolveSheet(sheet, ROOT);
  if (r.profile) {
    sheet = r.sheet;
    console.log(`track profile ${sheet.track.profile}: ${sheet.track.bpm} BPM, offset ${sheet.track.offset_frames} f, ${sheet.track.bars} bars`);
  }
} catch (e) {
  die(e.message);
}
if (sheet.spec !== "p3-beatsheet/1") die(`spec must be "p3-beatsheet/1" (got ${sheet.spec})`);
if (!/^[a-z0-9_]+$/.test(sheet.id || "")) die("id must match [a-z0-9_]+");
const validator = path.join(HERE, "validate.mjs");
if (!flag("--skip-validate") && fs.existsSync(validator)) {
  const r = spawnSync(process.execPath, [validator, "--sheet", path.resolve(sheetPath)], { stdio: "inherit" });
  if (r.status !== 0) die("beat sheet failed validation (fix the errors above, or pass --skip-validate to force)");
}
const out = path.resolve(arg("--out", path.join(P3, "build", sheet.id)));
fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync(out)) {
  try {
    fs.rmSync(path.join(out, f), { recursive: true, force: true });
  } catch (e) {
    console.warn(`build_short: could not remove ${f} (${e.code}); a shell or viewer has it open. Continuing.`);
  }
}
for (const f of ["engine.js", "icons.js"]) if (fs.existsSync(path.join(TEMPLATE, f))) copy(path.join(TEMPLATE, f), path.join(out, f));
copyDir(path.join(TEMPLATE, "fonts"), path.join(out, "fonts"));
copy(path.join(ROOT, "node_modules", "gsap", "dist", "gsap.min.js"), path.join(out, "vendor", "gsap.min.js"));
copyDir(path.join(SHARED, "rigs"), path.join(out, "rigs"), (n) => /\.(js|json)$/.test(n) && !/sheet/i.test(n));
copyDir(path.join(SHARED, "sets"), path.join(out, "sets"), (n) => /\.(js|json)$/.test(n) && !/sheet/i.test(n));
const channel = sheet.channel || "neutral";
const posesData = readJSON(path.join(SHARED, "rigs", "poses.json"), { poses: {}, gaits: {} });
const variants = Object.assign({}, readJSON(path.join(SHARED, "rigs", "variants.json"), {}), readJSON(path.join(ROOT, "assets", channel, "rigs", "variants.json"), {}));
const catalog = readJSON(path.join(SHARED, "sets", "catalog.json"), {});
const extraScripts = [];
const channelProps = {};
const chProps = path.join(ROOT, "assets", channel, "props");
if (fs.existsSync(chProps)) {
  for (const f of fs.readdirSync(chProps).filter((n) => n.endsWith(".js")).sort()) {
    copy(path.join(chProps, f), path.join(out, "channel", "props", f));
    extraScripts.push(`<script src="channel/props/${f}"><\/script>`);
  }
  for (const f of fs.readdirSync(chProps).filter((n) => n.endsWith(".svg")).sort()) channelProps[`${channel}/${f.replace(/\.svg$/, "")}`] = fs.readFileSync(path.join(chProps, f), "utf8");
}
const track = sheet.track || {};
let audioTag = "";
const tot = totalFrames(track);
const durSec = tot / FPS;
const audioFile = track.file || (flag("--preview-audio") ? track.preview_file : null);
if (flag("--preview-audio") && !track.preview_file && !track.file) console.warn("build_short: --preview-audio given but track has no preview_file; rendering silent");
if (audioFile) {
  const src = path.resolve(ROOT, audioFile);
  if (!fs.existsSync(src)) die(`audio file not found: ${audioFile}`);
  const ext = path.extname(src).toLowerCase();
  copy(src, path.join(out, "music" + ext));
  const vol = Math.pow(10, (track.gain_db || 0) / 20).toFixed(3);
  audioTag = `<audio id="music" src="music${ext}" data-start="0" data-duration="${durSec.toFixed(4)}" data-track-index="9" data-volume="${vol}"></audio>`;
}
const P3_VERSION = (() => {
  try {
    return fs.readFileSync(path.join(P3, "VERSION"), "utf8").trim();
  } catch {
    return "dev";
  }
})();
const timing = { fps: FPS, bpm: track.bpm, beatFrames: beatFrames(track.bpm), barFrames: barFrames(track.bpm), offset: track.offset_frames || 0, totalFrames: tot, sections: sections(track) };
const data = { p3_version: P3_VERSION, sheet, poses: posesData.poses || {}, gaits: posesData.gaits || {}, variants, catalog, timing, channelProps };
fs.writeFileSync(path.join(out, "p3data.js"), "/* generated by build_short.mjs, do not edit */\nwindow.P3_DATA = " + JSON.stringify(data) + ";\nif (window.P3Rig && P3Rig.load) {}\n");
let html = fs.readFileSync(path.join(TEMPLATE, "index.html"), "utf8");
html = html.replace("__DURATION__", durSec.toFixed(4)).replace("__AUDIO__", audioTag).replace("__EXTRA_SCRIPTS__", extraScripts.join("\n    ")).replace("<title>P3 Short</title>", `<title>${(sheet.title || sheet.id).replace(/</g, "")}</title>`);
fs.writeFileSync(path.join(out, "index.html"), html);
fs.writeFileSync(path.join(out, "hyperframes.json"), JSON.stringify({ name: sheet.id, generatedBy: "studio/tools/build_short.mjs", p3_version: P3_VERSION }, null, 2));
fs.writeFileSync(path.join(out, "package.json"), JSON.stringify({ name: "p3-" + sheet.id.replace(/_/g, "-"), private: true, version: "1.0.0" }, null, 2));
console.log(`built ${path.relative(ROOT, out)}  [P3 v${P3_VERSION}]  (${tot} frames = ${durSec.toFixed(2)} s @ ${track.bpm} BPM, ${track.bars} bars, bar = ${barFrames(track.bpm).toFixed(2)} f)`);
const hfBin = path.join(ROOT, "node_modules", "hyperframes", "dist", "cli.js");
function hf(args) {
  if (!fs.existsSync(hfBin)) die('HyperFrames CLI missing: run "npm ci"');
  return spawnSync(process.execPath, [hfBin, ...args], { stdio: "inherit", cwd: out });
}
const snap = arg("--snapshot");
if (snap) {
  const r = hf(["snapshot", ".", "--at", String(snap), "--no-end", "-o", path.join(out, "snapshots")]);
  if (r.status !== 0) die("snapshot failed");
}
if (flag("--render")) {
  const outFile = path.resolve(arg("--output", path.join(P3, "renders", `${sheet.id}${flag("--preview-audio") ? "_preview" : ""}.mp4`)));
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  const q = arg("--quality", "looks");
  const args = ["render", ".", "-o", outFile, "-q", q, "-f", "30"];
  if (arg("--end")) args.push("--end", String(arg("--end")));
  const w = arg("--workers");
  if (w) args.push("-w", String(w));
  if (!flag("--no-gpu")) args.push("--gpu");
  if (flag("--browser-gpu")) args.push("--browser-gpu");
  const t0 = Date.now();
  let log = "";
  const job = { id: sheet.id, sheet: path.relative(ROOT, path.resolve(sheetPath)), channel, output: path.relative(ROOT, outFile), requestedBy: process.env.P3_REQUESTED_BY || channel };
  let code;
  try {
    code = await withRenderSlot(job, () => new Promise((res, rej) => {
      const child = spawn(process.execPath, [hfBin, ...args], { cwd: out, stdio: ["ignore", "pipe", "pipe"] });
      const tee = (stream, sink) => stream.on("data", (d) => {
        const t = d.toString();
        log += t;
        if (!/^@hf-progress/m.test(t)) sink.write(t);
      });
      tee(child.stdout, process.stdout);
      tee(child.stderr, process.stderr);
      watchdog(child, { idleMinutes: +arg("--watchdog-min", 8), onKill: (r) => rej(new Error("watchdog: " + r)) });
      child.on("close", (c) => c === 0 ? res(0) : rej(new Error("HyperFrames exit " + c)));
    }));
  } catch (e) {
    die("render failed: " + e.message);
  }
  const wall = (Date.now() - t0) / 1e3;
  if (code !== 0) die("render failed");
  const m = /rendered in (?:(\d+)m )?([\d.]+)s/.exec(log);
  const secs = m ? +(m[1] || 0) * 60 + parseFloat(m[2]) : wall;
  const stages = (/(screenshot|beginframe) capture[^\n]*/.exec(log) || [""])[0].trim();
  console.log(`render time: ${secs.toFixed(1)} s (${(tot / secs).toFixed(2)} fps; wall incl. queue ${wall.toFixed(0)} s) → ${path.relative(ROOT, outFile)}`);
  const logP = path.join(P3, "renders", "render_log.csv");
  fs.mkdirSync(path.dirname(logP), { recursive: true });
  let hdr = "date,id,frames,quality,workers,render_seconds,wall_seconds,stages\n";
  if (fs.existsSync(logP)) {
    const cur = fs.readFileSync(logP, "utf8");
    if (!cur.startsWith("date,id,frames,quality,workers,render_seconds,wall_seconds")) fs.writeFileSync(logP, cur.replace(/^date,id,frames,quality,workers,render_seconds\n/, hdr));
    hdr = "";
  }
  fs.appendFileSync(logP, hdr + `${(/* @__PURE__ */ new Date()).toISOString()},${sheet.id},${tot},${q},${w || "auto"},${secs.toFixed(1)},${wall.toFixed(1)},"${stages.replace(/"/g, "'")}"
`);
}
