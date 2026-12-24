import fs from "node:fs";
import path from "node:path";
import { FPS, beatFrames, frameOf, totalFrames } from "./timing.mjs";
export const HELD = { small: 200, reach: 45, nearStart: 160, stillSec: 0.35, slip: 34, walkSec: 0.25, carry: 190, level: 20, places: ["floor", "wall", "air"] };
const inOut = (n) => (k) => k < 0.5 ? 0.5 * (2 * k) ** n : 1 - 0.5 * (2 - 2 * k) ** n;
const POW = { power1: 2, power2: 3, power3: 4, power4: 5, sine: 2 };
function easeOf(name) {
  const m = /^(power[1-4]|sine)\.(inOut|in|out)$/.exec(name || "");
  if (!m) return (k) => k;
  const n = POW[m[1]];
  return m[2] === "in" ? (k) => k ** n : m[2] === "out" ? (k) => 1 - (1 - k) ** n : inOut(n);
}
function sizer(assetsDir, channelDir) {
  const catF = path.join(assetsDir, "shared/sets/catalog.json"), cat = fs.existsSync(catF) ? JSON.parse(fs.readFileSync(catF, "utf8")).props || {} : {}, seen = {};
  const read = (type) => {
    if (seen[type]) return seen[type];
    const c = cat[type];
    if (c) return seen[type] = { w: c.fields?.w?.default, h: c.fields?.h?.default };
    const base = channelDir && path.join(channelDir, "props", type.split("/").pop());
    if (base && fs.existsSync(base + ".svg")) {
      const v = /viewBox="([^"]+)"/.exec(fs.readFileSync(base + ".svg", "utf8"));
      const [, , w, h] = v ? v[1].split(/[\s,]+/).map(Number) : [];
      return seen[type] = { w, h, ratio: h / w };
    }
    if (base && fs.existsSync(base + ".js")) {
      const s = fs.readFileSync(base + ".js", "utf8"), n = (k) => +new RegExp(`\\bs\\.${k} \\|\\| (\\d+)`).exec(s)?.[1] || void 0, d = /(\d+) x (\d+)/.exec(s.slice(0, 400));
      return seen[type] = { w: n("w") ?? (d ? +d[1] : void 0), h: n("h") ?? (d ? +d[2] : void 0) };
    }
    return seen[type] = {};
  };
  return (p) => {
    const d = read(String(p.type)), k = p.scale || 1, w = p.w ?? d.w, r = d.ratio || (d.w && d.h ? d.h / d.w : 1);
    return { w: w && w * k, h: (p.h ?? (p.w ? p.w * r : d.h ?? w)) * k || void 0 };
  };
}
export function heldCheck(sheet, { poses, variants = {}, assetsDir, channelDir, inView = () => true }) {
  const tr = sheet.track, beat = beatFrames(tr.bpm) / FPS, end = totalFrames(tr) / FPS, P = poses.poses, G = poses.gaits, size = sizer(assetsDir, channelDir);
  const acts = [];
  for (const b of sheet.bars || []) for (const a of [...b.hit ? [{ act: "hit", at: 1, ...b.hit }] : [], ...b.do || []]) acts.push({ ...a, bar: b.bar, t: frameOf(tr, b.bar, a.at ?? 1) / FPS });
  acts.sort((p, q) => p.t - q.t);
  const by = /* @__PURE__ */ new Map(), put = (id, a) => {
    if (typeof id === "string") (by.get(id) || by.set(id, []).get(id)).push(a);
  };
  for (const a of acts) put(a.act === "spawn" || a.act === "remove" ? a.id : a.act === "hit" ? a.target : a.who, a);
  function body(o) {
    const mine = by.get(o.id) || [], mv = [];
    let x = o.x ?? 0, y = o.y ?? 0;
    const moves = mine.filter((a) => a.act === "move" && (a.to || a.by) || a.act === "hit" && a.kind === "knock");
    moves.forEach((a, i2) => {
      const stop = moves[i2 + 1]?.t ?? Infinity, t1 = Math.min(a.t + Math.max((a.beats ?? (a.act === "hit" ? 0.5 : 0)) * beat, 1 / FPS), stop);
      const to = a.to || (a.by ? [x + a.by[0], y + a.by[1]] : [x + (a.dir || 1) * (a.dist || 140), y]);
      mv.push({ t0: a.t, t1, x0: x, y0: y, x1: to[0], y1: to[1], e: easeOf(a.ease || (a.gait && a.gait !== "none" ? "none" : a.act === "hit" ? "power3.out" : "power2.inOut")), gait: a.gait && a.gait !== "none" ? a.gait : null });
      [x, y] = to;
    });
    const vis = [[-1, !o.hidden]];
    for (const a of mine) if (a.act === "spawn") vis.push([a.t, true]);
    else if (a.act === "remove" || a.act === "hit" && a.kind === "shatter") vis.push([a.t, false]);
    let i = 0, j = 0;
    const at = (t) => {
      if (i && t < mv[i - 1].t0) i = 0;
      while (i < mv.length && mv[i].t0 <= t) i++;
      const m = mv[i - 1];
      if (!m) return [o.x ?? 0, o.y ?? 0];
      const k = m.e(Math.min(1, (t - m.t0) / Math.max(1e-6, m.t1 - m.t0)));
      return [m.x0 + (m.x1 - m.x0) * k, m.y0 + (m.y1 - m.y0) * k];
    };
    const seen = (t) => {
      if (vis[j][0] > t) j = 0;
      while (vis[j + 1] && vis[j + 1][0] <= t) j++;
      return vis[j][1];
    };
    return { o, id: o.id, mv, at, seen, mine, gaitAt: (t) => mv.find((m) => m.gait && t >= m.t0 && t < m.t1) };
  }
  const figs = (sheet.cast || []).filter((c) => c.variant !== "leech").map((c) => {
    const f = body(c), S = (c.scale || 1) * (variants[c.variant]?.scale || 1), pose = (n) => P[n] || G[n]?.keys?.at(-1) || P.idle, seg = [];
    const say = [...f.mine.filter((a) => a.act === "pose").map((a) => ({ t: a.t, d: Math.max((a.beats ?? 0.25) * beat, 2 / FPS), q: pose(a.land === true ? "lie" : a.land || a.pose) })), ...f.mv.filter((m) => m.gait).map((m) => ({ t: m.t0, m })), ...f.mine.filter((a) => a.act === "move" && a.pose && !(a.gait && a.gait !== "none")).map((a) => ({ t: a.t, d: 0.2, q: pose(a.pose) }))].sort((p, q) => p.t - q.t);
    say.forEach((s, i) => {
      const next = say[i + 1]?.t ?? Infinity;
      if (!s.m) {
        seg.push({ t0: s.t, t1: s.t + s.d, q: s.q });
        return;
      }
      const g = G[s.m.gait], K = g?.keys;
      if (!K?.length) seg.push({ t0: s.t, t1: s.t + 0.2, q: pose(s.m.gait) });
      else {
        const T = s.m.t1 - s.t, n = Math.max(1, Math.round(T / (beat / ((g.cycles_per_beat || 1) * K.length))));
        for (let k = 1; k <= n; k++) if (s.t + T * (k - 1) / n < next) seg.push({ t0: s.t + T * (k - 1) / n, t1: s.t + T * k / n, q: K[((k - n) % K.length + K.length) % K.length] });
      }
      if (next - s.m.t1 > 0.5 * beat) seg.push({ t0: s.m.t1, t1: s.m.t1 + 0.25, q: P.idle });
    });
    const face = [[-1, c.facing || 1], ...f.mine.filter((a) => a.act === "face").map((a) => [a.t, a.dir >= 0 ? 1 : -1])];
    const JO = ["root_x", "root_y", "lean", "torso", "l_sh", "l_el", "r_sh", "r_el"], full = (q) => Object.fromEntries(JO.map((j) => [j, q[j] || 0]));
    let from = full(pose(c.pose || "idle"));
    for (const s of seg) s.q = full(s.q);
    seg.forEach((s, i) => {
      s.from = from;
      const cut = seg[i + 1]?.t0 ?? Infinity, k = Math.min(1, (cut - s.t0) / Math.max(1e-6, s.t1 - s.t0));
      from = Object.fromEntries(JO.map((j) => [j, s.from[j] + (s.q[j] - s.from[j]) * k]));
    });
    const first = full(pose(c.pose || "idle")), R = Math.PI / 180;
    let si = 0, fi = 0;
    f.S = S;
    f.hands = (t) => {
      if (si && t < seg[si - 1].t0) si = 0;
      while (si < seg.length && seg[si].t0 <= t) si++;
      const s = seg[si - 1];
      const k = s ? Math.min(1, (t - s.t0) / Math.max(1e-6, s.t1 - s.t0)) : 1, q = (j) => s ? s.from[j] + (s.q[j] - s.from[j]) * k : first[j];
      if (face[fi][0] > t) fi = 0;
      while (face[fi + 1] && face[fi + 1][0] <= t) fi++;
      const [cx, cy] = f.at(t), dir = face[fi][1], a0 = q("lean") * R, a1 = a0 + q("torso") * R, hx = q("root_x") + 146 * Math.sin(a0), hy = q("root_y") - 146 * Math.cos(a0), sx = hx + 84 * Math.sin(a1), sy = hy - 84 * Math.cos(a1);
      const out = ["r", "l"].map((d) => {
        const u = a1 + q(d + "_sh") * R, w = u + q(d + "_el") * R;
        return [cx + (sx - 58 * Math.sin(u) - 54 * Math.sin(w)) * S * dir, cy + (sy + 58 * Math.cos(u) + 54 * Math.cos(w)) * S];
      });
      out.head = [cx + (hx + 118 * Math.sin(a1)) * S * dir, cy + (hy - 118 * Math.cos(a1)) * S];
      return out;
    };
    return f;
  });
  const things = (sheet.props || []).map((p) => Object.assign(body(p), size(p))), ids = new Map([...things, ...figs].map((b) => [b.id, b]));
  const levels = figs.flatMap((f) => [{ y: f.o.y, a: f.o.x, b: f.o.x }, ...f.mv.flatMap((m, i) => [...(f.mv[i + 1]?.t0 ?? end) - m.t1 > 0.3 ? [{ y: m.y1, a: m.x1, b: m.x1 }] : [], ...m.gait && Math.abs(m.y1 - m.y0) < 10 ? [{ y: m.y1, a: Math.min(m.x0, m.x1), b: Math.max(m.x0, m.x1) }] : []])]);
  const ground = Math.max(...levels.map((l) => l.y), -Infinity);
  const bad = [], found = [];
  for (const p of things) {
    const says = [{ t: -1, on: p.o.on, by: p.o.held_by, start: true }, ...p.mine.filter((a) => (a.act === "move" || a.act === "spawn") && ("on" in a || "held_by" in a)).map((a) => ({ t: a.t, until: a.act === "move" ? a.t + (a.beats || 0) * beat : a.t, on: a.on, by: a.held_by, bar: a.bar }))].filter((s) => typeof s.on === "string" || typeof s.by === "string" || !s.start);
    for (const s of says) {
      if (typeof s.on === "string" && !HELD.places.includes(s.on) && !ids.has(s.on)) bad.push({ id: p.id, bar: s.bar, msg: `"on": "${s.on}" is not a prop, a cast member, ${HELD.places.join(", ")}` });
      if (typeof s.by === "string" && !figs.some((f) => f.id === s.by)) bad.push({ id: p.id, bar: s.bar, msg: `"held_by": "${s.by}" is not a cast member` });
    }
    if (!(p.w <= HELD.small && p.h <= HELD.small)) continue;
    if (!p.mv.some((m) => Math.hypot(m.x1 - m.x0, m.y1 - m.y0) > 40)) continue;
    const told = (t, x, y) => {
      const s = says.filter((q) => q.t <= t).at(-1);
      if (!s) return false;
      if (t < (s.until ?? 0)) return true;
      const f = typeof s.by === "string" && ids.get(s.by);
      if (f?.hands) {
        const [cx, cy] = f.at(t);
        return Math.abs(x - cx) < 190 * f.S + p.w / 2 && y > cy - 420 * f.S && y - p.h < cy + 20;
      }
      if (typeof s.on !== "string") return false;
      if (s.on === "air") return true;
      const b = ids.get(s.on), t0 = Math.max(0, s.until ?? 0), [x0, y0] = p.at(t0), [bx, by0] = b ? b.at(t) : [0, 0], [b0x, b0y] = b ? b.at(t0) : [0, 0];
      return (!b || b.seen(t)) && Math.hypot(x - x0 - (bx - b0x), y - y0 - (by0 - b0y)) < 14;
    };
    const rests = (t, x, y, side) => {
      if (y >= ground - HELD.level || levels.some((l) => Math.abs(l.y - y) <= HELD.level && x > l.a - side && x < l.b + side)) return true;
      return things.some((q) => {
        if (q === p || !q.w || !q.h || !q.seen(t)) return false;
        const [qx, qy] = q.at(t);
        if (Math.abs(x - qx) > q.w / 2 + 10) return false;
        const top = qy - q.h, little = q.w <= 260 && q.h <= 260;
        return y >= top - 14 && y <= (little ? qy + 6 : top + 30);
      });
    };
    const reach = (f, H, x, y) => Math.min(...H.map(([hx, hy]) => Math.max(Math.abs(hx - x) - p.w / 2, 0) + Math.max(y - p.h * 1.35 - hy, hy - y, 0))) / Math.max(1, f.S);
    let still = 0, since = 0, open = null, home = null;
    const slip = /* @__PURE__ */ new Map();
    let walkOpen = null;
    for (let fr = 0; fr < end * FPS; fr += 2) {
      const t = fr / FPS, dt = 2 / FPS, [x, y] = p.at(t), [nx, ny] = p.at(t + dt), slow = Math.hypot(nx - x, ny - y) / dt < 60;
      if (!home && p.seen(t)) home = { x, y, free: !figs.some((f) => f.seen(t) && reach(f, f.hands(t), x, y) <= HELD.nearStart) };
      if (!p.seen(t) || !inView(fr, x, y - p.h / 2) || told(t, x, y) || rests(t, x, y, slow ? 600 : 200)) {
        still = 0;
        open = null;
        slip.clear();
        walkOpen = null;
        continue;
      }
      let near = Infinity, who = null, walker = null, worn = false;
      for (const f of figs) {
        if (!f.seen(t)) continue;
        const [cx, cy] = f.at(t);
        if (Math.abs(cx - x) > 700 * f.S) continue;
        const H = f.hands(t), g = f.gaitAt(t), v = reach(f, H, x, y);
        if (v < near) {
          near = v;
          who = f.id;
        }
        if (p.w >= 55 * f.S && Math.abs(H.head[0] - x) < 45 * f.S && y > H.head[1] - 60 * f.S && y < H.head[1] + 60 * f.S) {
          near = 0;
          who = f.id;
          worn = true;
        }
        if (g && !slow && Math.abs(cx - x) < 170 * f.S && cy - y > 40 && cy - y < 460 * f.S) {
          const [fx, fy] = f.at(t + dt);
          const go = Math.hypot(fx - cx, fy - cy), along = go && ((nx - x) * (fx - cx) + (ny - y) * (fy - cy)) / go;
          if (go && along > 0.25 * go && along < 2.2 * go) walker = { f, H };
        }
      }
      if (home.free && Math.hypot(x - home.x, y - home.y) < 14) {
        still = 0;
        open = null;
        continue;
      }
      if (walker && !worn && near < HELD.carry) {
        const L = slip.get(walker.f.id) || slip.set(walker.f.id, []).get(walker.f.id);
        L.push([t, ...walker.H.flatMap(([hx, hy]) => [hx - x, hy - y])]);
        while (L.length && t - L[0][0] > Math.max(HELD.walkSec, beat)) L.shift();
        const span = (c) => Math.max(...L.map((r) => r[c])) - Math.min(...L.map((r) => r[c]));
        const slide = Math.min(Math.hypot(span(1), span(2)), Math.hypot(span(3), span(4))) / walker.f.S;
        if (t - L[0][0] >= HELD.walkSec && slide > HELD.slip) {
          if (walkOpen) {
            walkOpen.to = t;
            walkOpen.px = Math.max(walkOpen.px, slide);
          } else found.push(walkOpen = { kind: "walk", id: p.id, who: walker.f.id, from: L[0][0], to: t, px: slide });
        }
      } else {
        slip.clear();
        walkOpen = null;
      }
      if (slow && near > HELD.reach) {
        if (!still) since = t;
        still += dt;
        if (still > HELD.stillSec) {
          if (open) {
            open.to = t + dt;
            open.px = Math.min(open.px, near);
          } else found.push(open = { kind: "still", id: p.id, who, from: since, to: t + dt, px: near });
        }
      } else {
        still = 0;
        open = null;
      }
    }
  }
  return { found: found.sort((a, b) => a.from - b.from), bad };
}
