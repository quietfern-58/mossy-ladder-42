import { FPS, beatFrames, frameOf, totalFrames } from "./timing.mjs";
import { propBox } from "./propbox.mjs";
export const HELD = { small: 260, reach: 28, slip: 26, touch: 10, slow: 330, sec: 0.4, secHand: 0.33, close: 60, trackMax: 3, jump: 120, level: 20, places: ["floor", "wall", "air"], pull: ["tug_pull", "tug_heave"] };
const inOut = (n) => (k) => k < 0.5 ? 0.5 * (2 * k) ** n : 1 - 0.5 * (2 - 2 * k) ** n;
const POW = { power1: 2, power2: 3, power3: 4, power4: 5, sine: 2 };
function easeOf(name) {
  const m = /^(power[1-4]|sine)\.(inOut|in|out)$/.exec(name || "");
  if (!m) return (k) => k;
  const n = POW[m[1]];
  return m[2] === "in" ? (k) => k ** n : m[2] === "out" ? (k) => 1 - (1 - k) ** n : inOut(n);
}
export function heldCheck(sheet, { poses, variants = {}, assetsDir, channelDir, inView = () => true }) {
  const tr = sheet.track, beat = beatFrames(tr.bpm) / FPS, end = totalFrames(tr) / FPS, P = poses.poses, G = poses.gaits;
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
  const N = Math.round(end * FPS), cutAt = new Set(acts.filter((a) => a.act === "cut" || a.act === "camera" && !(a.beats > 0.1)).flatMap((a) => {
    const f = Math.round(a.t * FPS);
    return [f - 1, f, f + 1];
  }));
  const dist = (b, x, y, hx, hy) => Math.hypot(Math.max(x + b.l - hx, hx - x - b.r, 0), Math.max(y + b.t - hy, hy - y - b.b, 0));
  for (const f of figs) {
    f.H = [];
    f.P = [];
    f.V = [];
    for (let i = 0; i <= N; i++) {
      const t = i / FPS;
      f.V.push(f.seen(t));
      f.P.push(f.at(t));
      f.H.push(f.hands(t));
    }
    f.K = Math.max(1, f.S);
  }
  const things = [];
  for (const p of sheet.props || []) {
    const b = propBox(p, assetsDir, channelDir), th = Object.assign(body(p), { box: b, floats: p.floats });
    if (!b) continue;
    th.big = b.r - b.l > HELD.small || b.b - b.t > HELD.small * 1.4;
    th.X = [];
    th.V = [];
    for (let i = 0; i <= N; i++) {
      th.X.push(th.at(i / FPS));
      th.V.push(th.seen(i / FPS));
    }
    things.push(th);
  }
  const EFFECT = /splash|foam|wave|dust|spark|smoke|steam|crumb|glow|light|spot|beam|sea|water|shadow|chalk|lines?$|dim|sun|cloud|eyes|mood|flame/i;
  const isRow = (r) => Array.isArray(r) && r.length >= 3 && r.slice(0, 3).every((v) => typeof v === "number");
  const addTrack = (p, name, rows, on, off) => {
    if (EFFECT.test(name)) return;
    const X = [], V = [];
    let j = 0;
    const k = p.scale || 1;
    for (let i = 0; i <= N; i++) {
      while (rows[j + 1] && rows[j + 1][0] <= i) j++;
      const a = rows[j], b = rows[j + 1], u = b && i >= a[0] ? (i - a[0]) / Math.max(1, b[0] - a[0]) : 0;
      X.push([(p.x || 0) + k * (a[1] + (b ? (b[1] - a[1]) * u : 0)), (p.y || 0) + k * (a[2] + (b ? (b[2] - a[2]) * u : 0))]);
      V.push(i >= (on ?? rows[0][0]) && i < (off ?? Infinity));
    }
    const root = name.split("[")[0], fl = p.floats && typeof p.floats === "object" && !Array.isArray(p.floats) ? p.floats[name] ?? p.floats[root] : p.floats;
    things.push({ id: `${p.id}.${name}`, o: p, X, V, mine: [], mv: [], track: true, floats: fl, box: { l: -35, r: 35, t: -35, b: 35 } });
  };
  for (const p of sheet.props || []) for (const [key, v] of Object.entries(p)) {
    if (!Array.isArray(v) || !v.length) continue;
    const rising = (R) => R.length > 1 && R.every((r, i) => isRow(r) && Number.isInteger(r[0]) && (!i || r[0] > R[i - 1][0]));
    if (rising(v)) addTrack(p, key, v);
    else v.forEach((o, i) => {
      if (!o || typeof o !== "object" || !Array.isArray(o.k)) return;
      if (rising(o.k)) addTrack(p, `${key}[${i}]`, o.k, o.on, o.off);
      else if (Number.isInteger(o.f0) && o.k.length > 1 && o.k.every((r) => Array.isArray(r) && typeof r[0] === "number" && typeof r[1] === "number")) addTrack(p, `${key}[${i}]`, o.k.map((r, n) => [o.f0 + n, r[0], r[1]]), o.f0, o.f0 + o.k.length);
    });
  }
  const ids = new Map([...things.filter((t) => !t.track), ...figs].map((b) => [b.id, b])), bad = [], found = [];
  const onStage = (f, i, x, y) => f.V[i] && inView(i, x, y);
  const levels = figs.flatMap((f) => [{ y: f.o.y, a: f.o.x, b: f.o.x, i: 0 }, ...f.mv.flatMap((m, i) => [...(f.mv[i + 1]?.t0 ?? end) - m.t1 > 0.3 ? [{ y: m.y1, a: m.x1, b: m.x1, i: Math.round(m.t1 * FPS) }] : [], ...m.gait && Math.abs(m.y1 - m.y0) < 10 ? [{ y: m.y1, a: Math.min(m.x0, m.x1), b: Math.max(m.x0, m.x1), i: Math.round(m.t1 * FPS) }] : []])]);
  const same = (a, b, i) => {
    const p = a[i], q = b[i];
    return p && q ? [p, q] : null;
  };
  for (const p of things) {
    const { X, V, box: b } = p, v = (i) => i > 0 && i < N ? Math.hypot(X[i + 1][0] - X[i - 1][0], X[i + 1][1] - X[i - 1][1]) * FPS / 2 : 0;
    p.by = new Array(N + 1).fill(null);
    p.near = new Array(N + 1).fill(null);
    if (!p.big) for (const f of figs) for (let i = 0; i <= N; i++) {
      if (!V[i] || !f.V[i]) continue;
      const [x, y] = X[i];
      if (Math.abs(f.P[i][0] - x) > 700 * f.K) continue;
      const H = f.H[i], span = (get, i0, i1) => {
        let lx = 1e9, hx = -1e9, ly = 1e9, hy = -1e9;
        for (let j = Math.max(0, i0); j <= Math.min(N, i1); j++) {
          if (!V[j]) continue;
          const q = get(f.H[j]);
          lx = Math.min(lx, q[0] - X[j][0]);
          hx = Math.max(hx, q[0] - X[j][0]);
          ly = Math.min(ly, q[1] - X[j][1]);
          hy = Math.max(hy, q[1] - X[j][1]);
        }
        return Math.hypot(hx - lx, hy - ly);
      }, keeps = (get) => Math.min(span(get, i - 5, i), span(get, i, i + 5));
      for (const k of [0, 1]) {
        const d = dist(b, x, y, H[k][0], H[k][1]);
        if (!p.near[i] || d < p.near[i].d) p.near[i] = { d, who: f.id };
        if (!p.by[i] && d <= HELD.reach * f.K && keeps((h) => h[k]) <= HELD.slip * f.K) p.by[i] = f.id;
      }
      if (!p.by[i] && dist(b, x, y, H.head[0], H.head[1]) <= 34 * f.K && keeps((h) => h.head) <= HELD.slip * f.K) p.by[i] = f.id;
    }
    for (let i = 0; i <= N; ) {
      if (!p.by[i]) {
        i++;
        continue;
      }
      let j = i;
      while (j <= N && p.by[j]) j++;
      if (j - i < HELD.touch && i && j <= N && V[i - 1] && V[j] && v(i - 1) < HELD.slow && v(j) < HELD.slow) for (let q = i; q < j; q++) p.by[q] = null;
      i = j;
    }
    let run = 0, x0 = null;
    p.handled = false;
    for (let i = 0; i <= N; i++) {
      if (p.by[i] && V[i]) {
        if (!run) x0 = X[i];
        run++;
        if (run >= 5 && Math.hypot(X[i][0] - x0[0], X[i][1] - x0[1]) > 40) {
          p.handled = true;
          break;
        }
      } else run = 0;
    }
    p.v = v;
  }
  const spots = [];
  for (const p of things) if (!p.big) {
    let a = null;
    for (let i = 0; i <= N + 1; i++) {
      const ok = i <= N && p.V[i] && !p.by[i] && (a == null || Math.hypot(p.X[i][0] - p.X[a][0], p.X[i][1] - p.X[a][1]) < 1.5);
      if (ok && a == null) a = i;
      else if (!ok && a != null) {
        if (i - a >= 8) spots.push({ id: p.id, x: p.X[a][0], y: p.X[a][1] + p.box.b, n: i - a });
        a = i <= N && p.V[i] && !p.by[i] ? i : null;
      }
    }
  }
  const leap = (X, V, i, view) => V[i] && V[i - 1] && Math.hypot(X[i][0] - X[i - 1][0], X[i][1] - X[i - 1][1]) > HELD.jump && inView(i, ...X[i]);
  const change = [];
  for (let i = 1; i <= N; i++) if (figs.some((f) => leap(f.P, f.V, i)) || things.filter((q) => leap(q.X, q.V, i)).length > 2) change[i - 1] = change[i] = change[i + 1] = true;
  for (const p of things) {
    const { X, V, box: b } = p, says = [{ i: -1, on: p.o.on, by: p.o.held_by, start: true }, ...p.mine.filter((a2) => (a2.act === "move" || a2.act === "spawn") && ("on" in a2 || "held_by" in a2)).map((a2) => ({ i: Math.round(a2.t * FPS), until: Math.round((a2.act === "move" ? a2.t + (a2.beats || 0) * beat : a2.t) * FPS), on: a2.on, by: a2.held_by, bar: a2.bar }))].filter((s) => typeof s.on === "string" || typeof s.by === "string" || !s.start);
    if (!p.track) for (const s of says) {
      if (typeof s.on === "string" && !HELD.places.includes(s.on) && !ids.has(s.on)) bad.push({ id: p.id, bar: s.bar, msg: `"on": "${s.on}" is not a prop, a cast member, ${HELD.places.join(", ")}` });
      if (typeof s.by === "string" && !figs.some((f) => f.id === s.by)) bad.push({ id: p.id, bar: s.bar, msg: `"held_by": "${s.by}" is not a cast member` });
    }
    if (p.big || p.floats === true || p.track && !p.handled) continue;
    if (!p.track && !p.mv.some((m) => Math.hypot(m.x1 - m.x0, m.y1 - m.y0) > 40)) continue;
    const free = (i) => Array.isArray(p.floats) && p.floats.some(([a2, z2]) => i / FPS >= a2 && i / FPS <= z2);
    let anchor = 0;
    const told = (i) => {
      if (p.track) return false;
      const s = says.filter((q) => q.i <= i).at(-1);
      if (!s) return false;
      if (i < (s.until ?? 0)) return true;
      const [x, y] = X[i], f = typeof s.by === "string" && ids.get(s.by);
      if (f?.H) {
        const [cx, cy] = f.P[i];
        return Math.abs(x - cx) < 190 * f.S + (b.r - b.l) / 2 && y > cy - 420 * f.S && y + b.t < cy + 20;
      }
      if (typeof s.on !== "string") return false;
      if (s.on === "air") return true;
      const o = ids.get(s.on), at = (q, j2) => q.P?.[j2] ?? q.X[j2], j = Math.max(0, s.until ?? 0, s.start ? anchor : 0), [ox, oy] = o ? at(o, i) : [0, 0], [px2, py] = o ? at(o, j) : [0, 0];
      return (!o || o.V[i]) && Math.hypot(x - X[j][0] - (ox - px2), y - X[j][1] - (oy - py)) < 14;
    };
    const rests = (i, slow) => {
      const x = X[i][0] + (b.l + b.r) / 2, y = X[i][1] + b.b, side = slow ? 600 : 200;
      if (levels.some((l) => (p.track ? l.y - y > -HELD.level - 35 && l.y - y < 90 : Math.abs(l.y - y) <= HELD.level) && x > l.a - side && x < l.b + side)) return true;
      if (slow && p.v(i) < 4) {
        const L = spots.filter((s) => Math.abs(s.y - y) <= 6);
        if (L.some((s) => s.id !== p.id && Math.abs(s.x - x) < 900) || L.filter((s) => s.id === p.id && Math.abs(s.x - X[i][0]) < 4).reduce((n, s) => n + s.n, 0) >= 3 * FPS) return true;
      }
      return things.some((q) => {
        if (q === p || q.track !== p.track && !q.box || !q.V[i] || q.floats === true) return false;
        const [qx, qy] = q.X[i];
        if (x < qx + q.box.l - 10 || x > qx + q.box.r + 10) return false;
        const top = qy + q.box.t, little = !q.big;
        if (q.box.r - q.box.l > 1500 || q.track && !p.track) return false;
        return y >= top - 14 && y <= (little ? qy + q.box.b + 6 : top + 30) && (!little || q.by[i] || !p.by[i]) && !(little && p.track && q.track && y < qy - 5);
      });
    };
    let a = null, z = 0, px = Infinity, who = null, home = null;
    const close = () => {
      const beside = (i) => {
        for (let j = i - 15; j <= i + 15; j++) if (p.by[j]) return true;
        return false;
      };
      if (a != null && z - a + 1 >= (px <= HELD.reach * 1.5 ? HELD.secHand : HELD.sec) * FPS && (p.handled || px <= HELD.close) && !(p.track && (z - a > HELD.trackMax * FPS || !beside(a) && !beside(z)))) found.push({ kind: "air", id: p.id, who, from: a / FPS, to: (z + 1) / FPS, px });
      a = null;
      px = Infinity;
      who = null;
    };
    for (let i = 0; i <= N; i++) {
      if (i && Math.hypot(X[i][0] - X[i - 1][0], X[i][1] - X[i - 1][1]) > 1500) {
        anchor = i;
        home = null;
      }
      const [x, y] = X[i], view = V[i] && inView(i, x + (b.l + b.r) / 2, y + (b.t + b.b) / 2);
      if (i > 1 && i < N - 1 && p.handled && view && V[i - 1] && !cutAt.has(i) && !change[i] && !free(i)) {
        const d = Math.hypot(x - X[i - 1][0], y - X[i - 1][1]), va = Math.hypot(X[i - 1][0] - X[i - 2][0], X[i - 1][1] - X[i - 2][1]), vb = Math.hypot(X[i + 1][0] - x, X[i + 1][1] - y);
        if (d > HELD.jump && d < 1500 && va < d / 3 && vb < d / 3 && inView(i - 1, ...X[i - 1])) found.push({ kind: "jump", id: p.id, from: i / FPS, to: i / FPS, px: d });
      }
      if (!home && V[i]) home = { x, y, free: !(p.near[i]?.d <= 160) };
      const speed = p.v(i), slow = speed < HELD.slow, up = !view || p.by[i] || !slow || free(i) || home?.free && Math.hypot(x - home.x, y - home.y) < 14 || told(i) || rests(i, speed < 60);
      if (!up) {
        if (a == null) a = i;
        z = i;
        if (p.near[i] && p.near[i].d < px) {
          px = p.near[i].d;
          who = p.near[i].who;
        }
      } else if (a != null && (!view || i - z > 2)) close();
    }
    close();
  }
  const boxOf = (g, i) => dist.bind(null, { l: -45 * g.S, r: 45 * g.S, t: -400 * g.S, b: 0 }, ...g.P[i]);
  const rope = (q) => /line|rope|chain|cable|leash|string|wire/i.test(`${q.o.type}:${q.o.kind || ""}`), graspable = things.filter((q) => (!q.track || q.handled) && q.box.r - q.box.l < 700);
  for (const f of figs) {
    const empty = [];
    for (const s of f.mine.filter((q) => q.act === "pose" && HELD.pull.includes(q.pose) && !q.grips)) {
      const next = f.mine.find((q) => q.t > s.t && (q.act === "pose" || q.act === "move" && q.gait && q.gait !== "none")), i0 = Math.round((s.t + 0.12) * FPS), i1 = Math.min(N, Math.round((next?.t ?? end) * FPS));
      const gap = (q, i) => Math.min(...[f.H[i][0], f.H[i][1]].map(([hx, hy]) => q.H ? Math.min(boxOf(q, i)(hx, hy), ...[q.H[i][0], q.H[i][1]].map(([gx, gy]) => Math.hypot(gx - hx, gy - hy))) : dist(q.box, ...q.X[i], hx, hy)));
      for (let i = i0; i < i1; i++) {
        if (!f.V[i] || !inView(i, ...f.P[i])) continue;
        let d = Infinity, w = null, mate = false, cord = false;
        for (const q of [...figs, ...graspable]) {
          if (q === f || !q.V[i]) continue;
          if (!q.H && rope(q) && inView(i, ...q.X[i])) cord = true;
          const g = gap(q, i);
          if (q.H && g < 320 * f.K) mate = true;
          if (g < d) {
            d = g;
            w = q.id;
          }
        }
        if (d > 45 * f.K && mate && !cord) empty.push({ i, d, w });
      }
    }
    for (let a = 0, longest = null; a <= empty.length; ) {
      if (a === empty.length) {
        if (longest) found.push(longest);
        break;
      }
      let z = a;
      while (z + 1 < empty.length && empty[z + 1].i - empty[z].i <= 6) z++;
      if (z - a + 1 >= HELD.sec * FPS) {
        const m = empty.slice(a, z + 1).reduce((p, q) => q.d < p.d ? q : p);
        if (longest) longest.more = (longest.more || 0) + 1;
        else longest = { kind: "pull", id: f.id, who: m.w, from: empty[a].i / FPS, to: (empty[z].i + 1) / FPS, px: m.d };
      }
      a = z + 1;
    }
  }
  return { found: found.sort((p, q) => p.from - q.from), bad };
}
