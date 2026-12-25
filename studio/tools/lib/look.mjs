import { FPS, beatFrames, frameOf, beatGrid } from "./timing.mjs";
import { swingWindows } from "./swing.mjs";
import { look, available } from "../preflight.mjs";
const T = { still: 0.12, stillInFade: 0.02, tail: 60, first: 90, rise: 1.7, sigmas: 6, away: 60 };
const runsOf = (list) => list.reduce((r, f) => {
  const l = r[r.length - 1];
  if (l && f - l[1] <= 1) l[1] = f;
  else r.push([f, f]);
  return r;
}, []);
const sec = (f) => (f / FPS).toFixed(1);
function whereIs(tr, f) {
  let bar = 1;
  while (bar < tr.bars && frameOf(tr, bar + 1, 1) <= f) bar++;
  return `bar ${bar} beat ${(1 + (f - frameOf(tr, bar, 1)) / beatFrames(tr.bpm)).toFixed(1)}`;
}
function causesAt(sheet, a, z) {
  const tr = sheet.track, bf = beatFrames(tr.bpm), out = [];
  for (const b of sheet.bars || []) for (const c of b.do || []) {
    const s = frameOf(tr, b.bar, c.at ?? 1), e = s + Math.round((typeof c.beats === "number" ? c.beats : 1) * bf);
    if (s > z + 1 || e < a - 1 || !["camera", "cut", "light", "beam", "move", "spawn", "remove", "glow", "fx"].includes(c.act)) continue;
    out.push({ rank: ["camera", "cut"].includes(c.act) ? 0 : ["light", "beam", "glow"].includes(c.act) ? 1 : Math.abs(s - a) <= 2 ? 1.5 : 2, txt: `${c.act}${c.who || c.id ? " " + (c.who || c.id) : ""}` });
  }
  return [...new Set(out.sort((x, y) => x.rank - y.rank).map((x) => x.txt))].slice(0, 3).join(", ");
}
export function judge(sheet, L, { held = [], windows = [], fade = 0 } = {}) {
  const tr = sheet.track, n = L.n, out = [], add = (level, name, msg) => out.push({ level, name, msg }), t0 = Math.max(1, n - T.tail), fadeStart = n - 1 - fade;
  const isHeld = (i) => [...held, ...L.stills].some(([a, b]) => i >= a && i <= b + 1);
  const still = [];
  for (let i = 1; i < n - 1; i++) if ((L.motion[i] < (i >= fadeStart ? T.stillInFade : T.still) || i < fadeStart && L.flat?.includes(i)) && !isHeld(i)) still.push(i);
  const say = (r) => r.map(([a, z]) => `f${a - 1}-${z} (${sec(a - 1)} s, ${whereIs(tr, a)})`).join(", ");
  const runs = runsOf(still), long = runs.filter(([a, z]) => z >= t0 && z - a + 2 > 2), rest = runs.filter((r) => !long.includes(r));
  add(long.length ? "FAIL" : "PASS", "look.ending-moves", long.length ? `nothing moves in ${say(long)}: keep the camera or a figure moving until the last frame, in the fade too` : "something moves until the end");
  add(rest.length ? "WARN" : "PASS", "look.moves", rest.length ? `almost nothing moves (or it is too dark to see) in ${say(rest)}: the render check may call these frames identical` : "something moves in every other frame");
  const early = L.heads.found.filter((h) => h.a < T.first), late = L.heads.found.filter((h) => h.a >= T.first), what = { OUT: "leaves the picture", CUT: "is cut off" };
  add(early.length ? "FAIL" : "PASS", "look.heads-first-3s", early.length ? early.map((h) => `${h.who} ${what[h.how]} at ${(h.a / FPS).toFixed(2)}-${((h.z + 1) / FPS).toFixed(2)} s`).join(", ") : `${L.heads.chars} figure(s): heads and names stay in the picture`);
  const away = late.filter((h) => h.z - h.a >= T.away), by = /* @__PURE__ */ new Map();
  for (const h of late) {
    if (away.includes(h)) continue;
    if (!by.has(h.who)) by.set(h.who, []);
    by.get(h.who).push(`${sec(h.a)}-${sec(h.z + 1)}${h.how === "CUT" ? " cut" : ""}`);
  }
  add(late.length ? "WARN" : "PASS", "look.heads", late.length ? "outside the picture or cut off (fine when meant), seconds: " + ([...by].map(([w, t]) => `${w} ${t.join(", ")}`).join("; ") || "no short moments") + (away.length ? `. Away for 2 s or more: ${away.map((h) => `${h.who} ${sec(h.a)}-${sec(h.z + 1)}`).join(", ")}` : "") : "none leaves the picture later");
  if (L.rises) {
    const swing = swingWindows(sheet), grid = beatGrid(tr).map((g) => g.frame), near = (f) => grid.some((g) => Math.abs(g - f) <= 1);
    const off = L.rises.filter((r) => r.f < fadeStart && r.d > 0.5 && r.over > Math.max(T.rise, T.sigmas * r.sigma) && !near(r.f) && !windows.some(([a, b]) => r.f >= a && r.f <= b));
    add(off.length ? "WARN" : "PASS", "look.brightness", off.length ? "gets brighter off the beat, which the render check may refuse: " + runsOf(off.map((r) => r.f)).map(([a, z]) => {
      const top = Math.max(...off.filter((r) => r.f >= a && r.f <= z).map((r) => r.d)), why = causesAt(sheet, a, z), cam = swing.inMove(a) && swing.inMove(z) && !swing.lit(a) && !swing.lit(z);
      return `f${a}${z > a ? "-" + z : ""} (${sec(a)} s, ${whereIs(tr, a)}, +${top.toFixed(1)}${swing.cutAt(a) ? "; a camera cut: no FAIL when the new picture stays bright, look at it in motion" : cam ? "; probably only the camera swing: then no FAIL, look at it in motion" : ""}${why ? "; running: " + why : ""})`;
    }).join(", ") : "no jump in brightness off the beat");
  }
  return out;
}
export async function pictureCheck(sheet, file, { quick = false, ...ctx } = {}) {
  if (!available()) return [{ level: "WARN", name: "look", msg: "not checked: no browser found" }];
  let L;
  try {
    L = await look(file, { pictures: !quick, say: (m) => console.log("look: " + m) });
  } catch (e) {
    return [{ level: "WARN", name: "look", msg: "not checked: " + String(e.message).split("\n")[0] }];
  }
  const out = judge(sheet, L, ctx);
  out.push({ level: "INFO", name: "look", msg: `${L.n} frames, ${L.seconds} s${L.cached ? " (kept from last time: nothing changed)" : ""}${quick ? ", brightness not checked (--look quick)" : ""}` });
  return out;
}
