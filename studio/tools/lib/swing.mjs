import { frameOf, beatFrames } from "./timing.mjs";
const SAME = { median: 1.5, mean: 3.5 };
const QUIET = /* @__PURE__ */ new Set(["pose", "move", "face", "camera", "label", "label_off", "relabel", "count", "count_set", "count_freeze", "latch", "accessory", "thought", "bubble", "spawn", "remove", "still"]);
export function swingWindows(sheet) {
  const tr = sheet.track, bf = beatFrames(tr.bpm), cams = [], lights = [];
  for (const b of sheet.bars || []) {
    if (b.hit) lights.push([frameOf(tr, b.bar, 1), 0]);
    for (const a of b.do || []) {
      const s = frameOf(tr, b.bar, a.at ?? 1), d = Math.round((typeof a.beats === "number" ? a.beats : 1) * bf);
      if (a.act === "camera" && a.to) cams.push([s, s + Math.max(1, d)]);
      else if (a.act === "hit") lights.push([s, a.kind === "relight" ? Math.round(4 * bf) : 0]);
      else if (a.act === "cut") {
        lights.push([s - 6, 14]);
        cams.push([s, s]);
      } else if (a.act === "fx" && a.kind === "dust" || QUIET.has(a.act)) continue;
      else lights.push([s, d]);
    }
  }
  cams.sort((x, y) => x[0] - y[0]);
  cams.forEach((c, i) => {
    const n = cams[i + 1];
    if (n && n[0] < c[1]) c[1] = n[0];
  });
  return { inMove: (f) => cams.some(([a, z]) => z > a && f > a && f <= z + 1), lit: (f) => lights.some(([a, d]) => f >= a - 2 && f <= a + d + 2) };
}
export function isSwing(win, frame, f, W, H) {
  if (!win.inMove(f) || win.lit(f)) return { swing: false };
  const r = lightRise(frame(f - 1), frame(f), W, H);
  return { swing: r.m < SAME.median && r.t < SAME.mean, light: r.m >= SAME.median || r.t >= SAME.mean ? Math.max(r.m, r.t) : 0 };
}
export function lightRise(p, c, W, H) {
  const fit = (dx, dy, z, st) => {
    const d = [];
    for (let y = 4; y < H - 4; y += st) for (let x = 4; x < W - 4; x += st) {
      const u = (x - W / 2) / z + W / 2 + dx, v = (y - H / 2) / z + H / 2 + dy;
      if (u < 0 || v < 0 || u >= W - 1 || v >= H - 1) continue;
      const i = u | 0, j = v | 0, a = u - i, b = v - j, o = j * W + i;
      d.push(c[y * W + x] - ((p[o] * (1 - a) + p[o + 1] * a) * (1 - b) + (p[o + W] * (1 - a) + p[o + W + 1] * a) * b));
    }
    if (d.length < 400 / (st * st) * 4) return { e: 1e9, m: 0 };
    const s = d.sort((x, y) => x - y), m = s[s.length >> 1];
    let e = 0, t = 0;
    for (const v of s) {
      e += Math.min(40, Math.abs(v - m));
      t += v;
    }
    return { e: e / s.length, m, t: t / s.length };
  };
  let best = { e: 1e9 };
  const tryAt = (dx, dy, z, st) => {
    const r = fit(dx, dy, z, st);
    if (r.e < best.e) best = { ...r, dx, dy, z };
  };
  for (const z of [0.92, 0.96, 1, 1.04, 1.08]) for (let dy = -24; dy <= 24; dy += 2) for (let dx = -14; dx <= 14; dx += 2) tryAt(dx, dy, z, 4);
  best = { ...best, e: 1e9 };
  {
    const b = { ...best };
    for (const dz of [-0.02, -0.01, 0, 0.01, 0.02]) for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) tryAt(b.dx + dx, b.dy + dy, b.z + dz, 2);
  }
  {
    const b = { ...best };
    for (const dz of [-5e-3, 0, 5e-3]) for (let dy = -0.75; dy <= 0.75; dy += 0.25) for (let dx = -0.75; dx <= 0.75; dx += 0.25) tryAt(b.dx + dx, b.dy + dy, b.z + dz, 2);
  }
  return best;
}
