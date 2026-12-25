#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { FPS, W, H, beatFrames, barFrames, frameOf, totalFrames, sections, beatGrid, HIT_KINDS } from "./lib/timing.mjs";
import { resolveSheet } from "./lib/track.mjs";
import { heldCheck } from "./lib/held.mjs";
import { swingWindows, isSwing, isCut } from "./lib/swing.mjs";
import { hideCheck } from "./lib/hide.mjs";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..", "..");
const T = { minSec: 33, maxSec: 43, fadeMin: 4, fadeMax: 14, bpmMin: 84, bpmMax: 96, bpmMinReal: 60, bpmMaxReal: 115, safe: { x0: 80, x1: 1e3, y0: 260, y1: 1480 }, maxBubbles: 2, f0LumaFloor: 10, f0StdFloor: 8, stillMad: 0.03, flashMinAbs: 2, flashSigma: 6, flashStrengthReq: 0.5, decayMin: 8, decayMax: 14, decayResidual: 0.15, lastLuma: 4, audioTol: 0.2 };
const ACTS = ["latch", "count", "count_on", "count_set", "count_freeze", "chapter_card", "still", "eliminate", "slip", "thought", "dim_lane", "move", "pose", "face", "spawn", "remove", "label", "label_off", "relabel", "hit", "camera", "cut", "light", "beam", "bubble", "fx", "accessory", "ring", "glow"];
const GAITS = ["walk", "run", "climb", "push", "none"];
const SPEC = "p3-beatsheet/1";
const B = { scoreboardMaxSec: 55, dropPct: [45, 56], firstElim: [10, 30], lastElim: [82, 92], maxHits: 3, headerWords: 6, questionWords: 6, thoughtWords: 5, tagWords: 2, hudY: [120, 520], openFrames: [4, 9], battleFadeMax: 19, qPct: [0.91, 0.96], f0StdFloorFade: 2, lumaByOpen: 10, lumaByOpenPlus: 2, cardDefaults: { out_frames: 8, text_in: 6, hold_beats: 2, in_frames: 12, linger_frames: 20 }, qWinPre: 3, qWinPost: 45 };
const BATTLE_HITS = ["lane_flash", "invert"];
const ELIM_STYLES = ["drop_walk_off", "collapse", "bury", "drown"];
const MOODS = ["calm", "strain", "win"];
const isBattle = (sh) => sh.format === "scoreboard" || sh.format === "lane_race" || sh.bar_map === "mid_drop";
const maxSecOf = (sh) => sh.format === "scoreboard" ? B.scoreboardMaxSec : T.maxSec;
const parseBB = (v) => {
  const m = /^\s*(\d+)\s*:\s*(\d+(?:\.\d+)?)\s*$/.exec(String(v ?? ""));
  return m ? { bar: +m[1], at: +m[2] } : null;
};
const isLitEnding = (sh) => {
  const p = sh.payoff || {};
  return p.then === "hold" || p.end === "question_card" && p.then !== "black";
};
const args = process.argv.slice(2);
const opt = (n) => {
  const i = args.indexOf("--" + n);
  return i < 0 ? null : args[i + 1] && !args[i + 1].startsWith("--") ? args[i + 1] : true;
};
const results = [];
const add = (level, name, msg) => results.push({ level, name, msg });
const readJson = (p) => JSON.parse(fs.readFileSync(p, "utf8").replace(/^\uFEFF/, ""));
const isNum = (v) => typeof v === "number" && Number.isFinite(v);
const isWhole = (a) => isNum(a) && Math.abs(a - Math.round(a)) < 1e-6;
const words = (s) => String(s).trim().split(/\s+/).filter(Boolean);
function printReport(title) {
  console.log(`
=== ${title} ===`);
  for (const r of results) console.log(`${r.level.padEnd(4)}  ${r.name}${r.msg ? ": " + r.msg : ""}`);
  const c = (l) => results.filter((r) => r.level === l).length;
  console.log(`
Summary: ${c("FAIL")} FAIL, ${c("WARN")} WARN, ${c("PASS")} PASS`);
  const j = opt("json");
  if (typeof j === "string") {
    fs.mkdirSync(path.dirname(path.resolve(j)), { recursive: true });
    fs.writeFileSync(j, JSON.stringify({ title, results }, null, 2));
  }
}
const exitCode = () => results.some((r) => r.level === "FAIL") ? 1 : 0;
function findChannelDir(assetsDir, channel) {
  if (!channel || !fs.existsSync(assetsDir)) return null;
  const hit = fs.readdirSync(assetsDir).find((d) => d.toLowerCase() === String(channel).toLowerCase());
  return hit ? path.join(assetsDir, hit) : null;
}
function loadData(sheet, assetsDir) {
  const d = { assetsDir, rig: null, variantDefs: {}, poses: null, gaits: GAITS, variants: null, propTypes: null, channelDir: findChannelDir(assetsDir, sheet.channel), variantRoles: {} };
  const posesF = path.join(assetsDir, "shared/rigs/poses.json");
  if (fs.existsSync(posesF)) {
    const p = readJson(posesF);
    d.rig = p;
    d.poses = /* @__PURE__ */ new Set([...Object.keys(p.poses || {}), "low", "rear", "leap", "latch", "dangle", "limp", "stretch", "bunch"]);
    if (p.gaits) d.gaits = [.../* @__PURE__ */ new Set([...GAITS, ...Object.keys(p.gaits), "crawl", "feed"])];
  } else add("WARN", "data", `poses.json missing (${posesF}): pose check skipped`);
  const varF = path.join(assetsDir, "shared/rigs/variants.json");
  if (fs.existsSync(varF)) {
    const v = readJson(varF);
    d.variants = new Set(Object.keys(v));
    Object.assign(d.variantDefs, v);
    for (const [k, x] of Object.entries(v)) d.variantRoles[k] = x && x.role;
  } else add("WARN", "data", `shared variants.json missing: variant check skipped`);
  if (d.channelDir) {
    const cv = path.join(d.channelDir, "rigs/variants.json");
    if (fs.existsSync(cv)) {
      const v = readJson(cv);
      d.variants = d.variants || /* @__PURE__ */ new Set();
      Object.assign(d.variantDefs, v);
      for (const [k, x] of Object.entries(v)) {
        d.variants.add(k);
        d.variantRoles[k] = x && x.role;
      }
    }
  }
  const catF = path.join(assetsDir, "shared/sets/catalog.json");
  if (fs.existsSync(catF)) {
    const c = readJson(catF);
    const key = ["propTypes", "prop_types", "props", "types"].find((k) => c[k]) || Object.keys(c).find((k) => /prop/i.test(k));
    const src = key ? c[key] : null;
    if (src) {
      const names = Array.isArray(src) ? src.map((x) => typeof x === "string" ? x : x.type || x.name || x.id) : Object.keys(src);
      d.propTypes = new Set(names.filter(Boolean));
    } else add("WARN", "data", "catalog.json has no recognisable prop-type list: prop type check skipped");
  } else add("WARN", "data", "sets/catalog.json missing: prop type check skipped");
  return d;
}
function channelPropExists(d, type) {
  const m = /^([^/]+)\/(.+)$/.exec(type);
  if (!m || !d.channelDir) return false;
  const dir = path.join(d.channelDir, "props");
  return fs.existsSync(dir) && fs.readdirSync(dir).some((f) => path.parse(f).name === m[2]);
}
function collectHits(sheet) {
  const tr = sheet.track, hits = [];
  for (const b of sheet.bars || []) {
    if (b.hit) hits.push({ bar: b.bar, at: 1, kind: b.hit.kind, strength: isNum(b.hit.strength) ? b.hit.strength : 0.6, src: "bar.hit" });
    for (const a of b.do || []) {
      if (a.act === "hit") hits.push({ bar: b.bar, at: a.at ?? 1, kind: a.kind, strength: isNum(a.strength) ? a.strength : 0.6, src: "act:hit" });
      if (a.act === "remove" && a.fx === "shatter") hits.push({ bar: b.bar, at: a.at ?? 1, kind: "shatter", strength: 0.6, src: "remove:shatter" });
    }
  }
  for (const h of hits) h.frame = frameOf(tr, h.bar, h.at);
  return hits;
}
const ACCEPT_MAX = 3, ACCEPT_FRAMES = 6;
function acceptList(sheet) {
  const list = sheet.accept, errors = [], good = [];
  let count = 0;
  if (list == null) return { ok: () => false, errors };
  if (!Array.isArray(list)) return { ok: () => false, errors: ["accept must be a list"] };
  list.forEach((q, i) => {
    const e = [], w = `accept[${i}]`;
    if (q?.check !== "flash.on-beat") e.push(`${w}: only "flash.on-beat" can be accepted (got "${q?.check}")`);
    if (!Array.isArray(q?.frames) || !q.frames.length || !q.frames.every((f) => Number.isInteger(f) && f > 0)) e.push(`${w}: frames must list the frame numbers`);
    else count += q.frames.length;
    if (!isNum(q?.max) || q.max <= 0 || q.max > ACCEPT_MAX) e.push(`${w}: max must be a number up to ${ACCEPT_MAX.toFixed(1)}`);
    if (e.length) errors.push(...e);
    else good.push(q);
  });
  if (count > ACCEPT_FRAMES) return { ok: () => false, errors: [...errors, `accept lists ${count} frames; the limit is ${ACCEPT_FRAMES} in one Short`] };
  return { ok: (f, d) => good.some((q) => d <= q.max && q.frames.some((x) => Math.abs(x - f) <= 1)), errors };
}
function cameraEvents(sheet) {
  const tr = sheet.track, ev = [];
  for (const b of sheet.bars || []) for (const a of b.do || []) if ((a.act === "camera" || a.act === "cut") && a.to) {
    ev.push({ start: frameOf(tr, b.bar, a.at ?? 1), to: a.to });
  }
  return ev.sort((x, y) => x.start - y.start);
}
function cameraAt(sheet, frame, evs) {
  const wd = sheet.set?.world || [W, H];
  const c = { x: wd[0] / 2, y: wd[1] / 2, zoom: 1, ...sheet.set?.camera || {} };
  for (const e of evs) if (e.start <= frame) {
    for (const k of ["x", "y", "zoom"]) if (isNum(e.to[k])) c[k] = e.to[k];
  }
  return c;
}
const toScreen = (c, x, y) => [540 + (x - c.x) * c.zoom, 960 + (y - c.y) * c.zoom];
function battleEvents(sheet) {
  const tr = sheet.track, bf = beatFrames(tr.bpm), sec = sections(tr), cd = B.cardDefaults;
  const ev = { cards: [], stills: [], elims: [], slips: [], moves: [] };
  for (const b of sheet.bars || []) for (const a of b.do || []) {
    const f = frameOf(tr, b.bar, a.at ?? 1);
    if (a.act === "chapter_card") {
      const textIn = a.text_in ?? cd.text_in, out = a.out_frames ?? cd.out_frames, inF = a.in_frames ?? cd.in_frames, ling = a.linger_frames ?? cd.linger_frames;
      let H2 = f + Math.round((a.hold_beats ?? cd.hold_beats) * bf);
      if (a.release_on === "drop") H2 = frameOf(tr, sec.drop, 1);
      ev.cards.push({ bar: b.bar, out0: f - textIn - out, T: f, H: H2, end: H2 + Math.max(inF, ling) });
    }
    if (a.act === "still" && isNum(a.beats)) ev.stills.push({ bar: b.bar, s: f, e: f + Math.round(a.beats * bf) });
    if (a.act === "eliminate") ev.elims.push({ bar: b.bar, f });
    if (a.act === "slip") ev.slips.push({ bar: b.bar, f });
    if (a.act === "move") ev.moves.push({ bar: b.bar, at: a.at ?? 1, f });
  }
  return ev;
}
function questionWindow(sheet, total) {
  const p = sheet.payoff;
  if (!p || p.end !== "question_card") return null;
  const at = isNum(p.question?.at_pct) ? p.question.at_pct : 0.93, s = Math.round(at * total);
  return [s - B.qWinPre, s + B.qWinPost];
}
function lintSheet(sheet, data) {
  const err = (n, m) => add("FAIL", n, m);
  const warn = (n, m) => add("WARN", n, m);
  if (sheet.spec !== SPEC) err("spec", `expected "${SPEC}", got ${JSON.stringify(sheet.spec)}`);
  else add("PASS", "spec", SPEC);
  const tr = sheet.track;
  if (!tr || !isNum(tr.bpm) || !isNum(tr.bars)) {
    err("track", "track.bpm and track.bars are required numbers");
    return;
  }
  const total = totalFrames(tr), secs = total / FPS;
  const battle = isBattle(sheet), maxSec = maxSecOf(sheet);
  if (secs < T.minSec || secs > maxSec) err("length", `${total} f = ${secs.toFixed(2)} s, outside ${T.minSec}-${maxSec} s${sheet.format === "scoreboard" ? " (scoreboard)" : ""}`);
  else add("PASS", "length", `${total} f = ${secs.toFixed(2)} s`);
  const realTrack = !!(tr.profile || tr.file), bMin = realTrack ? T.bpmMinReal : T.bpmMin, bMax = realTrack ? T.bpmMaxReal : T.bpmMax;
  if (tr.bpm < bMin || tr.bpm > bMax) warn("bpm", `${tr.bpm} outside ${bMin}-${bMax}${realTrack ? " (real track)" : ""}`);
  if (tr.file == null) add("INFO", "track.file", "null: silent render" + (tr.profile ? `` : ""));
  else if (!fs.existsSync(path.resolve(ROOT, tr.file))) warn("track.file", `not found on disk: ${tr.file}`);
  const sec = sections(tr);
  for (const k of ["drop", "break", "outro"]) if (!Number.isInteger(sec[k]) || sec[k] < 1 || sec[k] > tr.bars) err("sections", `${k}=${sec[k]} is not a bar in 1..${tr.bars}`);
  const cast = Array.isArray(sheet.cast) ? sheet.cast : [], props = Array.isArray(sheet.props) ? sheet.props : [];
  const castIds = new Set(cast.map((c) => c.id)), propIds = new Set(props.map((p2) => p2.id)), allIds = /* @__PURE__ */ new Set([...castIds, ...propIds]);
  const lanes = Array.isArray(sheet.set?.lanes) ? sheet.set.lanes : [];
  const laneIds = new Set(lanes.map((l) => l.id));
  if (!cast.length) err("cast", "no cast");
  else if (cast.every((c) => c.hidden)) err("cast", "all cast hidden on frame 0 (frame 0 must show the premise)");
  else add("PASS", "cast.frame0", `${cast.filter((c) => !c.hidden).length}/${cast.length} cast visible on frame 0`);
  for (const c of cast) {
    if (data.variants && !data.variants.has(c.variant)) err("variant", `cast "${c.id}": unknown variant "${c.variant}"`);
    if (data.poses && c.pose && !data.poses.has(c.pose)) err("pose", `cast "${c.id}": unknown start pose "${c.pose}"`);
    if (c.label != null) labelCheck(`cast "${c.id}"`, c.label);
  }
  for (const p2 of props) {
    if (typeof p2.type === "string" && p2.type.includes("/")) {
      if (!channelPropExists(data, p2.type)) err("prop.type", `prop "${p2.id}": channel prop "${p2.type}" has no file in assets/<channel>/props/`);
    } else if (data.propTypes && !data.propTypes.has(p2.type)) err("prop.type", `prop "${p2.id}": unknown type "${p2.type}"`);
    if (p2.label != null) labelCheck(`prop "${p2.id}"`, p2.label);
  }
  function labelCheck(where, text) {
    if (words(text).length > 2) err("label", `${where}: "${text}" is longer than 2 words`);
    else if (text !== String(text).toUpperCase()) err("label", `${where}: "${text}" is not ALL CAPS`);
  }
  const bars = Array.isArray(sheet.bars) ? sheet.bars : [];
  let barsOk = true;
  for (let n = 1; n <= tr.bars; n++) {
    const b = bars[n - 1];
    if (!b || b.bar !== n) {
      err("bars", `bar ${n} missing or out of order (found ${b ? "bar " + b.bar : "nothing"} at index ${n - 1})`);
      barsOk = false;
      continue;
    }
    if (!b.note || !String(b.note).trim()) err("bars", `bar ${n}: missing note`);
  }
  if (bars.length > tr.bars) err("bars", `${bars.length} bars listed, track.bars is ${tr.bars}`);
  if (barsOk && bars.length === tr.bars) add("PASS", "bars", `1..${tr.bars} in order, all with notes`);
  const textChk = (where, text, maxW, kind, caps = true, hard = true) => {
    if (text == null) return;
    if (words(text).length > maxW) err(kind, `${where}: "${text}" is longer than ${maxW} words`);
    else if (caps && text !== String(text).toUpperCase()) (hard ? err : warn)(kind, `${where}: "${text}" is not ALL CAPS`);
  };
  const bbChk = (v, what, b) => {
    const r = parseBB(v);
    if (!r) {
      err("bar:beat", `bar ${b.bar}: ${what} "${v}" is not a "bar:beat" string`);
      return null;
    }
    if (r.bar < 1 || r.bar > tr.bars || r.at < 1 || r.at >= 5) {
      err("bar:beat", `bar ${b.bar}: ${what} "${v}" is outside bars 1..${tr.bars} / beats 1-4.99`);
      return null;
    }
    return r;
  };
  let slips = 0;
  function battleAct(a, b, where) {
    const who = (id, w) => {
      if (id != null && !w.endsWith(".who") && !castIds.has(id)) err("id", `bar ${b.bar}: ${w} references "${id}", not a cast id`);
    };
    if (a.act === "count") {
      if (a.from != null || a.to != null) {
        const f = bbChk(a.from, "count.from", b), t = bbChk(a.to, "count.to", b);
        if (f && t && t.bar + t.at / 10 <= f.bar + f.at / 10) err("bar:beat", `bar ${b.bar}: count.to "${a.to}" is not after from "${a.from}"`);
      } else if (!isNum(a.beats) || !isNum(a.at)) err("count", `bar ${b.bar}: count needs from/to or at+beats`);
      if (a.every_frames != null && !(Array.isArray(a.every_frames) && a.every_frames.length === 2 && a.every_frames.every((x) => isNum(x) && x > 0))) err("count", `bar ${b.bar}: every_frames must be [first, last] positive numbers`);
      who(a.who, "count.who");
    }
    if (a.act === "count_on" || a.act === "count_freeze") who(a.who, a.act + ".who");
    if (a.act === "count_set") {
      if (a.values != null) for (const k of Object.keys(a.values)) who(k, "count_set.values key");
      if (a.per_day != null && typeof a.per_day === "object") for (const k of Object.keys(a.per_day)) who(k, "count_set.per_day key");
      if (a.values == null && a.per_day == null) err("count_set", `bar ${b.bar}: count_set needs values or per_day`);
    }
    if (a.act === "chapter_card") {
      textChk(`bar ${b.bar} chapter_card text`, a.text, 99, "card", false);
      if (a.header != null) textChk(`bar ${b.bar} chapter_card header`, a.header, B.headerWords, "header");
      if (a.count_set && typeof a.count_set === "object") {
        if (a.count_set.values) for (const k of Object.keys(a.count_set.values)) who(k, "chapter_card.count_set key");
        if (a.count_set.per_day && typeof a.count_set.per_day === "object") for (const k of Object.keys(a.count_set.per_day)) who(k, "chapter_card.count_set.per_day key");
      }
    }
    if (a.act === "still" && !(isNum(a.beats) && a.beats > 0)) err("still", `bar ${b.bar}: still needs beats > 0`);
    if (a.act === "eliminate") {
      who(a.who, "eliminate.who");
      if (a.style != null && !ELIM_STYLES.includes(a.style)) err("eliminate", `bar ${b.bar}: unknown style "${a.style}" (${ELIM_STYLES.join("|")})`);
    }
    if (a.act === "slip") {
      slips++;
      who(a.who, "slip.who");
    }
    if (a.act === "thought") {
      who(a.who, "thought.who");
      textChk(`bar ${b.bar} thought ${a.who}`, a.text, B.thoughtWords, "thought", true, false);
      if (a.mood != null && !MOODS.includes(a.mood)) err("thought", `bar ${b.bar}: unknown mood "${a.mood}" (${MOODS.join("|")})`);
    }
  }
  let bubbles = 0;
  const chk = (id, what, b) => {
    if (id != null && typeof id === "string" && !allIds.has(id)) err("id", `bar ${b.bar}: ${what} references unknown id "${id}"`);
  };
  const camEv = cameraEvents(sheet);
  const safeWarned = /* @__PURE__ */ new Set();
  const safeCheck = (id, x, y, frame, bar, what) => {
    if (!isNum(x) || !isNum(y)) return;
    const [sx, sy] = toScreen(cameraAt(sheet, frame, camEv), x, y);
    if (sx < T.safe.x0 || sx > T.safe.x1 || sy < T.safe.y0 || sy > T.safe.y1) {
      const key = `${id}@${bar}`;
      if (!safeWarned.has(key)) {
        safeWarned.add(key);
        warn("safe-area", `bar ${bar}: ${what} "${id}" reads at screen (${Math.round(sx)},${Math.round(sy)}), outside x${T.safe.x0}-${T.safe.x1} y${T.safe.y0}-${T.safe.y1}`);
      }
    }
  };
  const smallWorld = (sheet.set?.world?.[0] ?? W) <= W;
  for (const c of cast) if (!c.hidden) safeCheck(c.id, c.x, c.y, 0, 1, "cast start");
  if (smallWorld) {
    for (const p2 of props) if (!p2.hidden) safeCheck(p2.id, p2.x, p2.y, 0, 1, "prop start");
  }
  const spawnedAt = /* @__PURE__ */ new Set();
  let stars = 0;
  function objectHitCheck(a, b) {
    if (a.kind === "burst" || a.kind === "flash" && a.where) stars++;
    if (["dent", "snap", "knock"].includes(a.kind) && !a.target) err("hit", `bar ${b.bar}: hit "${a.kind}" needs "target" (the prop${a.kind === "knock" ? " or character" : ""} it hits)`);
    else if (a.target && !propIds.has(a.target) && !(a.kind === "knock" && castIds.has(a.target))) err("hit", `bar ${b.bar}: hit "${a.kind}": target "${a.target}" is not a ${a.kind === "knock" ? "prop or character" : "prop"}`);
  }
  const ropeAt = {};
  for (const c of cast) ropeAt[c.id] = [c.x, c.y];
  function ropeCheck(a, b) {
    const from = (() => {
      let p2 = ropeAt[a.who];
      for (const q of bars) for (const m of q.do || []) if (m.act === "move" && m.who === a.who && Array.isArray(m.to) && (q.bar < b.bar || q.bar === b.bar && (m.at ?? 1) < (a.at ?? 1))) p2 = m.to;
      return p2;
    })();
    if (!from) return;
    const sc = (cast.find((c) => c.id === a.who) || {}).scale || 1, v = Math.abs(from[1] - a.to[1]) / sc / (a.beats * beatFrames(tr.bpm) / FPS);
    if (v > 600) warn("gait", `bar ${b.bar}: ${a.who} rope_climb at ${Math.round(v)} px/s is too fast to read as hand over hand (keep it under 600: more beats or less height)`);
    if (Math.abs(from[0] - a.to[0]) > 12) warn("gait", `bar ${b.bar}: ${a.who} rope_climb drifts ${Math.round(Math.abs(from[0] - a.to[0]))} px sideways; the rope is vertical, keep x constant`);
  }
  function fallCheck() {
    const FLOOR = ["lie", "sit", "kneel", "plank_low", "crouch", "land"], sec1 = beatFrames(tr.bpm) / FPS, all = [], lim = totalFrames(tr) / FPS;
    for (const b of bars) for (const a of [...b.hit ? [{ act: "hit", at: 1, ...b.hit }] : [], ...b.do || []]) all.push({ ...a, bar: b.bar, t: frameOf(tr, b.bar, a.at ?? 1) / FPS });
    all.sort((p2, q) => p2.t - q.t);
    for (const a of all) if (a.land != null) {
      const w = `bar ${a.bar}: ${a.act} ${a.who || a.target}`;
      if (!(a.act === "pose" || a.act === "move" || a.act === "hit" && a.kind === "knock")) warn("fall.land", `${w}: "land" only works on pose, move and hit "knock"`);
      else if (a.land !== true && data.poses && !data.poses.has(a.land)) err("fall.land", `${w}: unknown landing pose "${a.land}"`);
      else if (a.land !== true && !FLOOR.includes(a.land)) warn("fall.land", `${w}: "${a.land}" is not a floor pose (use ${FLOOR.join(", ")})`);
      if (a.act === "move" && a.gait && a.gait !== "none") warn("fall.land", `${w}: "land" is ignored on a move with a gait`);
    }
    for (const c of cast) {
      if (c.variant === "leech") continue;
      const moves = [];
      let pos = [c.x, c.y];
      for (const a of all) {
        const who = a.act === "hit" && a.kind === "knock" ? a.target : a.who;
        if (who !== c.id) continue;
        if (a.act !== "move" && a.act !== "hit") continue;
        const to = Array.isArray(a.to) ? a.to : [pos[0] + (a.by ? a.by[0] : a.act === "hit" ? a.dist || 140 : 0), pos[1] + (a.by ? a.by[1] : 0)];
        const t1 = a.t + (a.beats ?? (a.act === "hit" ? 0.5 : 0)) * sec1;
        if (Math.hypot(to[0] - pos[0], to[1] - pos[1]) > 10) moves.push([a.t, t1, to]);
        pos = to;
      }
      const mine = all.filter((a) => a.who === c.id && (["pose", "eliminate", "slip"].includes(a.act) || a.act === "move" && (a.gait && a.gait !== "none" || a.pose || a.land) || a.act === "count" && a.rep) || a.act === "hit" && a.kind === "knock" && a.target === c.id && a.pose !== null || a.act === "remove" && a.id === c.id);
      mine.forEach((a, i) => {
        if (a.pose !== "fall" || a.land || !(a.act === "pose" || a.act === "move" || a.act === "hit")) return;
        const end = mine[i + 1] ? mine[i + 1].t : lim;
        let t = a.t + (a.act === "pose" ? (a.beats ?? 0.25) * sec1 : 0.1), still = 0, at = t;
        let p2 = [c.x, c.y];
        for (const [, m1, to] of moves) if (m1 <= t) p2 = to;
        const gap = (x) => {
          const cam = cameraAt(sheet, t * FPS, camEv), [sx, sy] = toScreen(cam, p2[0], p2[1]);
          if (x - t > still && sx > -80 && sx < W + 80 && sy > 0 && sy - 310 * (c.scale || 1) * cam.zoom < H) {
            still = x - t;
            at = t;
          }
        };
        for (const [m0, m1, to] of moves) if (m1 > t && m0 < end) {
          gap(Math.min(m0, end));
          t = Math.max(t, m1);
          p2 = to;
        }
        gap(end);
        if (still > 0.32) warn("fall.held", `bar ${a.bar}: ${c.id} hangs in "fall" for ${still.toFixed(2)} s without moving (from ${at.toFixed(2)} s; max ~0.3). Add "land": "lie" (or sit, kneel, plank_low) so the fall reaches the floor`);
      });
    }
  }
  fallCheck();
  if (data.rig && !isBattle(sheet)) {
    const inView = (f, x, y) => {
      const [sx, sy] = toScreen(cameraAt(sheet, f, camEv), x, y);
      return sx > 0 && sx < W && sy > 0 && sy < H;
    };
    try {
      const { found, bad } = heldCheck(sheet, { poses: data.rig, variants: data.variantDefs, assetsDir: data.assetsDir, channelDir: data.channelDir, inView });
      for (const b of bad) warn("prop.held", `${b.bar ? `bar ${b.bar}: ` : ""}prop "${b.id}": ${b.msg}`);
      const span = (l) => l.slice(0, 4).map((h) => `${h.from.toFixed(1)}-${h.to.toFixed(1)} s`).join(", ") + (l.length > 4 ? ` and ${l.length - 4} more` : "");
      const near = (l) => {
        const h = l.reduce((p2, q) => q.px < p2.px ? q : p2);
        return h.who && isFinite(h.px) ? `nearest hand ${h.who}, ${Math.round(h.px)} px` : "no hand near";
      };
      for (const id of new Set(found.map((h) => h.id))) {
        const of = (kind) => found.filter((h) => h.id === id && h.kind === kind), air = of("air"), jump = of("jump"), pull = of("pull");
        if (air.length) warn("prop.held", `"${id}" hangs or drifts in the air with nobody holding it (${span(air)}; ${near(air)}). Look at a still. If it is meant: "on": "<prop id>" | "floor" | "wall" | "air", "held_by": "<cast id>", or "floats": true`);
        if (jump.length) warn("prop.jump", `"${id}" is suddenly somewhere else, without a cut (${jump.slice(0, 5).map((h) => `${h.from.toFixed(2)} s, ${Math.round(h.px)} px`).join("; ")}${jump.length > 5 ? `; and ${jump.length - 5} more` : ""}). Look at the stills before and after`);
        for (const h of pull) warn("prop.pull", `${id} pulls, but the hands touch nothing (${span([h])}${h.more ? ` and ${h.more} more` : ""}; nearest is ${h.who}, ${Math.round(h.px)} px away). If the scene draws a rope there, put "grips": "rope" on the pose`);
      }
    } catch (e) {
      warn("prop.held", "floating-prop check skipped: " + e.message);
    }
  }
  {
    const at = (f) => `f${f} (${(f / FPS).toFixed(2)} s)`;
    for (const h of hideCheck(sheet)) {
      if (h.same) warn("move.hide", `"${h.id}" gets two moves at the same moment, ${at(h.f)}, and one of them hides it: put the hide last`);
      else if (h.level === "FAIL") err("move.hide", `"${h.id}" is hidden at ${at(h.f)}, but its next move at f${h.back} brings it straight back, and it stays in the picture for ${((h.until - h.back) / FPS).toFixed(1)} s. Put the hide last`);
      else warn("move.hide", `"${h.id}" is hidden at ${at(h.f)} and back at f${h.back}: fine when it is meant to come back`);
    }
  }
  for (const b of bars) {
    for (const a of b.do || []) {
      const where = `act ${a.act}`;
      if (!ACTS.includes(a.act)) {
        err("act", `bar ${b.bar}: unknown act "${a.act}"`);
        continue;
      }
      if (a.act === "bubble") bubbles++;
      if (a.at != null && (!isNum(a.at) || a.at < 1 || a.at >= 5)) warn("at", `bar ${b.bar}: ${where} at=${a.at} outside 1.0-4.99`);
      for (const k of ["who", "id"]) chk(a[k], where, b);
      if (typeof a.where === "string" && !laneIds.has(a.where)) chk(a.where, where + ".where", b);
      if (a.act === "latch") {
        chk(a.on, "latch.on", b);
        if (!a.who || !a.on) err("latch", `bar ${b.bar}: latch needs "who" (the leech) and "on" (its victim)`);
      }
      if (a.act === "beam") {
        chk(a.from, "beam.from", b);
        chk(a.to, "beam.to", b);
      }
      if (a.act === "pose" && data.poses && !data.poses.has(a.pose)) err("pose", `bar ${b.bar}: unknown pose "${a.pose}" for ${a.who}`);
      if (a.act === "move" && a.gait != null && !data.gaits.includes(a.gait)) err("gait", `bar ${b.bar}: unknown gait "${a.gait}"`);
      if ((a.act === "label" || a.act === "relabel") && a.text != null) labelCheck(`bar ${b.bar} ${a.act} ${a.who}`, a.text);
      if (a.act === "hit" && a.kind === "lane_flash" && !laneIds.has(a.where)) err("hit", `bar ${b.bar}: lane_flash needs where = a set.lanes id (got ${JSON.stringify(a.where)})`);
      battleAct(a, b, where);
      if (a.act === "hit" && ![...HIT_KINDS, ...BATTLE_HITS].includes(a.kind)) err("hit", `bar ${b.bar}: unknown hit kind "${a.kind}"`);
      if (a.act === "hit") objectHitCheck(a, b);
      if (a.act === "move" && a.gait === "rope_climb" && Array.isArray(a.to) && a.beats) ropeCheck(a, b);
      const f = frameOf(tr, b.bar, a.at ?? 1);
      if (a.act === "move" && Array.isArray(a.to)) {
        const fe = f + Math.round((a.beats || 0) * beatFrames(tr.bpm));
        safeCheck(a.who, a.to[0], a.to[1], fe, b.bar, "move target");
      }
      if (a.act === "spawn" && propIds.has(a.id) && !spawnedAt.has(a.id)) {
        spawnedAt.add(a.id);
        const p2 = props.find((q) => q.id === a.id);
        if (p2) safeCheck(p2.id, p2.x, p2.y, f, b.bar, "spawned prop");
      }
      if (a.act === "spawn" && castIds.has(a.id) && !spawnedAt.has(a.id)) {
        spawnedAt.add(a.id);
        const c = cast.find((q) => q.id === a.id);
        if (c) safeCheck(c.id, c.x, c.y, f, b.bar, "spawned cast");
      }
    }
    if (b.hit) objectHitCheck(b.hit, b);
    if (b.hit && ![...HIT_KINDS, ...BATTLE_HITS].includes(b.hit.kind)) err("hit", `bar ${b.bar}: unknown hit kind "${b.hit.kind}"`);
  }
  if (stars > 2) warn("hit.stars", `${stars} star bursts: use hit kinds shatter / dent / snap / knock with a "target" instead`);
  if (bubbles > T.maxBubbles) warn("bubbles", `${bubbles} bubbles (max ${T.maxBubbles}; the format is wordless)`);
  const hits = collectHits(sheet);
  let off = 0;
  for (const h of hits) if (!isWhole(h.at)) {
    off++;
    err("hit.beat", `bar ${h.bar}: ${h.kind} hit (${h.src}) at ${h.at} is not on a whole beat (move it to at: 1)`);
  }
  if (!off) add("PASS", "hit.beat", `${hits.length} hits, all on whole beats`);
  if (battle) midDropProfile(hits, sec, total);
  else {
    const downbeat = (bar) => hits.filter((h) => h.bar === bar && h.at === 1);
    for (const k of ["drop", "break", "outro"]) if (!downbeat(sec[k]).length) err("hit.section", `no hit on the downbeat of ${k} (bar ${sec[k]})`);
    for (let n = sec.drop + 1; n < sec.break; n++) if (!downbeat(n).length) warn("hit.conflict", `bar ${n} (between drop and break) has no downbeat hit`);
    const brk = downbeat(sec.break), others = hits.filter((h) => h.bar !== sec.break);
    if (brk.length) {
      const mb = Math.max(...brk.map((h) => h.strength)), mo = others.length ? Math.max(...others.map((h) => h.strength)) : 0;
      if (mb < mo) warn("hit.break", `break hit strength ${mb} is not the strongest (another hit has ${mo})`);
      else if (mb < 1) warn("hit.break", `break hit strength is ${mb}; spec says 1.0 for the break`);
    }
  }
  const b1 = bars[0];
  if (b1) {
    const early = b1.hit ? 1 : 99;
    const evs = [early, ...(b1.do || []).map((a) => a.at ?? 1)];
    if (Math.min(...evs) > 1.6) warn("bar1", "bar 1 has no action at beat <= 1.6 (first event by f12)");
  }
  const op = sheet.open;
  if (op) {
    if (!["lit", "fade_black"].includes(op.kind)) err("open", `kind "${op.kind}" is not lit|fade_black`);
    if (op.kind === "fade_black") {
      if (!isNum(op.frames) || op.frames < B.openFrames[0] || op.frames > B.openFrames[1]) warn("open", `fade_black frames ${op.frames} outside ${B.openFrames[0]}-${B.openFrames[1]}`);
      if (!Array.isArray(op.lit)) warn("open", 'fade_black without a "lit" list (header should be lit on f0)');
      else if (op.lit.some((x) => /header/i.test(x)) && !sheet.hud?.header?.text) warn("open", "lit lists the header but hud.header.text is missing");
    }
  }
  const hud = sheet.hud;
  if (hud) {
    const hy = (what, y) => {
      if (isNum(y) && (y < B.hudY[0] || y > B.hudY[1])) warn("hud.safe", `${what} y=${y} outside ${B.hudY[0]}-${B.hudY[1]}`);
    };
    if (hud.header) {
      textChk("hud.header", hud.header.text, B.headerWords, "header");
      hy("hud.header", hud.header.y);
    }
    if (hud.scoreboard) {
      hy("hud.scoreboard", hud.scoreboard.y);
      const cols = Array.isArray(hud.scoreboard.columns) ? hud.scoreboard.columns : [];
      let last = -1, ordered = true;
      for (const c of cols) {
        if (c.who != null && !castIds.has(c.who)) err("id", `hud.scoreboard column references unknown cast id "${c.who}"`);
        textChk(`hud.scoreboard column ${c.who}`, c.label, B.tagWords, "label");
        const ix = cast.findIndex((x) => x.id === c.who);
        if (ix < last) ordered = false;
        last = Math.max(last, ix);
      }
      if (!ordered) warn("hud.order", "scoreboard columns are not in the cast left-to-right order");
      if (sheet.format === "scoreboard" && !cols.length) warn("hud.scoreboard", "format scoreboard but no columns");
    }
  }
  if (sheet.format === "scoreboard" && !hud?.scoreboard) warn("hud", "format scoreboard without hud.scoreboard");
  if (sheet.format === "lane_race" && !lanes.length) warn("lanes", "format lane_race without set.lanes");
  for (const l of lanes) {
    if (l.who != null && !castIds.has(l.who)) err("id", `lane "${l.id}": unknown cast id "${l.who}"`);
    textChk(`lane "${l.id}" tag`, l.tag, B.tagWords, "label");
    if (l.goal?.visible_from != null && !parseBB(l.goal.visible_from)) err("bar:beat", `lane "${l.id}": goal.visible_from "${l.goal.visible_from}" is not "bar:beat"`);
  }
  if (lanes.length) {
    const ids = lanes.map((l) => l.id);
    if (new Set(ids).size !== ids.length) err("lanes", "duplicate lane ids");
  }
  if (slips > 1) warn("slip", `${slips} slips (spec: at most 1 fake-out)`);
  if (battle) {
    textChk("title", sheet.title, 99, "title", false);
  }
  function midDropProfile(hits2, sec2, total2) {
    const ev = battleEvents(sheet), dropF = frameOf(tr, sec2.drop, 1), dropPct = dropF / total2 * 100;
    const near = (f) => Math.abs(f - dropF) <= 1;
    const why = [];
    if (hits2.some((h) => h.bar === sec2.drop && h.at === 1)) why.push("hit");
    if (ev.cards.some((c) => near(c.H))) why.push("chapter_card hold ends");
    if (ev.cards.some((c) => near(c.T))) why.push("chapter_card at");
    if (ev.stills.some((s) => near(s.e))) why.push("still ends");
    if (ev.elims.some((e) => near(e.f))) why.push("eliminate");
    if (ev.moves.some((m) => m.bar === sec2.drop && m.at === 1)) why.push("move");
    if (!why.length) err("mid_drop.sync", `no sync event on the drop downbeat (bar ${sec2.drop}, f${dropF}): add a hit, a chapter_card whose hold ends there, a still ending there, or an eliminate/move starting at ${sec2.drop}:1`);
    else add("PASS", "mid_drop.sync", `drop bar ${sec2.drop} (f${dropF}): ${why.join(", ")}`);
    if (dropPct < B.dropPct[0] - 0.05 || dropPct > B.dropPct[1] + 0.05) warn("mid_drop.drop", `drop at ${dropPct.toFixed(1)}% of runtime (want ${B.dropPct[0]}-${B.dropPct[1]}%)`);
    else add("PASS", "mid_drop.drop", `drop at ${dropPct.toFixed(1)}%`);
    if (hits2.length > B.maxHits) warn("mid_drop.hits", `${hits2.length} hits (max ${B.maxHits} for battle formats)`);
    else add("PASS", "mid_drop.hits", `${hits2.length} hit(s) (max ${B.maxHits})`);
    const ep = ev.elims.map((e) => e.f / total2 * 100).sort((x, y) => x - y);
    if (!ep.length) warn("mid_drop.eliminate", "no eliminate act (first should be at 10-30%, last at 82-92%)");
    else {
      if (ep[0] < B.firstElim[0] || ep[0] > B.firstElim[1]) warn("mid_drop.eliminate", `first eliminate at ${ep[0].toFixed(1)}% (want ${B.firstElim[0]}-${B.firstElim[1]}%)`);
      const l = ep[ep.length - 1];
      if (l < B.lastElim[0] || l > B.lastElim[1]) warn("mid_drop.eliminate", `last eliminate at ${l.toFixed(1)}% (want ${B.lastElim[0]}-${B.lastElim[1]}%)`);
    }
    if (sheet.payoff?.end !== "question_card") warn("mid_drop.question", 'no payoff.end "question_card" (R14: end card at 91-96%)');
  }
  const p = sheet.payoff;
  if (!p) warn("payoff", "no payoff block");
  else {
    const fadeMax = battle ? B.battleFadeMax : T.fadeMax;
    if (isLitEnding(sheet) && p.fade_frames == null) add("INFO", "payoff.fade_frames", `not needed: lit ending (${p.then === "hold" ? "then: hold" : "question card hold"})`);
    else if (!isNum(p.fade_frames) || p.fade_frames < T.fadeMin || p.fade_frames > fadeMax) err("payoff.fade_frames", `${p.fade_frames} outside ${T.fadeMin}-${fadeMax}`);
    else add("PASS", "payoff.fade_frames", `${p.fade_frames}`);
    if (p.then != null && !["hold", "black"].includes(p.then)) err("payoff.then", `"${p.then}" is not hold|black`);
    if (p.end === "question_card") {
      const q = p.question;
      if (!q || !q.text) err("payoff.question", "end is question_card but payoff.question.text is missing");
      else {
        textChk("payoff.question", q.text, B.questionWords, "question");
        if (q.highlight && q.highlight.word && !String(q.text).toUpperCase().includes(String(q.highlight.word).toUpperCase())) warn("payoff.question", `highlight word "${q.highlight.word}" is not in "${q.text}"`);
        if (q.reveal != null && !["type", "fade"].includes(q.reveal)) err("payoff.question", `reveal "${q.reveal}" is not type|fade`);
        const ap = q.at_pct ?? 0.93;
        if (ap < B.qPct[0] || ap > B.qPct[1]) warn("payoff.question", `at_pct ${ap} outside ${B.qPct[0]}-${B.qPct[1]} (R14: card at 91-96% of runtime)`);
        else add("PASS", "payoff.question", `"${q.text}" at ${(ap * 100).toFixed(0)}%`);
      }
      if (p.then === "black") add("INFO", "payoff.then", "question card then fade to black");
    }
    if (p.winner == null) warn("payoff.winner", "missing");
    else if (!castIds.has(p.winner)) err("payoff.winner", `"${p.winner}" is not a cast id`);
    if (p.loser != null && !castIds.has(p.loser)) err("payoff.loser", `"${p.loser}" is not a cast id`);
  }
  return { hits, sec, total };
}
function printGrid(sheet) {
  const tr = sheet.track, sec = sections(tr);
  console.log(`bpm ${tr.bpm}, offset ${tr.offset_frames || 0} f, ${tr.bars} bars, beat ${beatFrames(tr.bpm).toFixed(2)} f, bar ${barFrames(tr.bpm).toFixed(2)} f, total ${totalFrames(tr)} f = ${(totalFrames(tr) / FPS).toFixed(2)} s`);
  console.log(`sections: drop bar ${sec.drop} (f${frameOf(tr, sec.drop)}), break bar ${sec.break} (f${frameOf(tr, sec.break)}), outro bar ${sec.outro} (f${frameOf(tr, sec.outro)})`);
  const hits = collectHits(sheet), total = totalFrames(tr), battle = isBattle(sheet);
  const pct = (f) => f / total * 100;
  if (battle) {
    const ev = battleEvents(sheet), dropF = frameOf(tr, sec.drop, 1);
    console.log(`mid_drop profile: drop ${pct(dropF).toFixed(1)}% (want ${B.dropPct[0]}-${B.dropPct[1]}%), eliminates at ${ev.elims.map((e) => pct(e.f).toFixed(1) + "%").join(", ") || "none"} (first ${B.firstElim.join("-")}%, last ${B.lastElim.join("-")}%), ${hits.length} hit(s) (max ${B.maxHits}), question card ${sheet.payoff?.end === "question_card" ? "yes" : "NO"}`);
    console.log("\nbar | start%  end%   | beat1  beat2  beat3  beat4  | role (mid_drop)               | events");
    for (let b = 1; b <= tr.bars; b++) {
      const s0 = pct(frameOf(tr, b, 1)), e0 = pct(Math.min(total, frameOf(tr, b + 1, 1)));
      const roles = [];
      if (b === 1) roles.push("open");
      if (b === sec.drop) roles.push("DROP");
      else if (b < sec.drop) roles.push("build");
      else if (b < sec.break) roles.push("escalate");
      if (b === sec.break) roles.push("BREAK");
      if (b === sec.outro && b !== sec.break) roles.push("OUTRO");
      if (e0 > B.lastElim[0] && s0 < B.lastElim[1]) roles.push("payoff-zone");
      if (e0 > 91 && s0 < 96) roles.push("end-card-zone");
      const evs = [];
      for (const c of ev.cards) if (c.T >= frameOf(tr, b, 1) && c.T < frameOf(tr, b + 1, 1)) evs.push(`card(text f${c.T}, hold->f${c.H})`);
      for (const x of ev.stills) if (x.s >= frameOf(tr, b, 1) && x.s < frameOf(tr, b + 1, 1)) evs.push(`still(f${x.s}-f${x.e})`);
      for (const x of ev.elims) if (x.bar === b) evs.push("eliminate");
      for (const x of ev.slips) if (x.bar === b) evs.push("slip");
      for (const h of hits) if (h.bar === b) evs.push(`${h.kind}@${h.at}`);
      console.log(`${String(b).padStart(3)} | ${s0.toFixed(1).padStart(5)}  ${e0.toFixed(1).padStart(5)}  | ${[1, 2, 3, 4].map((k) => String(frameOf(tr, b, k)).padStart(5)).join("  ")}  | ${roles.join(",").padEnd(29)} | ${evs.join(" ")}`);
    }
    const qw = questionWindow(sheet, total);
    if (qw) console.log(`question card: from f${qw[0] + B.qWinPre} (${pct(qw[0] + B.qWinPre).toFixed(1)}%)`);
    console.log(`end | f${total} (last frame ${total - 1})`);
    return;
  }
  console.log("\nbar | start%  | beat1  beat2  beat3  beat4  | section   | hits");
  for (let b = 1; b <= tr.bars; b++) {
    const sname = b === sec.drop ? "DROP" : b === sec.break ? "BREAK" : b === sec.outro ? "OUTRO" : b === 1 ? "premise" : b < sec.drop ? "intro" : b < sec.break ? "conflict" : "";
    const hs = hits.filter((h) => h.bar === b).map((h) => `${h.kind}${h.strength}@${h.at}`).join(" ");
    console.log(`${String(b).padStart(3)} | ${pct(frameOf(tr, b, 1)).toFixed(1).padStart(5)}%  | ${[1, 2, 3, 4].map((k) => String(frameOf(tr, b, k)).padStart(5)).join("  ")}  | ${sname.padEnd(9)} | ${hs}`);
  }
  console.log(`end | f${total} (last frame ${total - 1})`);
}
function probe(file) {
  const r = spawnSync("ffprobe", ["-v", "error", "-show_streams", "-show_format", "-of", "json", file], { encoding: "utf8", maxBuffer: 1 << 26 });
  if (r.status !== 0) throw new Error("ffprobe failed: " + (r.stderr || r.error));
  return JSON.parse(r.stdout);
}
function grabLuma(file) {
  const GW = 108, GH = 192, FS = GW * GH;
  return new Promise((resolve, reject) => {
    const p = spawn("ffmpeg", ["-v", "error", "-i", file, "-an", "-vf", `scale=${GW}:${GH}:flags=area,format=gray`, "-fps_mode", "passthrough", "-f", "rawvideo", "-pix_fmt", "gray", "-"], { stdio: ["ignore", "pipe", "pipe"] });
    const chunks = [];
    let err = "";
    p.stdout.on("data", (c) => chunks.push(c));
    p.stderr.on("data", (c) => err += c);
    p.on("error", reject);
    p.on("close", (code) => {
      if (code !== 0) return reject(new Error("ffmpeg failed: " + err));
      const buf = Buffer.concat(chunks), n = Math.floor(buf.length / FS);
      const mean = new Float64Array(n), std = new Float64Array(n), mad = new Float64Array(n);
      for (let i = 0; i < n; i++) {
        const o = i * FS;
        let s = 0, s2 = 0;
        for (let k = 0; k < FS; k++) {
          const v = buf[o + k];
          s += v;
          s2 += v * v;
        }
        mean[i] = s / FS;
        std[i] = Math.sqrt(Math.max(0, s2 / FS - mean[i] * mean[i]));
        if (i > 0) {
          let d = 0;
          const po = o - FS;
          for (let k = 0; k < FS; k++) d += Math.abs(buf[o + k] - buf[po + k]);
          mad[i] = d / FS;
        }
      }
      resolve({ n, mean, std, mad, W: GW, H: GH, frame: (i) => buf.subarray(i * FS, (i + 1) * FS) });
    });
  });
}
function fadeFrom(mean, e) {
  const step = (i) => mean[i - 1] - mean[i];
  let first = e;
  while (first > 0 && step(first) > 0.05) first--;
  const steps = [];
  for (let i = first + 1; i <= e; i++) steps.push(step(i));
  steps.sort((x, y) => y - x);
  const half = (mean[first] - mean[e]) / 2;
  let sum = 0, k = 0;
  while (k < steps.length - 1 && (sum += steps[k]) < half) k++;
  const min = (steps[k] || 0) / 4;
  let s = e;
  while (s > first && step(s) < min) s--;
  while (s > first && (step(s) >= min || s - 1 > first && step(s - 1) >= min)) s--;
  return s;
}
const median = (a) => {
  const s = [...a].sort((x, y) => x - y);
  return s.length ? s[s.length >> 1] : 0;
};
async function renderQC(file, sheet) {
  if (!fs.existsSync(file)) {
    add("FAIL", "file", `not found: ${file}`);
    return;
  }
  const tr = sheet.track, total = totalFrames(tr);
  const pr = probe(file);
  const v = pr.streams.find((s2) => s2.codec_type === "video"), a = pr.streams.find((s2) => s2.codec_type === "audio");
  if (!v) {
    add("FAIL", "video", "no video stream");
    return;
  }
  const res = v.width === W && v.height === H;
  add(res ? "PASS" : "FAIL", "resolution", `${v.width}x${v.height} (want ${W}x${H})`);
  const [fn, fd] = String(v.r_frame_rate).split("/").map(Number), fps = fn / (fd || 1);
  add(Math.abs(fps - FPS) < 0.01 ? "PASS" : "FAIL", "fps", `${fps} (want ${FPS})`);
  const L = await grabLuma(file), n = L.n;
  const secs = n / FPS;
  add(Math.abs(n - total) <= 1 ? "PASS" : "FAIL", "frame-count", `${n} decoded, sheet totalFrames ${total} (tolerance +-1)`);
  add(secs >= T.minSec && secs <= maxSecOf(sheet) ? "PASS" : "FAIL", "length", `${secs.toFixed(2)} s (want ${T.minSec}-${maxSecOf(sheet)})`);
  if (n < 3) {
    add("FAIL", "frames", "too few frames to analyse");
    return;
  }
  const battle = isBattle(sheet), litEnd = isLitEnding(sheet);
  const open = sheet.open && sheet.open.kind === "fade_black" ? sheet.open : null;
  const openF = open ? isNum(open.frames) ? open.frames : 6 : 0;
  const bev = battleEvents(sheet);
  if (open) {
    const hdr = Array.isArray(open.lit) && open.lit.some((x) => /header/i.test(x));
    if (hdr) add(L.std[0] > B.f0StdFloorFade ? "PASS" : "FAIL", "frame0.premise", `fade_black open, header lit: frame 0 std ${L.std[0].toFixed(1)} (>${B.f0StdFloorFade}), mean luma ${L.mean[0].toFixed(1)} (dark allowed)`);
    else add("INFO", "frame0.premise", `fade_black open, no lit header: frame 0 may be black (mean ${L.mean[0].toFixed(1)})`);
    const fi = Math.min(n - 1, openF + B.lumaByOpenPlus);
    add(L.mean[fi] > B.lumaByOpen ? "PASS" : "FAIL", "open.fade-up", `mean luma ${L.mean[fi].toFixed(1)} at f${fi} (open.frames ${openF} + ${B.lumaByOpenPlus}; want >${B.lumaByOpen})`);
    add(L.mad[1] > T.stillMad ? "PASS" : "WARN", "frame1.motion", `frame 0 -> 1 mean abs diff ${L.mad[1].toFixed(3)} (>${T.stillMad})` + (L.mad[1] > T.stillMad ? "" : "; fade_black: unchanged f0->f1 tolerated only if the fade starts at f1"));
  } else {
    const f0ok = L.mean[0] > T.f0LumaFloor && L.std[0] > T.f0StdFloor;
    add(f0ok ? "PASS" : "FAIL", "frame0.premise", `mean luma ${L.mean[0].toFixed(1)} (>${T.f0LumaFloor}), std ${L.std[0].toFixed(1)} (>${T.f0StdFloor})`);
    add(L.mad[1] > T.stillMad ? "PASS" : "FAIL", "frame1.motion", `frame 0 -> 1 mean abs diff ${L.mad[1].toFixed(3)} (>${T.stillMad})`);
  }
  const holds = [...bev.cards.map((c) => [c.T, c.H]), ...bev.stills.map((x) => [x.s, x.e])];
  const exemptHold = (i) => holds.some(([a2, b]) => i >= a2 && i <= b + 1);
  const textWins = [...bev.cards.map((c) => [c.out0 - 1, c.end + 2])];
  const qw = questionWindow(sheet, total);
  if (qw) textWins.push(qw);
  if (open) textWins.push([0, openF + B.lumaByOpenPlus + 1]);
  const inTextWin = (f) => textWins.some(([a2, b]) => f >= a2 && f <= b);
  let e = n - 1;
  while (e > 0 && L.mean[e] < 0.5 && L.mean[e - 1] < 0.5) e--;
  const blackTail = n - 1 - e;
  const s = fadeFrom(L.mean, e);
  const lastLit = litEnd && L.mean[n - 1] >= T.lastLuma;
  const fadeLen = e - s + (blackTail ? 0 : 0);
  const fadeStart = lastLit ? n : s;
  const lim = Math.max(1, fadeStart);
  let run = 0, longest = 0, longestAt = -1, bad = [];
  for (let i = 1; i < lim; i++) {
    if (L.mad[i] < T.stillMad && !exemptHold(i) && !(open && i === 1)) {
      run++;
      if (run > longest) {
        longest = run;
        longestAt = i - run + 1;
      }
      if (run === 1) bad.push(i);
    } else run = 0;
  }
  add(longest === 0 ? "PASS" : "FAIL", "frozen", longest === 0 ? `no identical consecutive frames before the fade (f1..f${lim - 1}); longest still run: 0 f` : `${bad.length} identical-frame pair(s), first at f${bad.slice(0, 8).map((i) => i - 1 + "-" + i).join(", f")}; longest still run ${longest + 1} frames from f${longestAt - 1}`);
  const delta = new Float64Array(n);
  for (let i = 1; i < n; i++) delta[i] = L.mean[i] - L.mean[i - 1];
  const jumps = [];
  for (let i = 1; i < Math.max(1, fadeStart); i++) {
    const win2 = [];
    for (let j = Math.max(1, i - 15); j <= Math.min(n - 1, i + 15); j++) if (j !== i) win2.push(delta[j]);
    const med = median(win2), sigma = 1.4826 * median(win2.map((x) => Math.abs(x - med)));
    const thr = Math.max(T.flashMinAbs, T.flashSigma * sigma);
    if (Math.abs(delta[i] - med) > thr) jumps.push({ f: i, d: delta[i], thr });
  }
  const grid = beatGrid(tr).map((g) => g.frame);
  const nearBeat = (f) => grid.some((g) => Math.abs(g - f) <= 1);
  const jumpsAll = jumps;
  const jumpsX = jumps.filter((j) => !inTextWin(j.f));
  const pos = jumpsX.filter((j) => j.d > 0), neg = jumpsX.filter((j) => j.d < 0);
  const excluded = jumpsAll.length - jumpsX.length;
  const exc = acceptList(sheet), offAll = pos.filter((j) => !nearBeat(j.f)), accepted = offAll.filter((j) => exc.ok(j.f, j.d));
  const win = swingWindows(sheet), rest = offAll.filter((j) => !accepted.includes(j)).map((j) => isCut(win, L.mean, j.f, fadeStart) ? { ...j, cut: true } : { ...j, ...isSwing(win, L.frame, j.f, L.W, L.H) });
  const swings = rest.filter((j) => j.swing), cutsUp = rest.filter((j) => j.cut), offBeat = rest.filter((j) => !j.swing && !j.cut);
  const accNote = accepted.length ? `; accepted after review: ${accepted.map((j) => `f${j.f} (d=${j.d.toFixed(1)})`).join(", ")}` : "";
  for (const m of exc.errors) add("FAIL", "accept", m);
  add(offBeat.length ? "FAIL" : accepted.length ? "WARN" : "PASS", "flash.on-beat", `${pos.length} flash jump(s) detected (+ ${neg.length} downward steps ignored${excluded ? `; ${excluded} in card/open/question windows excluded` : ""})` + (offBeat.length ? `; off-beat: ${offBeat.map((j) => `f${j.f} (d=${j.d.toFixed(1)}${j.light ? ", a light during a camera move" : ""})`).join(", ")}` : accepted.length ? "; all others within +-1 f of a beat frame" : swings.length || cutsUp.length ? `; all others within +-1 f of a beat frame (${[swings.length && `${swings.length} in camera swings, see flash.camera-swing`, cutsUp.length && `${cutsUp.length} at camera cuts, see flash.cut`].filter(Boolean).join("; ")})` : "; all within +-1 f of a beat frame") + accNote);
  if (swings.length) add("WARN", "flash.camera-swing", `camera swing at ${swings.map((j) => `f${j.f} (d=${j.d.toFixed(1)})`).join(", ")}: the camera moves to something brighter, no light changes; look at it in motion`);
  if (cutsUp.length) add("WARN", "flash.cut", `camera cut at ${cutsUp.map((j) => `f${j.f} (d=${j.d.toFixed(1)})`).join(", ")}: the cut goes to something brighter that stays bright, no flash; look at it in motion`);
  const inverts = collectHits(sheet).filter((h) => h.kind === "invert");
  const hits = collectHits(sheet).filter((h) => (h.kind === "flash" || h.kind === "relight") && h.strength >= T.flashStrengthReq);
  const missing = [];
  for (const h of hits) if (!jumps.some((j) => Math.abs(j.f - h.frame) <= 1 && (h.kind === "relight" || j.d > 0))) missing.push(`bar ${h.bar} at ${h.at} (f${h.frame}, ${h.kind} ${h.strength})`);
  add(missing.length ? "FAIL" : "PASS", "flash.sheet-hits", hits.length ? missing.length ? `no jump within +-1 f for: ${missing.join("; ")}` : `all ${hits.length} flash/relight hits >= ${T.flashStrengthReq} show a jump within +-1 f` : "no flash/relight hits >= 0.5 in sheet");
  if (inverts.length) {
    const lost = inverts.filter((h) => !jumpsAll.some((j) => Math.abs(j.f - h.frame) <= 1));
    const offb = inverts.filter((h) => !nearBeat(h.frame));
    add(offb.length ? "FAIL" : "PASS", "invert.on-beat", offb.length ? `invert hit(s) off the beat grid: ${offb.map((h) => `bar ${h.bar} at ${h.at} (f${h.frame})`).join("; ")}` : `${inverts.length} invert hit(s) on whole beats`);
    add(lost.length ? "WARN" : "PASS", "invert.sheet-hits", lost.length ? `no one-frame jump within +-1 f for invert at ${lost.map((h) => `bar ${h.bar} (f${h.frame})`).join(", ")}` : "every invert shows a big jump within +-1 f");
  }
  const decays = [], badDecay = [];
  for (let k = 0; k < pos.length; k++) {
    if (inverts.some((h) => Math.abs(h.frame - pos[k].f) <= 1)) continue;
    const j = pos[k], base = L.mean[j.f - 1], peak = L.mean[j.f], nextJ = pos[k + 1] ? pos[k + 1].f : n;
    if (peak - base <= 0) continue;
    let m = 0;
    while (j.f + m < n && L.mean[j.f + m] - base > T.decayResidual * (peak - base) && m < 40) m++;
    if (j.f + m >= nextJ) continue;
    decays.push(m);
    if (m < T.decayMin || m > T.decayMax) badDecay.push(`f${j.f}: ${m} f`);
  }
  add(badDecay.length ? "WARN" : "PASS", "flash.decay", decays.length ? `decay to ${T.decayResidual * 100}% residual (want ${T.decayMin}-${T.decayMax} f): ${decays.join(", ")}` + (badDecay.length ? `; out of range: ${badDecay.join(", ")}` : "") : "no measurable flash decays");
  const last = L.mean[n - 1];
  const fadeMax = battle ? B.battleFadeMax : T.fadeMax;
  if (lastLit) add("WARN", "ending.lit", `lit ending (question card hold): last frame luma ${last.toFixed(1)}; no fade-to-black required`);
  else if (litEnd) add("PASS", "ending.black", `ending is dark (luma ${last.toFixed(2)}) although the sheet allows a lit hold`);
  if (!litEnd) add(last < T.lastLuma ? "PASS" : "FAIL", "ending.black", `last frame luma ${last.toFixed(2)} (<${T.lastLuma})`);
  if (!litEnd) add(fadeLen >= T.fadeMin && fadeLen <= fadeMax ? "PASS" : "FAIL", "ending.fade", `fade-to-black ${fadeLen} f, f${fadeStart}..f${e}` + (blackTail > 2 ? `, then ${blackTail} f of held black` : "") + ` (want ${T.fadeMin}-${fadeMax})`);
  if (!litEnd && sheet.payoff?.fade_frames && Math.abs(sheet.payoff.fade_frames - fadeLen) > 2) add("WARN", "ending.fade-vs-sheet", `sheet fade_frames ${sheet.payoff.fade_frames}, measured ${fadeLen}`);
  if (!a) add(tr.file == null ? tr.profile ? "PASS" : "WARN" : "FAIL", "audio", "no audio stream" + (tr.file == null ? " (sheet track.file is null)" : ""));
  else {
    const ad = parseFloat(a.duration ?? pr.format.duration), vd = n / FPS;
    add(Math.abs(ad - vd) <= T.audioTol ? "PASS" : "FAIL", "audio", `${a.codec_name}, ${ad.toFixed(2)} s vs video ${vd.toFixed(2)} s (tolerance ${T.audioTol} s)`);
  }
}
async function lookBefore(sheet, file) {
  const tool = path.join(__dirname, "lib", "look.mjs");
  if (!fs.existsSync(tool)) return;
  if (!opt("look")) {
    add("INFO", "look", "picture not looked at (heads, still frames, brightness): github_stills.sh --look");
    return;
  }
  if (exitCode()) {
    add("INFO", "look", "skipped until the FAILs above are fixed");
    return;
  }
  const ev = battleEvents(sheet), n = totalFrames(sheet.track), open = sheet.open?.kind === "fade_black" ? sheet.open : null, qw = questionWindow(sheet, n);
  const windows = ev.cards.map((c) => [c.out0 - 1, c.end + 2]);
  if (qw) windows.push(qw);
  if (open) windows.push([0, (isNum(open.frames) ? open.frames : 6) + B.lumaByOpenPlus + 1]);
  const held = [...ev.cards.map((c) => [c.T, c.H]), ...ev.stills.map((x) => [x.s, x.e])], fade = isLitEnding(sheet) ? 0 : sheet.payoff?.fade_frames ?? 12;
  const { pictureCheck } = await import(pathToFileURL(tool).href);
  for (const r of await pictureCheck(sheet, file, { quick: opt("look") === "quick", held, windows, fade })) add(r.level, r.name, r.msg);
}
async function main() {
  const sheetP = opt("sheet"), renderP = opt("render");
  if (!sheetP || sheetP === true) {
    process.exit(2);
  }
  let sheet;
  try {
    sheet = readJson(sheetP);
  } catch (e) {
    console.error("cannot read sheet: " + e.message);
    process.exit(2);
  }
  try {
    const r = resolveSheet(sheet, ROOT);
    if (r.profile) {
      sheet = r.sheet;
      console.log(`track profile: ${path.relative(ROOT, r.profile.path)} (bpm ${sheet.track.bpm}, offset ${sheet.track.offset_frames} f, ${sheet.track.bars} bars)`);
    }
  } catch (e) {
    console.error("FAIL  track.profile: " + e.message);
    process.exit(1);
  }
  if (opt("grid")) {
    if (!sheet.track) {
      console.error("no track");
      process.exit(2);
    }
    printGrid(sheet);
    return;
  }
  const assetsDir = typeof opt("assets") === "string" ? path.resolve(opt("assets")) : path.join(ROOT, "assets");
  if (renderP) {
    await renderQC(path.resolve(renderP), sheet);
    printReport(`RENDER QC ${path.basename(String(renderP))} vs ${sheet.id}`);
    process.exit(exitCode());
  }
  const data = loadData(sheet, assetsDir);
  lintSheet(sheet, data);
  const exc = acceptList(sheet);
  for (const m of exc.errors) add("FAIL", "accept", m);
  if (sheet.accept && !exc.errors.length) add("WARN", "accept", `accepted after review: ${sheet.accept.map((q) => `${q.check} at f${q.frames.join(", f")} up to ${q.max}`).join("; ")}`);
  await lookBefore(sheet, path.resolve(sheetP));
  printReport(`SHEET LINT ${sheet.id}`);
  process.exit(exitCode());
}
main().catch((e) => {
  console.error(e);
  process.exit(2);
});
