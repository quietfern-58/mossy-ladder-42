import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
const cache = /* @__PURE__ */ new Map();
function kitFor(assetsDir, channelDir) {
  const key = assetsDir + "|" + channelDir;
  if (cache.has(key)) return cache.get(key);
  const node = () => {
    const a = {};
    return { style: {}, children: [], childNodes: [], attrs: a, setAttribute(k, v) {
      a[k] = String(v);
    }, getAttribute: (k) => a[k] ?? null, appendChild(c) {
      this.children.push(c);
      return c;
    }, insertBefore(c) {
      this.children.push(c);
      return c;
    }, removeChild() {
    }, remove() {
    }, querySelector: () => null, querySelectorAll: () => [], cloneNode: () => node(), getBBox: () => ({ x: 0, y: 0, width: 0, height: 0 }), classList: { add() {
    }, remove() {
    } }, addEventListener() {
    } };
  };
  const quiet = { log() {
  }, warn() {
  }, error() {
  }, info() {
  } }, ctx = { console: quiet, Math, document: { createElementNS: node, createElement: node, createTextNode: node, getElementById: () => null, body: node(), head: node() } };
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  const run = (f) => {
    try {
      vm.runInContext(fs.readFileSync(f, "utf8"), ctx, { filename: f, timeout: 2e3 });
    } catch {
    }
  };
  run(path.join(assetsDir, "shared/sets/sets.js"));
  const P = ctx.P3Set;
  if (P) try {
    P.load(JSON.parse(fs.readFileSync(path.join(assetsDir, "shared/sets/catalog.json"), "utf8")));
  } catch {
  }
  const dir = channelDir && path.join(channelDir, "props");
  if (P && dir && fs.existsSync(dir)) for (const f of fs.readdirSync(dir).filter((n) => n.endsWith(".js")).sort()) run(path.join(dir, f));
  cache.set(key, P || null);
  return P || null;
}
export function propBox(p, assetsDir, channelDir) {
  const type = String(p.type), base = channelDir && path.join(channelDir, "props", type.split("/").pop()), k = p.scale || 1;
  if (base && fs.existsSync(base + ".svg")) {
    const v = /viewBox="([^"]+)"/.exec(fs.readFileSync(base + ".svg", "utf8"));
    if (!v) return null;
    const [, , w0, h0] = v[1].split(/[\s,]+/).map(Number), w = (p.w ?? w0) * k, h = p.h != null ? p.h * k : w * h0 / w0;
    return { l: -w / 2, r: w / 2, t: -h, b: 0 };
  }
  const P = kitFor(assetsDir, channelDir);
  if (!P) return null;
  try {
    const o = P.createProp(JSON.parse(JSON.stringify(p))).outline, xs = [...o].map((q) => q[0] * k), ys = [...o].map((q) => q[1] * k), box = { l: Math.min(...xs), r: Math.max(...xs), t: Math.min(...ys), b: Math.max(...ys) };
    return Object.values(box).every(Number.isFinite) && box.r - box.l > 0 ? box : null;
  } catch {
    return null;
  }
}
