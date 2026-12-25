import { FPS, beatFrames, frameOf, totalFrames } from "./timing.mjs";
const T = { far: 1500, soon: 3, stays: 1 };
export function hideCheck(sheet) {
  const tr = sheet.track, end = totalFrames(tr), wd = sheet.set?.world || [1080, 1920], by = /* @__PURE__ */ new Map(), gone = /* @__PURE__ */ new Map(), out = [];
  const away = ([x, y]) => x < -T.far || y < -T.far || x > wd[0] + T.far || y > wd[1] + T.far;
  let i = 0;
  for (const b of sheet.bars || []) for (const a of b.do || []) {
    const t = frameOf(tr, b.bar, 1) + ((a.at ?? 1) - 1) * beatFrames(tr.bpm);
    if (a.act === "move" && a.who && Array.isArray(a.to)) (by.get(a.who) || by.set(a.who, []).get(a.who)).push({ t, to: a.to, i: i++ });
    if (a.act === "remove" && a.id) gone.set(a.id, Math.min(t, gone.get(a.id) ?? Infinity));
  }
  for (const [id, list] of by) {
    list.sort((p, q) => p.t - q.t || p.i - q.i);
    list.forEach((m, k) => {
      if (!away(m.to)) return;
      const n = list[k + 1], p = list[k - 1], f = Math.round(m.t);
      if (p && !away(p.to) && m.t - p.t < 1e-3) out.push({ level: "WARN", id, f, same: true });
      if (!n || away(n.to) || n.t - m.t > T.soon || (gone.get(id) ?? Infinity) <= n.t + T.soon) return;
      const next = Math.min(list[k + 2]?.t ?? Infinity, gone.get(id) ?? Infinity, end);
      out.push({ level: (next - n.t) / FPS >= T.stays ? "FAIL" : "WARN", id, f, back: Math.round(n.t), until: Math.round(next) });
    });
  }
  return out.sort((p, q) => p.f - q.f);
}
