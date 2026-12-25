import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import zlib from "node:zlib";
import crypto from "node:crypto";
import { spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { FPS } from "./lib/timing.mjs";
import { withRenderSlot } from "./lib/queue.mjs";
const HERE = path.dirname(fileURLToPath(import.meta.url)), P3 = path.resolve(HERE, ".."), ROOT = path.resolve(P3, "..");
const GW = 108, GH = 192, STEP = 4;
const CACHE = path.join(P3, "build", "_preflight");
function pngLuma(buf) {
  let p = 8, w = 0, h = 0, ch = 0;
  const idat = [];
  while (p < buf.length) {
    const len = buf.readUInt32BE(p), type = buf.toString("latin1", p + 4, p + 8), d = buf.subarray(p + 8, p + 8 + len);
    if (type === "IHDR") {
      w = d.readUInt32BE(0);
      h = d.readUInt32BE(4);
      ch = d[9] === 6 ? 4 : d[9] === 2 ? 3 : 0;
      if (d[8] !== 8 || !ch || d[12]) throw new Error("unexpected PNG format");
    } else if (type === "IDAT") idat.push(d);
    p += 12 + len;
  }
  const raw = zlib.inflateSync(Buffer.concat(idat)), st = w * ch, out = new Float32Array(w * h);
  let prev = Buffer.alloc(st);
  for (let y = 0; y < h; y++) {
    const f = raw[y * (st + 1)], row = raw.subarray(y * (st + 1) + 1, (y + 1) * (st + 1));
    for (let x = 0; x < st; x++) {
      const a = x >= ch ? row[x - ch] : 0, b = prev[x], c = x >= ch ? prev[x - ch] : 0;
      if (f === 1) row[x] += a;
      else if (f === 2) row[x] += b;
      else if (f === 3) row[x] += a + b >> 1;
      else if (f === 4) {
        const q = a + b - c, pa = Math.abs(q - a), pb = Math.abs(q - b), pc = Math.abs(q - c);
        row[x] += pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
    }
    for (let x = 0; x < w; x++) out[y * w + x] = 0.2126 * row[x * ch] + 0.7152 * row[x * ch + 1] + 0.0722 * row[x * ch + 2];
    prev = row;
  }
  return { w, h, px: out };
}
function findBrowser() {
  if (process.env.HYPERFRAMES_BROWSER_PATH) return process.env.HYPERFRAMES_BROWSER_PATH;
  const base = path.join(os.homedir(), ".cache", "hyperframes", "chrome", "chrome-headless-shell"), found = [];
  const walk = (d, n) => {
    if (n > 3 || !fs.existsSync(d)) return;
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const f = path.join(d, e.name);
      if (e.isDirectory()) walk(f, n + 1);
      else if (/^chrome-headless-shell(\.exe)?$/.test(e.name)) found.push(f);
    }
  };
  walk(base, 0);
  return found.sort((a, b) => a.localeCompare(b, "en", { numeric: true })).pop() || null;
}
export const available = () => !!findBrowser() && fs.existsSync(path.join(ROOT, "node_modules", "puppeteer-core", "package.json"));
async function headsAndNames(page, n) {
  const chars = await page.evaluate(() => {
    const op = (e) => {
      const v = e.style.opacity || e.getAttribute("opacity");
      return v === "" || v == null ? 1 : +v;
    };
    const seen = (e) => {
      for (; e && e.nodeType === 1 && e !== document.body; e = e.parentNode) if (op(e) < 0.3 || e.style.visibility === "hidden" || e.style.display === "none") return false;
      return true;
    };
    const ch = [...document.querySelectorAll("g.char")].map((g) => ({ id: g.id.replace("char-", ""), g, h: [...g.querySelectorAll("g")].find((e) => e._p3j === "head") })).filter((c) => c.h);
    for (const c of ch) c.h = [...c.h.children].find((e) => e.tagName === "g") || c.h;
    const lab = [...document.querySelectorAll("#labels *")].filter((e) => !e.children.length && e.textContent.trim()), tl = window.__timelines.main, R = Math.round;
    window.__heads = (f) => {
      tl.totalTime(Math.max(2e-3, f / 30), true);
      const o = [];
      for (const c of ch) {
        if (!seen(c.g)) continue;
        const m = c.h.getScreenCTM();
        if (!m) continue;
        const x = m.c * -29 + m.e, y = m.d * -29 + m.f, r = 26 * Math.hypot(m.a, m.b), d = Math.max(-x, x - 1080, -y, y - 1920);
        o.push([`head ${c.id}`, d >= 900 ? "FAR" : d > 0 ? "OUT" : d > -r / 3 ? "CUT" : d > -r ? "edge" : "in", R(x), R(y)]);
      }
      for (const e of lab) {
        if (!seen(e)) continue;
        const g = document.createRange();
        g.selectNodeContents(e);
        const b = g.getBoundingClientRect();
        if (!b.width) continue;
        const d = Math.max(-b.left, b.right - 1080, -b.top, b.bottom - 1920), gone = b.right < 0 || b.left > 1080 || b.bottom < 0 || b.top > 1920;
        o.push([`name ${e.textContent.trim()}`, gone ? d >= 900 ? "FAR" : "OUT" : d > 8 ? "CUT" : "in", R((b.left + b.right) / 2), R(b.top)]);
      }
      return o;
    };
    return ch.length;
  });
  const track = /* @__PURE__ */ new Map(), found = [];
  for (let f0 = 0; f0 < n; f0 += 60) {
    const part = await page.evaluate((a, b) => {
      const r = [];
      for (let f = a; f < b; f += 2) r.push([f, window.__heads(f)]);
      return r;
    }, f0, Math.min(n, f0 + 60));
    for (const [f, list] of part) for (const [who, st, x, y] of list) {
      let t = track.get(who);
      if (!t || f - t.last > 2) {
        t = { coming: st !== "in" && f > 0 || st === "OUT" || st === "FAR", run: null };
        track.set(who, t);
      }
      t.last = f;
      if (st === "in") t.coming = false;
      const bad = !t.coming && (st === "OUT" || st === "CUT");
      if (bad && t.run && f - t.run.z <= 2) {
        t.run.z = f;
        if (st === "OUT") t.run.how = "OUT";
      } else if (bad) found.push(t.run = { who, how: st, a: f, z: f, x, y });
      else t.run = null;
    }
  }
  return { chars, found: found.filter((r) => r.z - r.a + 2 >= 4).map((r) => ({ ...r, z: r.z + 1 })) };
}
async function motion(page, n) {
  await page.evaluate(() => {
    const root = document.getElementById("root"), tl = window.__timelines.main, world = document.getElementById("world"), rec = new MutationObserver(() => {
    });
    rec.observe(root, { attributes: true, attributeOldValue: true, childList: true, characterData: true, subtree: true });
    const black = document.getElementById("black"), op = (e) => {
      const v = e.style ? e.style.opacity || e.getAttribute("opacity") : "";
      return v === "" || v == null ? 1 : +v;
    };
    const shown = (e) => {
      let o = 1;
      for (; e && e.nodeType === 1 && e !== document.body; e = e.parentNode) {
        if (e.style.visibility === "hidden" || e.style.display === "none") return 0;
        o *= op(e);
        if (o < 0.01) return 0;
      }
      return o;
    };
    const cam = () => {
      const m = world.getScreenCTM();
      return [[0, 0], [1080, 0], [0, 1920], [1080, 1920]].map(([x, y]) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]);
    };
    const far = (a, b) => a.reduce((s, p, i) => s + Math.hypot(p[0] - b[i][0], p[1] - b[i][1]), 0) / a.length;
    const look2 = (e) => {
      const o = shown(e);
      if (!o) return { o: 0 };
      let p;
      if (e.getScreenCTM && e.getBBox) {
        let b;
        try {
          b = e.getBBox();
        } catch {
          return { o: 0 };
        }
        const m = e.getScreenCTM();
        if (!m || !(b.width + b.height)) return { o: 0 };
        p = [[b.x, b.y], [b.x + b.width, b.y], [b.x, b.y + b.height], [b.x + b.width, b.y + b.height]].map(([x, y]) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]);
      } else {
        const b = e.getBoundingClientRect();
        if (!(b.width + b.height)) return { o: 0 };
        p = [[b.left, b.top], [b.right, b.top], [b.left, b.bottom], [b.right, b.bottom]];
      }
      const xs = p.map((q) => q[0]), ys = p.map((q) => q[1]), w = Math.min(1080, Math.max(...xs)) - Math.max(0, Math.min(...xs)), h = Math.min(1920, Math.max(...ys)) - Math.max(0, Math.min(...ys));
      return w <= 0 || h <= 0 ? { o: 0 } : { o, p, w, h };
    };
    const go = (f) => {
      tl.totalTime(Math.max(2e-3, f / 30), true);
    };
    let last = null, was = null;
    go(0);
    rec.takeRecords();
    window.__still = (f) => {
      if (was !== f - 1) {
        go(f - 1);
        last = cam();
        rec.takeRecords();
      }
      go(f);
      was = f;
      const c = cam(), cd = far(c, last);
      last = c;
      const hit = /* @__PURE__ */ new Map();
      for (const r of rec.takeRecords()) {
        const e = r.target.nodeType === 1 ? r.target : r.target.parentNode;
        if (e === black) continue;
        if (r.type === "attributes" && e.getAttribute(r.attributeName) === r.oldValue && !hit.has(e)) {
          hit.set(e, null);
          continue;
        }
        hit.set(e, r.type === "attributes" && (r.attributeName === "style" || r.attributeName === "transform" || r.attributeName === "opacity") ? hit.get(e) || "move" : "shape");
      }
      let area = cd * 3e4;
      if (area > 4e3) return 9;
      const now = [...hit].filter((x) => x[1]).map(([e, k]) => [e, k, look2(e)]);
      go(f - 1);
      const old = now.map(([e]) => look2(e));
      go(f);
      rec.takeRecords();
      now.forEach(([, k, b], i) => {
        const a = old[i];
        if (!a.o && !b.o) return;
        const q = b.o ? b : a, edge = 2 * (q.w + q.h);
        area += Math.abs((a.o || 0) - (b.o || 0)) * q.w * q.h * 0.5 + (a.p && b.p ? Math.min(far(a.p, b.p), 40) * edge * Math.min(a.o, b.o) : 0) + (k === "shape" ? edge * 0.5 : 0);
      });
      return +(area * 60 / 2073600).toFixed(4);
    };
  });
  const out = [null];
  for (let f0 = 1; f0 < n; f0 += 60) out.push(...await page.evaluate((a, b) => {
    const r = [];
    for (let f = a; f < b; f++) r.push(window.__still(f));
    return r;
  }, f0, Math.min(n, f0 + 60)));
  return out;
}
export async function look(sheetPath, { pictures = true, say = () => {
} } = {}) {
  try {
    os.setPriority(0, os.constants.priority.PRIORITY_BELOW_NORMAL);
  } catch {
  }
  const id = path.basename(sheetPath).replace(/\.json$/i, "").replace(/[^A-Za-z0-9_-]/g, "_"), dir = path.join(CACHE, id);
  const b = spawnSync(process.execPath, [path.join(HERE, "build_short.mjs"), path.resolve(sheetPath), "--skip-validate", "--out", dir], { encoding: "utf8" });
  if (b.status !== 0) throw new Error("the sheet does not build: " + (b.stderr || b.stdout).trim().split("\n").pop());
  const page0 = path.join(dir, "index.html");
  fs.writeFileSync(page0, fs.readFileSync(page0, "utf8").replace(/<audio[^>]*><\/audio>/g, ""));
  const h = crypto.createHash("sha256").update(fs.readFileSync(fileURLToPath(import.meta.url)));
  const add = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true }).sort((x, y) => x.name < y.name ? -1 : 1)) {
      const f = path.join(d, e.name);
      if (e.isDirectory()) add(f);
      else h.update(e.name).update(fs.readFileSync(f));
    }
  };
  add(dir);
  const key = h.update(`${pictures}`).digest("hex"), memo = path.join(CACHE, id + ".result.json");
  try {
    const m = JSON.parse(fs.readFileSync(memo, "utf8"));
    if (m.key === key) return { ...m, cached: true };
  } catch {
  }
  const puppeteer = (await import(pathToFileURL(path.join(ROOT, "node_modules", "puppeteer-core", "lib", "puppeteer", "puppeteer-core.js")).href)).default;
  return withRenderSlot({ id: "look_" + id, sheet: path.relative(ROOT, path.resolve(sheetPath)), channel: "preflight", output: "(no file)", requestedBy: process.env.P3_REQUESTED_BY || "preflight" }, async () => {
    const began = Date.now(), since = () => Math.round((Date.now() - began) / 1e3);
    const browser = await puppeteer.launch({ executablePath: findBrowser(), headless: "shell", timeout: 3e5, protocolTimeout: 12e5, args: ["--allow-file-access-from-files", "--force-color-profile=srgb", "--hide-scrollbars", "--mute-audio", "--disable-gpu", ...process.env.CI ? ["--no-sandbox"] : []] });
    try {
      say(`browser started after ${since()} s`);
      const page = await browser.newPage(), errs = [];
      page.on("pageerror", (e) => errs.push(e.message));
      await page.evaluateOnNewDocument(() => {
        window.__timelines = window.__timelines || {};
      });
      await page.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });
      await page.goto(pathToFileURL(path.join(dir, "index.html")).href, { waitUntil: "domcontentloaded", timeout: 12e5 });
      await page.evaluate(() => document.fonts.ready.then(() => 1));
      const info = await page.evaluate(() => ({ ok: !!(window.__timelines && window.__timelines.main), n: window.P3_DATA && P3_DATA.timing.totalFrames, stills: window.P3_STILLS || [] }));
      if (!info.ok) throw new Error("the page has no timeline: " + (errs[0] || "unknown"));
      say(`page ready after ${since()} s`);
      const cdp = await page.createCDPSession(), n = info.n;
      const shot = async (f, w, h2) => {
        await page.evaluate((t) => {
          window.__timelines.main.totalTime(t, false);
          return new Promise((r2) => requestAnimationFrame(() => r2(1)));
        }, f / FPS);
        const r = await cdp.send("Page.captureScreenshot", { format: "png", optimizeForSpeed: true }), g = pngLuma(Buffer.from(r.data, "base64"));
        if (g.w !== w || g.h !== h2) throw new Error(`picture is ${g.w}x${g.h}, expected ${w}x${h2}`);
        if (process.env.P3_LOOK_SAVE && f % 20 === 0) fs.writeFileSync(path.join(process.env.P3_LOOK_SAVE, `f${f}_${w}.png`), Buffer.from(r.data, "base64"));
        return g.px;
      };
      const mean = (px) => px.reduce((x, y) => x + y, 0) / px.length;
      const size = async (w, h2) => {
        await page.setViewport({ width: w, height: h2, deviceScaleFactor: 1 });
        await page.evaluate((k) => document.documentElement.style.setProperty("--look", k), w / 1080);
      };
      const t1 = Date.now(), heads = await headsAndNames(page, n), out = { key, n, heads, stills: info.stills.map((s) => [Math.round(s.t0 * FPS), Math.round(s.t1 * FPS)]) };
      say(`heads and names: ${Math.round((Date.now() - t1) / 1e3)} s`);
      const t4 = Date.now();
      out.motion = await motion(page, n);
      say(`motion of every frame: ${Math.round((Date.now() - t4) / 1e3)} s`);
      if (pictures) {
        await page.addStyleTag({ content: "html,body{overflow:hidden!important}#root{position:absolute!important;left:0;top:0;width:1080px!important;height:1920px!important;transform:scale(var(--look));transform-origin:0 0}" });
        const t3 = Date.now();
        await size(GW, GH);
        const m = /* @__PURE__ */ new Map(), pic = /* @__PURE__ */ new Map(), at = async (f) => {
          if (!m.has(f)) {
            const px = await shot(f, GW, GH);
            pic.set(f, px);
            m.set(f, mean(px));
          }
          return m.get(f);
        };
        const same = (f, g) => {
          const x = pic.get(f), y = pic.get(g);
          let d = 0;
          for (let k = 0; k < x.length; k++) d += Math.abs(x[k] - y[k]);
          return d / x.length < 0.03;
        };
        for (let f = 0; f < n; f += STEP) await at(f);
        out.rises = [];
        for (let f = STEP; f < n; f += STEP) if (m.get(f) - m.get(f - STEP) > 1.2) {
          const mid = (v) => [...v].sort((x, y) => x - y)[v.length >> 1] ?? 0, step = async (g) => await at(g) - await at(g - 1);
          for (let g = f - STEP + 1; g <= f; g++) {
            const d = await step(g);
            if (d < 1) continue;
            const near = [];
            for (let k = Math.max(1, g - 15); k <= Math.min(n - 1, g + 15); k++) if (k !== g) near.push(await step(k));
            const med = mid(near), sigma = 1.4826 * mid(near.map((x) => Math.abs(x - med)));
            if (d - med > 1) out.rises.push({ f: g, d: +d.toFixed(2), over: +(d - med).toFixed(2), sigma: +sigma.toFixed(3) });
          }
        }
        const flat = /* @__PURE__ */ new Set();
        for (const f of pic.keys()) for (const g of [1, STEP]) if (pic.has(f - g) && same(f, f - g)) {
          for (let k = f - g + 1; k <= f; k++) if (out.motion[k] > 1) flat.add(k);
        }
        out.flat = [...flat].sort((x, y) => x - y);
        out.means = [...m].sort((x, y) => x[0] - y[0]).map(([f, v]) => [f, +v.toFixed(2)]);
        say(`brightness: ${m.size} small pictures, ${Math.round((Date.now() - t3) / 1e3)} s`);
      }
      out.seconds = Math.round((Date.now() - began) / 1e3);
      fs.writeFileSync(memo, JSON.stringify(out));
      return out;
    } finally {
      await browser.close().catch(() => {
      });
    }
  });
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const a = process.argv.slice(2), opt = (k) => {
    const i = a.indexOf(k);
    return i < 0 ? void 0 : a[i + 1];
  };
  if (!a[0]) {
    console.error("usage: preflight.mjs <sheet.json> [--quick] [--json out.json]");
    process.exit(2);
  }
  const r = await look(a[0], { pictures: !a.includes("--quick"), say: console.log });
  for (const h of r.heads.found) console.log(`  ${h.how.padEnd(4)} ${h.who.padEnd(18)} ${(h.a / FPS).toFixed(2)}-${((h.z + 1) / FPS).toFixed(2)} s  at ${h.x},${h.y}`);
  if (opt("--json")) fs.writeFileSync(opt("--json"), JSON.stringify(r));
  console.log(`${r.n} frames, ${r.seconds} s${r.cached ? " (kept from last time)" : ""}`);
}
