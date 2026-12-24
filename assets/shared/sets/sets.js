(function(root) {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var SW = 1080, SH = 1920;
  var CX = 540, CY = 960;
  var FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif";
  var uid = 0;
  var CATALOG = { version: "p3-sets/1", default_accent: "#F2B544", safe_area: { x: [80, 1e3], y: [260, 1480] }, palettes: { slate: { desc: "Cold blue-grey dusk. The neutral default.", sky: ["#1d2533", "#131923", "#0b0f16", "#05070a"], horizon: "#3a4963", far: "#1d2533", mid: "#121822", fog: "#8297b8", light: "#e9f0fc", prop: "#283041", rim: "#a3b6d6" }, ink: { desc: "Deep navy night.", sky: ["#1a1f3e", "#101429", "#090c19", "#04050b"], horizon: "#313d78", far: "#19203d", mid: "#0f1328", fog: "#7686c8", light: "#e6ebff", prop: "#232a45", rim: "#9daae4" }, plum: { desc: "Violet dusk, regal or uneasy.", sky: ["#271a30", "#181120", "#0f0a15", "#060408"], horizon: "#4d3059", far: "#24192b", mid: "#160e1b", fog: "#a88dbb", light: "#f7ebff", prop: "#2f2437", rim: "#c8a9da" }, teal: { desc: "Cold sea-green, calm and clinical.", sky: ["#13272a", "#0c1a1c", "#071113", "#030607"], horizon: "#215056", far: "#13262a", mid: "#0b1618", fog: "#7cb3b0", light: "#e4fcf9", prop: "#1e2f32", rim: "#92d2cd" }, ember: { desc: "Warm brown-black, dawn or fire.", sky: ["#2b1b15", "#1b120d", "#100a07", "#060403"], horizon: "#61341f", far: "#28190f", mid: "#170f0a", fog: "#a5826b", light: "#fff1e2", prop: "#2c201a", rim: "#e3b48d" } }, presets: { void: { desc: "Empty dark space with floating shards. Montage, concept duels.", world: [1080, 1920], palette: "ink", horizon: 1150, far: "haze", mid: "shards", fog: 0.3, parallax: 0.5, god_rays: { x: 540, y: -240, angle: 0, intensity: 0.26 }, light_cones: [], camera: { x: 540, y: 960 } }, stairs_night: { desc: "Tall night climb: moonlit peaks, standing monoliths. Pair with stairs props.", world: [1080, 3600], palette: "ink", horizon: 1250, far: "moon_peaks", mid: "monoliths", fog: 0.3, parallax: 0.6, god_rays: { x: 820, y: -200, angle: -10, intensity: 0.28 }, light_cones: [{ x: 300, y: 0, angle: 6, width: 260, intensity: 0.18 }], camera: { x: 540, y: 2640 } }, lanes_split: { desc: "Two stacked lanes in a night city. Side-scrolling duels.", world: [2160, 1920], palette: "slate", horizon: 1120, far: "city_far", mid: "city_near", fog: 0.35, parallax: 0.6, god_rays: { x: 1600, y: -200, angle: 6, intensity: 0 }, light_cones: [{ x: 560, y: 0, angle: 8, width: 240, intensity: 0.22 }, { x: 1560, y: 0, angle: -8, width: 240, intensity: 0.22 }], camera: { x: 540, y: 960 } }, path_dusk: { desc: "Long dusk trail: layered ridges, rock spires and dead trees. The duel/race default.", world: [3240, 1920], palette: "slate", horizon: 1060, far: "ridges", mid: "spires", fog: 0.35, parallax: 0.6, god_rays: { x: 2900, y: -200, angle: 8, intensity: 0 }, light_cones: [{ x: 700, y: 0, angle: 10, width: 240, intensity: 0.25 }], camera: { x: 540, y: 1060 } }, room_2am: { desc: "Bedroom at 2 a.m.: back wall, moonlit window, shelves. Pair with desk, bed, phone.", world: [1080, 1920], palette: "ink", horizon: 1300, far: "room_wall", mid: "room_shelves", fog: 0.15, parallax: 0.35, god_rays: { x: 840, y: 300, angle: -28, intensity: 0 }, light_cones: [{ x: 420, y: 0, angle: 0, width: 300, intensity: 0.4, color: "#ffd9a0", length: 1300 }], camera: { x: 540, y: 960 } }, mountain_dawn: { desc: "Big range at sunrise, pines below. Climbs and payoffs.", world: [1080, 2880], palette: "ember", horizon: 1200, far: "dawn_range", mid: "pines", fog: 0.3, parallax: 0.6, god_rays: { x: 760, y: -200, angle: -12, intensity: 0.45 }, light_cones: [], camera: { x: 540, y: 1920 } }, hall_pillars: { desc: "A colonnaded hall: rows of columns, high windows. Trials, judgement, ceremony.", world: [2160, 1920], palette: "plum", horizon: 1180, far: "colonnade_far", mid: "colonnade_near", fog: 0.3, parallax: 0.55, god_rays: { x: 1080, y: -200, angle: 0, intensity: 0.4 }, light_cones: [], camera: { x: 540, y: 960 } } }, common_fields: { id: { type: "string", desc: "unique id" }, type: { type: "string", desc: "prop type or <channel>/<name>" }, x: { type: "number", desc: "bottom-centre anchor, world px" }, y: { type: "number", desc: "bottom-centre anchor (base) world px; for path it is the walking line" }, w: { type: "number", desc: "width px (type default otherwise)" }, h: { type: "number", desc: "height px (type default otherwise)" }, scale: { type: "number", default: 1 }, color: { type: "color", desc: "base colour override (faces are derived from it)" }, label: { type: "string", desc: "small white caps text above the prop (on the board for sign)" }, hidden: { type: "bool", default: false }, z: { type: "string", desc: "back | front (engine layer)" } }, props: { stairs: { desc: "Staircase rising in dir. top = -h; per-step stand points in pieces.steps.", fields: { w: { type: "number", default: 380 }, h: { type: "number", default: 900 }, steps: { type: "int", default: 7, min: 2, max: 24 }, dir: { type: "int", default: 1, enum: [1, -1], desc: "1 rises to the right" }, style: { type: "string", default: "solid", enum: ["solid", "floating"] } } }, door: { desc: "Framed door with light leaking under it; open shows the lit inside.", fields: { w: { type: "number", default: 130 }, h: { type: "number", default: 230 }, open: { type: "bool", default: false }, light: { type: "color", desc: "inside light, default accent" } } }, wall: { desc: "Stone wall/column with a coping cap. Good for shatter.", fields: { w: { type: "number", default: 60 }, h: { type: "number", default: 260 } } }, block: { desc: "Solid block/crate with a lit top face. Stackable.", fields: { w: { type: "number", default: 140 }, h: { type: "number", default: 140 } } }, boulder: { desc: "Irregular rock (shape seeded by id).", fields: { w: { type: "number", default: 170 }, h: { type: "number", desc: "default 0.8 * w" } } }, path: { desc: "Ground strip/ledge. y = walking line (top = 0); thickness h fades down into fog.", fields: { w: { type: "number", default: 1080 }, h: { type: "number", default: 90 } } }, mountain: { desc: "Peak with lit and shadow faces, flat summit at top = -h.", fields: { w: { type: "number", default: 900 }, h: { type: "number", default: 700 } } }, pillar: { desc: "Round column/pedestal. glow = lit accent top (goal).", fields: { w: { type: "number", default: 200 }, h: { type: "number", default: 180 }, glow: { type: "bool", default: false } } }, platform: { desc: "Floating slab. glow = accent rim and halo.", fields: { w: { type: "number", default: 300 }, h: { type: "number", default: 40 }, glow: { type: "bool", default: false }, float: { type: "bool", default: true, desc: "false = contact shadow under it" } } }, sign: { desc: "Post with a board; text (or label) is written on the board.", fields: { w: { type: "number", default: 200 }, h: { type: "number", default: 190 }, text: { type: "string" } } }, orb: { desc: "Glowing sphere (accent or color).", fields: { w: { type: "number", default: 80 } } }, chain: { desc: "Iron chain. orient v hangs from top=-h to 0; h lies along w.", fields: { w: { type: "number", default: 34, desc: "link width (v) or total length (h)" }, h: { type: "number", default: 320 }, orient: { type: "string", default: "v", enum: ["v", "h"] }, sag: { type: "number", default: 30 } } }, desk: { desc: "Desk with drawer unit and optional lamp.", fields: { w: { type: "number", default: 260 }, h: { type: "number", default: 110 }, lamp: { type: "bool", default: true }, dir: { type: "int", default: 1 } } }, phone: { desc: "Generic slab phone (no brand) with a cold screen glow.", fields: { w: { type: "number", default: 56 }, h: { type: "number", default: 100 }, screen: { type: "string", default: "on", enum: ["on", "off"] } } }, coin_stack: { desc: "Stacks of muted brass coins.", fields: { w: { type: "number", default: 150 }, stacks: { type: "int", default: 3 }, coins: { type: "int[]|int", default: [5, 8, 3] } } }, bed: { desc: "Bed with headboard, pillow and blanket. top = mattress top.", fields: { w: { type: "number", default: 320 }, h: { type: "number", default: 120 }, dir: { type: "int", default: 1, desc: "1 = headboard on the left" } } } }, fx: { burst: { desc: "Impact star + radial lines + ring", default_sec: 0.33, hit: true, opts: ["strength", "color"] }, dust: { desc: "Ground puff at the feet", default_sec: 0.6, opts: ["dir", "strength"] }, sparkle: { desc: "Twinkling 4-point stars around a point", default_sec: 1, opts: ["color", "rx", "ry"] }, smoke: { desc: "Dark puffs rising and spreading", default_sec: 1.2, opts: ["color"] }, materialize: { desc: "Smoke swirl that hides a spawn; reveal the figure at ~40% of the duration", default_sec: 0.6, opts: ["color", "h"] }, speed_lines: { desc: "Streaks behind a runner; opts.to:[x,y] makes them travel with the runner", default_sec: 0.6, opts: ["dir", "to", "h"] }, rain: { desc: "Finite looping rain sheet. Screen-space if the layer is an HTML element (pass handles.screenFx)", default_sec: 2.67, opts: ["w", "h", "density", "wind"] } }, lights: { storm: "Lightning flash (opts.x/y world px = aimed strike) + cold blue-white relight, darker sky, rays and cones down", dawn: "Warm wash from above, rays up, darkness lifted", dim: "Scene darkens, rays/cones fade (opts.level 0-1, default 0.35)", restore: "Back to the set defaults (rays, cones, grades, spots off)", god_rays_on: "Rays up to opts.intensity (default 0.85); opts.x/y moves the source while it is dark", god_rays_off: "Rays fade out (extra, not in the beat-sheet spec)", spot_on: "Spotlight on opts.x/opts.y (feet, world px), rest of the scene dims a little", spot_off: "All spots off" } };
  var cat = clone(CATALOG);
  var registry = {};
  var current = { accent: CATALOG.default_accent, palette: "slate" };
  function clone(o) {
    return JSON.parse(JSON.stringify(o));
  }
  function clamp(v, a, b) {
    return v < a ? a : v > b ? b : v;
  }
  function r2(v) {
    return Math.round(v * 100) / 100;
  }
  function r1(v) {
    return Math.round(v * 10) / 10;
  }
  function num(v, d) {
    return typeof v === "number" && isFinite(v) ? v : d;
  }
  function deepMerge(a, b) {
    var out = Array.isArray(a) ? a.slice() : Object.assign({}, a);
    if (!b) return out;
    Object.keys(b).forEach(function(k) {
      var bv = b[k];
      if (bv && typeof bv === "object" && !Array.isArray(bv) && a && a[k] && typeof a[k] === "object" && !Array.isArray(a[k])) out[k] = deepMerge(a[k], bv);
      else out[k] = bv;
    });
    return out;
  }
  function hashSeed(s) {
    if (typeof s === "number" && isFinite(s)) return s >>> 0 || 1;
    var str = String(s == null ? "p3" : s), h = 2166136261 >>> 0;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h || 1;
  }
  function rng(seed) {
    var a = hashSeed(seed);
    return function() {
      a = a + 1831565813 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function rr(r, a, b) {
    return a + (b - a) * r();
  }
  function ri(r, a, b) {
    return Math.floor(rr(r, a, b + 1));
  }
  function hex2rgb(h) {
    h = String(h).replace("#", "");
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h.slice(0, 6), 16);
    return [n >> 16 & 255, n >> 8 & 255, n & 255];
  }
  function rgb2hex(c) {
    return "#" + c.map(function(v) {
      return ("0" + Math.round(clamp(v, 0, 255)).toString(16)).slice(-2);
    }).join("");
  }
  function mix(a, b, t) {
    var A = hex2rgb(a), B = hex2rgb(b);
    return rgb2hex([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t]);
  }
  function darken(a, t) {
    return mix(a, "#000000", t);
  }
  function lighten(a, t) {
    return mix(a, "#ffffff", t);
  }
  function rgba(hex, a) {
    var c = hex2rgb(hex);
    return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + r2(a) + ")";
  }
  function svgEl(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    if (attrs) {
      for (var k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
    }
    if (parent) parent.appendChild(e);
    return e;
  }
  function htmlEl(tag, style, parent, cls) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (style) for (var k in style) e.style[k] = style[k];
    if (parent) parent.appendChild(e);
    return e;
  }
  function nid(p) {
    uid += 1;
    return "p3s-" + (p || "x") + "-" + uid;
  }
  function pts(arr) {
    return arr.map(function(p) {
      return r1(p[0]) + "," + r1(p[1]);
    }).join(" ");
  }
  function grad(defs, kind, stops, attrs) {
    var id = nid(kind === "r" ? "rg" : "lg");
    var g = svgEl(kind === "r" ? "radialGradient" : "linearGradient", Object.assign({ id }, attrs || (kind === "r" ? {} : { x1: 0, y1: 0, x2: 0, y2: 1 })), defs);
    stops.forEach(function(s) {
      svgEl("stop", { offset: s[0], "stop-color": s[1], "stop-opacity": s[2] == null ? 1 : s[2] }, g);
    });
    return "url(#" + id + ")";
  }
  function blurFilter(defs, sd) {
    var id = nid("bl");
    var f = svgEl("filter", { id, x: "-50%", y: "-50%", width: "200%", height: "200%" }, defs);
    svgEl("feGaussianBlur", { stdDeviation: sd }, f);
    return "url(#" + id + ")";
  }
  function noise(r, n) {
    var v = [];
    for (var i = 0; i < n + 3; i++) v.push(r());
    return function(x) {
      var i2 = Math.floor(x), f = x - i2;
      i2 = clamp(i2, 0, n + 1);
      var u = (1 - Math.cos(f * Math.PI)) / 2;
      return v[i2] + (v[i2 + 1] - v[i2]) * u;
    };
  }
  function ridgePts(r, x0, x1, base, amp, step, sharp) {
    var n1 = noise(r, Math.ceil((x1 - x0) / step) + 2), n2 = noise(r, Math.ceil((x1 - x0) / (step * 0.3)) + 2);
    var out = [];
    for (var x = x0; x <= x1 + 12; x += 12) {
      var a = n1((x - x0) / step), b = n2((x - x0) / (step * 0.3));
      if (sharp) a = 1 - Math.abs(a * 2 - 1) * 0.9;
      out.push([x, base - amp * (0.72 * a + 0.28 * b)]);
    }
    return out;
  }
  function closedPath(top, bottom) {
    var d = "M" + r1(top[0][0]) + "," + r1(bottom);
    top.forEach(function(p) {
      d += " L" + r1(p[0]) + "," + r1(p[1]);
    });
    d += " L" + r1(top[top.length - 1][0]) + "," + r1(bottom) + " Z";
    return d;
  }
  function openPath(p) {
    return "M" + p.map(function(q) {
      return r1(q[0]) + "," + r1(q[1]);
    }).join(" L");
  }
  function smoothClosed(p) {
    var n = p.length, d = "";
    for (var i = 0; i < n; i++) {
      var a = p[i], b = p[(i + 1) % n], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      if (i === 0) {
        var z = p[n - 1];
        d += "M" + r1((z[0] + a[0]) / 2) + "," + r1((z[1] + a[1]) / 2);
      }
      d += " Q" + r1(a[0]) + "," + r1(a[1]) + " " + r1(m[0]) + "," + r1(m[1]);
    }
    return d + " Z";
  }
  function resolveSet(set) {
    set = set || {};
    var pname = cat.presets[set.preset] ? set.preset : "void";
    var pr = cat.presets[pname];
    var S = deepMerge(pr, {});
    ["world", "palette", "accent", "fog", "god_rays", "light_cones", "parallax", "camera", "horizon"].forEach(function(k) {
      if (set[k] !== void 0 && set[k] !== null) S[k] = k === "camera" ? deepMerge(pr.camera || {}, set[k]) : set[k];
    });
    S.preset = pname;
    S.world = S.world && S.world.length === 2 ? S.world : [SW, SH];
    if (!cat.palettes[S.palette]) S.palette = "slate";
    S.pal = cat.palettes[S.palette];
    S.accent = S.accent || cat.default_accent;
    S.fog = clamp(num(S.fog, 0.3), 0, 1);
    S.parallax = clamp(num(S.parallax, 0.6), 0, 1);
    S.camera = S.camera || {};
    S.camera.x = num(S.camera.x, CX);
    S.camera.y = num(S.camera.y, CY);
    S.camera.zoom = num(S.camera.zoom, 1);
    S.light_cones = S.light_cones || [];
    S.seed = hashSeed((set.seed != null ? set.seed : "") + pname + S.world.join("x"));
    return S;
  }
  function useSet(S) {
    current.accent = S.accent;
    current.palette = S.palette;
  }
  function fillScreen(e) {
    e.style.position = "absolute";
    e.style.left = "0";
    e.style.top = "0";
    e.style.width = SW + "px";
    e.style.height = SH + "px";
    e.style.overflow = "hidden";
  }
  function buildBackground(bgEl, set) {
    var S = resolveSet(set);
    useSet(S);
    var P = S.pal;
    bgEl.innerHTML = "";
    fillScreen(bgEl);
    var hz = clamp(S.horizon || 1100, 300, 1700) / SH * 100;
    htmlEl("div", { position: "absolute", left: "0", top: "0", width: SW + "px", height: SH + "px", background: "linear-gradient(180deg," + P.sky[0] + " 0%," + P.sky[1] + " 38%," + P.sky[2] + " 72%," + P.sky[3] + " 100%)" }, bgEl, "p3-sky");
    htmlEl("div", { position: "absolute", left: "0", top: "0", width: SW + "px", height: SH + "px", background: "radial-gradient(ellipse 900px 520px at 50% " + r1(hz - 6) + "%," + rgba(P.horizon, 0.42) + " 0%," + rgba(P.horizon, 0.14) + " 45%, rgba(0,0,0,0) 75%)" }, bgEl, "p3-horizon");
    htmlEl("div", { position: "absolute", left: "0", top: "0", width: SW + "px", height: SH + "px", background: "radial-gradient(ellipse 760px 640px at 52% -6%," + rgba(P.light, 0.1) + " 0%," + rgba(P.light, 0.03) + " 50%, rgba(0,0,0,0) 80%)" }, bgEl, "p3-skylight");
    var g = svgEl("svg", { width: SW, height: SH, viewBox: "0 0 " + SW + " " + SH });
    g.style.position = "absolute";
    g.style.left = "0";
    g.style.top = "0";
    g.style.opacity = "0.07";
    g.style.mixBlendMode = "overlay";
    var defs = svgEl("defs", null, g);
    var fid = nid("grain");
    var f = svgEl("filter", { id: fid }, defs);
    svgEl("feTurbulence", { type: "fractalNoise", baseFrequency: "0.85", numOctaves: 2, seed: S.seed % 997, stitchTiles: "stitch" }, f);
    svgEl("feColorMatrix", { type: "saturate", values: 0 }, f);
    svgEl("rect", { width: SW, height: SH, filter: "url(#" + fid + ")" }, g);
    bgEl.appendChild(g);
    htmlEl("div", { position: "absolute", left: "0", top: "0", width: SW + "px", height: SH + "px", background: "radial-gradient(ellipse 78% 62% at 50% 46%, rgba(0,0,0,0) 52%, rgba(0,0,0,0.42) 82%, rgba(0,0,0,0.78) 100%)" }, bgEl, "p3-vignette");
    return { el: bgEl, set: S };
  }
  var LAYER_MARGIN = 260;
  function parallaxFactors(S) {
    var p = S.parallax;
    return { far: r2(1 - 0.8 * p), mid: r2(1 - 0.45 * p) };
  }
  function makeLayer(el, factor, S, which) {
    var M = LAYER_MARGIN;
    var LW = Math.ceil(SW + Math.max(0, S.world[0] - SW) * factor + 2 * M);
    var LH = Math.ceil(SH + Math.max(0, S.world[1] - SH) * factor + 2 * M);
    el.innerHTML = "";
    el.style.position = "absolute";
    el.style.left = "0";
    el.style.top = "0";
    el.style.width = SW + "px";
    el.style.height = SH + "px";
    var inner = htmlEl("div", { position: "absolute", left: -M + "px", top: -M + "px", width: LW + "px", height: LH + "px" }, el, "p3-layer-" + which);
    var svg = svgEl("svg", { width: LW, height: LH, viewBox: "0 0 " + LW + " " + LH }, inner);
    svg.style.position = "absolute";
    svg.style.left = "0";
    svg.style.top = "0";
    var defs = svgEl("defs", null, svg);
    var g = svgEl("g", null, svg);
    var gy = M + (S.horizon || 1100) + Math.max(0, S.world[1] - SH) * factor;
    return { el, inner, svg, defs, g, w: LW, h: LH, gy, M, factor };
  }
  function buildParallax(farEl, midEl, set) {
    var S = resolveSet(set);
    useSet(S);
    var f = parallaxFactors(S);
    var pr = cat.presets[S.preset];
    var out = {};
    [["far", farEl, f.far, pr.far], ["mid", midEl, f.mid, pr.mid]].forEach(function(row) {
      if (!row[1]) return;
      var L = makeLayer(row[1], row[2], S, row[0]);
      var m = MOTIFS[row[3]] || MOTIFS.haze;
      m(L, S.pal, rng(S.seed + (row[0] === "far" ? 11 : 23)), S, row[0]);
      out[row[0]] = { el: row[1], inner: L.inner, factor: row[2], width: L.w, height: L.h };
    });
    return out;
  }
  function parallaxPos(layer, cx, cy) {
    return { x: r1(-(cx - CX) * layer.factor), y: r1(-(cy - CY) * layer.factor) };
  }
  function silFill(L, col, fadeTop, fadeBot, op) {
    return grad(L.defs, "l", [[0, col, op == null ? 1 : op], [0.5, col, op == null ? 1 : op], [1, col, 0]], { x1: 0, y1: r1(fadeTop), x2: 0, y2: r1(fadeBot), gradientUnits: "userSpaceOnUse" });
  }
  function stars(L, r, P, count, yMax) {
    var g = svgEl("g", { opacity: 0.8 }, L.g);
    for (var i = 0; i < count; i++) {
      var y = rr(r, 0, yMax), s = rr(r, 0.8, 2.2);
      svgEl("circle", { cx: r1(rr(r, 0, L.w)), cy: r1(y), r: r1(s), fill: P.light, opacity: r2(rr(r, 0.12, 0.5) * (1 - y / (yMax + 1) * 0.6)) }, g);
    }
  }
  function ridgeLayer(L, r, col, rim, base, amp, step, sharp, rimOp) {
    var p = ridgePts(r, -20, L.w + 20, base, amp, step, sharp);
    svgEl("path", { d: closedPath(p, base + 520), fill: silFill(L, col, base - amp, base + 480) }, L.g);
    if (rim) svgEl("path", { d: openPath(p), fill: "none", stroke: rim, "stroke-width": 2, opacity: rimOp == null ? 0.22 : rimOp, "stroke-linejoin": "round" }, L.g);
    return p;
  }
  function tree(g, r, x, y, h, col, w0) {
    function branch(x0, y0, ang, len, w, depth) {
      var x1 = x0 + Math.sin(ang) * len, y1 = y0 - Math.cos(ang) * len;
      svgEl("line", { x1: r1(x0), y1: r1(y0), x2: r1(x1), y2: r1(y1), stroke: col, "stroke-width": r1(w), "stroke-linecap": "round" }, g);
      if (depth <= 0 || len < 14) return;
      var n = depth > 2 ? 2 : ri(r, 2, 3);
      for (var i = 0; i < n; i++) branch(x1, y1, ang + rr(r, -0.75, 0.75), len * rr(r, 0.6, 0.78), w * 0.62, depth - 1);
    }
    branch(x, y, rr(r, -0.08, 0.08), h * 0.38, w0 || 12, 5);
  }
  var MOTIFS = { haze: function(L, P, r, S, which) {
    if (which === "far") {
      stars(L, r, P, 70, L.gy - 400);
      ridgeLayer(L, r, mix(P.far, P.horizon, 0.15), null, L.gy - 120, 160, 420, false);
      ridgeLayer(L, r, P.far, P.rim, L.gy + 20, 110, 300, false, 0.12);
    } else MOTIFS.shards(L, P, r, S, which);
  }, shards: function(L, P, r) {
    var n = Math.round(L.w / 260);
    for (var i = 0; i < n; i++) {
      var x = (i + rr(r, 0.1, 0.9)) * (L.w / n), y = rr(r, L.gy - 1100, L.gy + 150), s = rr(r, 30, 95);
      var k = ri(r, 4, 6), p = [];
      for (var j = 0; j < k; j++) {
        var a = j / k * Math.PI * 2 + rr(r, -0.3, 0.3);
        p.push([x + Math.cos(a) * s * rr(r, 0.6, 1.2), y + Math.sin(a) * s * (a > 0 && a < Math.PI ? 1.6 : 0.6)]);
      }
      var col = mix(P.mid, P.far, rr(r, 0, 0.6));
      svgEl("polygon", { points: pts(p), fill: col, opacity: r2(rr(r, 0.6, 1)) }, L.g);
      var top = p.filter(function(q) {
        return q[1] < y;
      }).sort(function(a2, b) {
        return a2[0] - b[0];
      });
      if (top.length > 1) svgEl("path", { d: openPath(top), fill: "none", stroke: P.rim, "stroke-width": 2, opacity: 0.22 }, L.g);
    }
  }, moon_peaks: function(L, P, r) {
    stars(L, r, P, 120, L.gy - 300);
    var mx = L.M + 780, my = Math.max(L.M + 330, L.gy - 1e3);
    svgEl("circle", { cx: mx, cy: my, r: 260, fill: grad(L.defs, "r", [[0, P.light, 0.16], [0.4, P.light, 0.05], [1, P.light, 0]]) }, L.g);
    svgEl("circle", { cx: mx, cy: my, r: 62, fill: mix(P.light, P.horizon, 0.18), opacity: 0.85 }, L.g);
    svgEl("circle", { cx: mx + 16, cy: my - 8, r: 54, fill: mix(P.light, P.horizon, 0.35), opacity: 0.35 }, L.g);
    ridgeLayer(L, r, mix(P.far, P.horizon, 0.25), P.rim, L.gy - 260, 420, 260, true, 0.2);
    ridgeLayer(L, r, P.far, P.rim, L.gy - 60, 280, 200, true, 0.18);
  }, monoliths: function(L, P, r) {
    var x = rr(r, -40, 120);
    while (x < L.w) {
      var w = rr(r, 60, 150), h = rr(r, 380, 1150), b = L.gy + rr(r, 60, 240);
      var tilt = rr(r, -0.06, 0.06) * h;
      var p = [[x, b], [x + tilt, b - h], [x + w * 0.55 + tilt, b - h - rr(r, 0, 60)], [x + w + tilt, b - h + rr(r, 10, 60)], [x + w, b]];
      svgEl("polygon", { points: pts(p), fill: silFill(L, P.mid, b - h, b + 80) }, L.g);
      svgEl("path", { d: openPath([p[0], p[1], p[2]]), fill: "none", stroke: P.rim, "stroke-width": 2.5, opacity: 0.2 }, L.g);
      x += w + rr(r, 160, 420);
    }
    ridgeLayer(L, r, P.mid, null, L.gy + 210, 60, 240, false);
  }, city_far: function(L, P, r) {
    stars(L, r, P, 50, L.gy - 700);
    var x = -20, col = mix(P.far, P.horizon, 0.08), win = mix(P.light, "#ffcf8a", 0.5);
    var wg = svgEl("g", null, L.g);
    while (x < L.w) {
      var w = rr(r, 70, 170), h = rr(r, 220, 620), b = L.gy + 200;
      svgEl("rect", { x: r1(x), y: r1(b - h), width: r1(w), height: r1(h + 10), fill: silFill(L, col, b - h, b) }, L.g);
      if (r() < 0.35) svgEl("rect", { x: r1(x + w * 0.45), y: r1(b - h - rr(r, 30, 90)), width: 4, height: 100, fill: col }, L.g);
      for (var yy = b - h + 22; yy < b - 160; yy += 26) for (var xx = x + 10; xx < x + w - 12; xx += 18) if (r() < 0.06) svgEl("rect", { x: r1(xx), y: r1(yy), width: 7, height: 10, fill: win, opacity: r2(rr(r, 0.12, 0.4)) }, wg);
      x += w + rr(r, 4, 40);
    }
  }, city_near: function(L, P, r) {
    var x = rr(r, -60, 60), win = mix(P.light, "#ffcf8a", 0.6);
    while (x < L.w) {
      var w = rr(r, 160, 300), h = rr(r, 420, 900), b = L.gy + 380;
      svgEl("rect", { x: r1(x), y: r1(b - h), width: r1(w), height: r1(h), fill: silFill(L, P.mid, b - h, b) }, L.g);
      svgEl("line", { x1: r1(x), y1: r1(b - h), x2: r1(x + w), y2: r1(b - h), stroke: P.rim, "stroke-width": 2, opacity: 0.18 }, L.g);
      if (r() < 0.4) {
        var tx = x + rr(r, 20, w - 70);
        svgEl("rect", { x: r1(tx), y: r1(b - h - 70), width: 50, height: 60, rx: 4, fill: P.mid }, L.g);
        svgEl("rect", { x: r1(tx + 8), y: r1(b - h - 10), width: 4, height: 12, fill: P.mid }, L.g);
        svgEl("rect", { x: r1(tx + 38), y: r1(b - h - 10), width: 4, height: 12, fill: P.mid }, L.g);
      }
      for (var i = 0; i < 3; i++) if (r() < 0.5) svgEl("rect", { x: r1(x + rr(r, 15, w - 40)), y: r1(b - h + rr(r, 40, h * 0.5)), width: 14, height: 20, fill: win, opacity: r2(rr(r, 0.15, 0.35)) }, L.g);
      x += w + rr(r, 120, 380);
    }
  }, ridges: function(L, P, r) {
    stars(L, r, P, 40, L.gy - 650);
    ridgeLayer(L, r, mix(P.far, P.horizon, 0.3), P.rim, L.gy - 250, 330, 380, true, 0.2);
    ridgeLayer(L, r, mix(P.far, P.horizon, 0.1), P.rim, L.gy - 110, 250, 300, true, 0.14);
    ridgeLayer(L, r, darken(P.far, 0.25), P.rim, L.gy + 20, 170, 240, false, 0.1);
  }, spires: function(L, P, r) {
    var x = rr(r, 0, 200);
    while (x < L.w) {
      var b = L.gy + rr(r, 150, 260);
      if (r() < 0.55) {
        var w = rr(r, 60, 130), h = rr(r, 260, 620), p = [[x - w / 2, b]], k = 6;
        for (var i = 1; i <= k; i++) p.push([x - w / 2 + w * 0.42 * i / k + rr(r, -8, 8), b - h * i / k]);
        p.push([x + rr(r, -6, 6), b - h - rr(r, 10, 40)]);
        for (var j = k; j >= 1; j--) p.push([x + w / 2 - w * 0.42 * j / k + rr(r, -8, 8), b - h * j / k]);
        p.push([x + w / 2, b]);
        svgEl("polygon", { points: pts(p), fill: silFill(L, P.mid, b - h, b + 60) }, L.g);
        svgEl("path", { d: openPath(p.slice(0, k + 2)), fill: "none", stroke: P.rim, "stroke-width": 2, opacity: 0.2 }, L.g);
      } else {
        var tg = svgEl("g", null, L.g);
        tree(tg, r, x, b + 10, rr(r, 300, 480), P.mid, rr(r, 9, 14));
      }
      x += rr(r, 240, 520);
    }
    var gp = ridgePts(r, -20, L.w + 20, L.gy + 260, 70, 260, false);
    svgEl("path", { d: closedPath(gp, L.gy + 700), fill: silFill(L, P.mid, L.gy + 190, L.gy + 520) }, L.g);
  }, room_wall: function(L, P, r) {
    var wallTop = 0, floorY = L.gy;
    svgEl("rect", { x: 0, y: wallTop, width: L.w, height: floorY, fill: grad(L.defs, "l", [[0, darken(P.far, 0.3), 1], [1, darken(P.far, 0.1), 1]]) }, L.g);
    for (var x = rr(r, 60, 200); x < L.w; x += rr(r, 180, 260)) svgEl("line", { x1: r1(x), y1: 0, x2: r1(x), y2: floorY, stroke: darken(P.far, 0.35), "stroke-width": 2, opacity: 0.6 }, L.g);
    for (var wx = L.M + 640; wx < L.w - 200; wx += 1500) {
      var wy = floorY - 1080, ww = 300, wh = 400;
      svgEl("rect", { x: wx - 18, y: wy - 18, width: ww + 36, height: wh + 36, fill: darken(P.far, 0.45) }, L.g);
      svgEl("rect", { x: wx, y: wy, width: ww, height: wh, fill: grad(L.defs, "l", [[0, P.sky[0], 1], [0.7, mix(P.sky[0], P.horizon, 0.5), 1], [1, P.horizon, 1]]) }, L.g);
      svgEl("circle", { cx: wx + 205, cy: wy + 110, r: 120, fill: grad(L.defs, "r", [[0, P.light, 0.25], [1, P.light, 0]]) }, L.g);
      svgEl("circle", { cx: wx + 205, cy: wy + 110, r: 34, fill: mix(P.light, P.horizon, 0.15), opacity: 0.9 }, L.g);
      for (var b = 0; b < 9; b++) {
        var bh = rr(r, 40, 130), bw = rr(r, 22, 46), bx = wx + b * 34;
        svgEl("rect", { x: r1(bx), y: r1(wy + wh - bh), width: r1(bw), height: r1(bh), fill: darken(P.far, 0.2) }, L.g);
      }
      svgEl("rect", { x: wx + ww / 2 - 6, y: wy, width: 12, height: wh, fill: darken(P.far, 0.45) }, L.g);
      svgEl("rect", { x: wx, y: wy + wh * 0.48, width: ww, height: 10, fill: darken(P.far, 0.45) }, L.g);
      svgEl("rect", { x: wx - 30, y: wy + wh + 14, width: ww + 60, height: 16, fill: mix(P.far, P.rim, 0.12) }, L.g);
      svgEl("polygon", { points: pts([[wx, wy + wh + 30], [wx + ww, wy + wh + 30], [wx + ww - 120, floorY + 160], [wx - 260, floorY + 160]]), fill: grad(L.defs, "l", [[0, P.light, 0.07], [1, P.light, 0]]) }, L.g);
    }
    svgEl("rect", { x: 0, y: floorY, width: L.w, height: L.h - floorY, fill: grad(L.defs, "l", [[0, darken(P.far, 0.2), 1], [0.35, darken(P.mid, 0.2), 1], [1, P.sky[3], 1]]) }, L.g);
    svgEl("rect", { x: 0, y: floorY - 22, width: L.w, height: 22, fill: darken(P.far, 0.3) }, L.g);
    svgEl("line", { x1: 0, y1: floorY - 22, x2: L.w, y2: floorY - 22, stroke: P.rim, "stroke-width": 2, opacity: 0.12 }, L.g);
    for (var fy = floorY + 60, k = 1; fy < L.h; fy += 60 * k, k += 0.6) svgEl("line", { x1: 0, y1: r1(fy), x2: L.w, y2: r1(fy), stroke: darken(P.mid, 0.4), "stroke-width": 2, opacity: 0.5 }, L.g);
  }, room_shelves: function(L, P, r) {
    var floorY = L.gy + 40;
    for (var x = rr(r, -40, 40); x < L.w; x += rr(r, 900, 1300)) {
      var sw = rr(r, 200, 260), sh = 980, sx = x, top = floorY - sh;
      svgEl("rect", { x: r1(sx), y: r1(top), width: r1(sw), height: sh, fill: P.mid }, L.g);
      svgEl("line", { x1: r1(sx + sw), y1: r1(top), x2: r1(sx + sw), y2: floorY, stroke: P.rim, "stroke-width": 2, opacity: 0.14 }, L.g);
      for (var s = 0; s < 5; s++) {
        var sy = top + 60 + s * 190;
        svgEl("rect", { x: r1(sx + 10), y: r1(sy + 150), width: r1(sw - 20), height: 10, fill: mix(P.mid, P.rim, 0.12) }, L.g);
        var bx = sx + 16;
        while (bx < sx + sw - 30) {
          var bw = rr(r, 12, 26), bh = rr(r, 80, 140), lean = r() < 0.12;
          svgEl("rect", { x: r1(bx), y: r1(sy + 150 - bh), width: r1(bw), height: r1(bh), fill: mix(P.mid, P.far, rr(r, 0.2, 0.9)), transform: lean ? "rotate(" + r1(rr(r, -12, -6)) + " " + r1(bx) + " " + r1(sy + 150) + ")" : null }, L.g);
          bx += bw + rr(r, 1, 4) + (lean ? 12 : 0);
        }
      }
      var lx = sx + sw + rr(r, 300, 500);
      svgEl("line", { x1: r1(lx), y1: 0, x2: r1(lx), y2: r1(top + 120), stroke: P.mid, "stroke-width": 3 }, L.g);
      svgEl("path", { d: "M" + r1(lx - 40) + "," + r1(top + 170) + " L" + r1(lx - 16) + "," + r1(top + 120) + " L" + r1(lx + 16) + "," + r1(top + 120) + " L" + r1(lx + 40) + "," + r1(top + 170) + " Z", fill: P.mid }, L.g);
    }
  }, dawn_range: function(L, P, r, S) {
    var sx = L.M + 720, sy = L.gy - 150;
    svgEl("circle", { cx: sx, cy: sy, r: 520, fill: grad(L.defs, "r", [[0, "#ffc98a", 0.28], [0.35, "#ff9a5a", 0.1], [1, "#ff9a5a", 0]]) }, L.g);
    svgEl("circle", { cx: sx, cy: sy, r: 70, fill: "#ffd9a6", opacity: 0.55 }, L.g);
    var far = ridgeLayer(L, r, mix(P.far, P.horizon, 0.3), "#ffc08a", L.gy - 280, 560, 330, true, 0.38);
    ridgeLayer(L, r, darken(P.far, 0.1), "#ffb27a", L.gy - 60, 380, 260, true, 0.22);
    void far;
  }, pines: function(L, P, r) {
    var x = rr(r, -30, 60);
    while (x < L.w) {
      var h = rr(r, 160, 420), b = L.gy + rr(r, 200, 330), w = h * rr(r, 0.32, 0.42);
      var p = [[x, b - h]], tiers = 5;
      for (var i = 1; i <= tiers; i++) {
        var yy = b - h + h * i / tiers * 0.92, ww = w * (0.35 + 0.65 * i / tiers) / 2;
        p.push([x + ww, yy]);
        p.push([x + ww * 0.45, yy - h * 0.04]);
      }
      var right = p.slice(1), left = right.map(function(q) {
        return [2 * x - q[0], q[1]];
      }).reverse();
      var poly = [p[0]].concat(right, [[x + 5, b], [x - 5, b]], left);
      svgEl("polygon", { points: pts(poly), fill: silFill(L, P.mid, b - h, b + 40) }, L.g);
      svgEl("path", { d: openPath(left.slice(-3).concat([p[0]])), fill: "none", stroke: "#ffb27a", "stroke-width": 1.6, opacity: 0.2 }, L.g);
      x += rr(r, 50, 220);
    }
    var gp = ridgePts(r, -20, L.w + 20, L.gy + 300, 50, 300, false);
    svgEl("path", { d: closedPath(gp, L.gy + 800), fill: silFill(L, P.mid, L.gy + 250, L.gy + 600) }, L.g);
  }, colonnade_far: function(L, P, r) {
    var b = L.gy + 120, top = b - 900, col = mix(P.far, P.horizon, 0.1);
    svgEl("rect", { x: 0, y: top - 260, width: L.w, height: 260, fill: col }, L.g);
    svgEl("line", { x1: 0, y1: top, x2: L.w, y2: top, stroke: P.rim, "stroke-width": 2, opacity: 0.18 }, L.g);
    for (var x = 40, i = 0; x < L.w; x += 190, i++) {
      if (i % 2 === 0) {
        var wx = x + 55, wy = top - 220;
        svgEl("path", { d: "M" + wx + "," + (wy + 170) + " L" + wx + "," + (wy + 50) + " A40,40 0 0 1 " + (wx + 80) + "," + (wy + 50) + " L" + (wx + 80) + "," + (wy + 170) + " Z", fill: mix(P.horizon, P.light, 0.25), opacity: 0.2 }, L.g);
      }
      svgEl("rect", { x, y: top, width: 56, height: b - top, fill: silFill(L, col, top, b + 60) }, L.g);
      svgEl("rect", { x: x - 10, y: top, width: 76, height: 22, fill: col }, L.g);
      svgEl("line", { x1: x + 8, y1: top + 22, x2: x + 8, y2: b, stroke: P.rim, "stroke-width": 2, opacity: 0.12 }, L.g);
    }
  }, colonnade_near: function(L, P, r) {
    var b = L.gy + 330, top = 0;
    for (var x = rr(r, 0, 120); x < L.w; x += rr(r, 620, 760)) {
      var w = 150;
      svgEl("rect", { x: r1(x), y: top, width: w, height: b - top, fill: grad(L.defs, "l", [[0, darken(P.mid, 0.3)], [0.3, mix(P.mid, P.rim, 0.1)], [0.6, P.mid], [1, darken(P.mid, 0.5)]], { x1: 0, y1: 0, x2: 1, y2: 0 }) }, L.g);
      for (var f = 1; f < 5; f++) svgEl("line", { x1: r1(x + f * w / 5), y1: top, x2: r1(x + f * w / 5), y2: b - 60, stroke: darken(P.mid, 0.45), "stroke-width": 3, opacity: 0.6 }, L.g);
      svgEl("rect", { x: r1(x - 24), y: b - 60, width: w + 48, height: 60, fill: P.mid }, L.g);
      svgEl("line", { x1: r1(x - 24), y1: b - 60, x2: r1(x + w + 24), y2: b - 60, stroke: P.rim, "stroke-width": 2, opacity: 0.2 }, L.g);
    }
    svgEl("rect", { x: 0, y: b, width: L.w, height: L.h - b, fill: silFill(L, P.mid, b, b + 400) }, L.g);
  } };
  function buildLights(lightsEl, set) {
    var S = resolveSet(set);
    useSet(S);
    var P = S.pal, W = S.world[0], H = S.world[1], r = rng(S.seed + 101);
    lightsEl.innerHTML = "";
    fillScreen(lightsEl);
    lightsEl.style.pointerEvents = "none";
    var full = { position: "absolute", left: "0", top: "0", width: SW + "px", height: SH + "px" };
    var camZoom = htmlEl("div", Object.assign({}, full, { mixBlendMode: "screen", transformOrigin: CX + "px " + CY + "px" }), lightsEl, "p3-light-zoom");
    var camPan = htmlEl("div", { position: "absolute", left: "0", top: "0", width: W + "px", height: H + "px" }, camZoom, "p3-light-pan");
    var svg = svgEl("svg", { width: W, height: H, viewBox: "0 0 " + W + " " + H, overflow: "visible" }, camPan);
    svg.style.position = "absolute";
    svg.style.left = "0";
    svg.style.top = "0";
    svg.style.overflow = "visible";
    var defs = svgEl("defs", null, svg);
    var soft = blurFilter(defs, 14), softer = blurFilter(defs, 30);
    var h = { root: lightsEl, set: S, camZoom, camPan, svg, defs, soft, softer, cones: [], spots: [], beams: [], _st: {}, _last: {} };
    var gr = S.god_rays || { x: W / 2, y: -200, angle: 0, intensity: 0 };
    var rayCol = mix(P.light, S.accent, 0.3);
    var raysPos = svgEl("g", { transform: "translate(" + r1(num(gr.x, W / 2)) + "," + r1(num(gr.y, -200)) + ")" }, svg);
    var raysMove = svgEl("g", null, raysPos);
    var rays = svgEl("g", null, raysMove);
    rays.style.opacity = String(clamp(num(gr.intensity, 0), 0, 1));
    var raysRot = svgEl("g", { transform: "rotate(" + r1(-num(gr.angle, 0)) + ")" }, rays);
    var beamFill = grad(defs, "l", [[0, rayCol, 0.55], [0.35, rayCol, 0.22], [0.75, rayCol, 0.06], [1, rayCol, 0]]);
    var nb = 7, len = Math.max(2300, H + 400);
    svgEl("ellipse", { cx: 0, cy: 0, rx: 380, ry: 300, fill: grad(defs, "r", [[0, rayCol, 0.5], [0.4, rayCol, 0.14], [1, rayCol, 0]]) }, raysRot);
    var beamsG = svgEl("g", { filter: softer }, raysRot);
    for (var i = 0; i < nb; i++) {
      var a = (i - (nb - 1) / 2) * 6.2 + rr(r, -2, 2), w0 = rr(r, 14, 40), w1 = rr(r, 120, 320), L = len * rr(r, 0.75, 1);
      var bg = svgEl("g", { transform: "rotate(" + r1(a) + ")" }, beamsG);
      var beam = svgEl("polygon", { points: pts([[-w0, 0], [w0, 0], [w1, L], [-w1, L]]), fill: beamFill }, bg);
      beam.style.opacity = String(r2(rr(r, 0.45, 1)));
      h.beams.push(beam);
    }
    var motes = svgEl("g", null, raysRot);
    h.moteList = [];
    for (var m = 0; m < 26; m++) {
      var my = rr(r, 250, len * 0.7), mx = rr(r, -0.3, 0.3) * my;
      var c = svgEl("circle", { cx: r1(mx), cy: r1(my), r: r1(rr(r, 1.4, 3.2)), fill: P.light }, motes);
      c.style.opacity = String(r2(rr(r, 0.15, 0.55)));
      h.moteList.push(c);
    }
    h.rays = rays;
    h.godRays = rays;
    h.raysPos = raysMove;
    h.rayBase = clamp(num(gr.intensity, 0), 0, 1);
    h._st.rays = h.rayBase;
    h._st.raysX = 0;
    h._st.raysY = 0;
    var conesG = svgEl("g", { filter: soft }, svg);
    S.light_cones.forEach(function(cn, idx) {
      h.cones.push(makeCone(h, conesG, cn, idx, P));
    });
    h.spotsG = svgEl("g", { filter: soft }, svg);
    var fog = htmlEl("div", Object.assign({}, full, { overflow: "hidden" }), lightsEl, "p3-fog");
    fog.style.opacity = String(r2(clamp(S.fog * 1.15, 0, 1)));
    h.fog = fog;
    h.fogBands = [];
    [[S.horizon ? S.horizon - 120 : 1e3, 340, 0.55], [1500, 420, 0.8], [520, 300, 0.25]].forEach(function(b, bi) {
      var blobs = [];
      for (var k = 0; k < 7; k++) {
        var bx = rr(r, 0, 2400), bw = rr(r, 380, 720), bh = rr(r, 90, 170);
        blobs.push("radial-gradient(ellipse " + Math.round(bw) + "px " + Math.round(bh) + "px at " + Math.round(bx) + "px " + Math.round(b[1] / 2 + rr(r, -40, 40)) + "px," + rgba(P.fog, 0.26 * b[2]) + " 0%," + rgba(P.fog, 0) + " 100%)");
      }
      var band = htmlEl("div", { position: "absolute", left: "-500px", top: Math.round(b[0] - b[1] / 2) + "px", width: "2600px", height: b[1] + "px", background: blobs.join(",") }, fog, "p3-fog-band");
      h.fogBands.push(band);
    });
    htmlEl("div", Object.assign({}, full, { background: "linear-gradient(180deg, rgba(0,0,0,0) 62%," + rgba(P.fog, 0.1) + " 86%," + rgba(P.fog, 0.16) + " 100%)" }), fog, "p3-fog-floor");
    h.dark = htmlEl("div", Object.assign({}, full, { background: "linear-gradient(180deg, rgba(2,3,8,0.95) 0%, rgba(2,3,8,0.75) 55%, rgba(2,3,8,0.55) 100%)", opacity: "0" }), lightsEl, "p3-grade-dark");
    h.cold = htmlEl("div", Object.assign({}, full, { background: "linear-gradient(180deg, rgba(150,190,255,0.6) 0%, rgba(110,150,230,0.18) 45%, rgba(80,110,200,0.0) 85%)", mixBlendMode: "screen", opacity: "0" }), lightsEl, "p3-grade-cold");
    h.warm = htmlEl("div", Object.assign({}, full, { background: "radial-gradient(ellipse 140% 70% at 60% 0%, rgba(255,190,120,0.55) 0%, rgba(255,150,80,0.22) 45%, rgba(255,120,60,0.05) 100%)", mixBlendMode: "screen", opacity: "0" }), lightsEl, "p3-grade-warm");
    h.bolt = htmlEl("div", Object.assign({}, full, { background: "radial-gradient(ellipse 120% 80% at 50% 10%, rgba(225,235,255,0.95) 0%, rgba(170,195,255,0.55) 55%, rgba(120,150,230,0.3) 100%)", mixBlendMode: "screen", opacity: "0" }), lightsEl, "p3-grade-bolt");
    var boltSvg = svgEl("svg", { width: SW, height: SH, viewBox: "0 0 " + SW + " " + SH }, lightsEl);
    boltSvg.style.position = "absolute";
    boltSvg.style.left = "0";
    boltSvg.style.top = "0";
    boltSvg.style.opacity = "0";
    boltSvg.style.mixBlendMode = "screen";
    h.boltSvg = boltSvg;
    h.boltDefs = svgEl("defs", null, boltSvg);
    ["dark", "cold", "warm", "bolt", "boltSvg", "spotDim"].forEach(function(k) {
      h._st[k] = 0;
    });
    h.spotDim = htmlEl("div", Object.assign({}, full, { background: "rgba(2,3,8,0.9)", opacity: "0" }), lightsEl, "p3-grade-spotdim");
    lightsEl.insertBefore(h.spotDim, camZoom);
    var sfx = svgEl("svg", { width: SW, height: SH, viewBox: "0 0 " + SW + " " + SH }, lightsEl);
    sfx.style.position = "absolute";
    sfx.style.left = "0";
    sfx.style.top = "0";
    sfx.style.overflow = "hidden";
    sfx.setAttribute("data-p3-screen", "1");
    h.screenFx = sfx;
    setCamera(h, S.camera.x, S.camera.y, S.camera.zoom);
    return h;
  }
  function makeCone(h, parent, cn, idx, P) {
    var S = h.set, W = S.world[0];
    var x = num(cn.x, W / 2), y = num(cn.y, 0), wid = num(cn.width, 260), L = num(cn.length, 1400), up = cn.dir === "up";
    var col = cn.color || mix(P.light, "#ffffff", 0.2);
    var pos = svgEl("g", { transform: "translate(" + r1(x) + "," + r1(y) + ") rotate(" + r1(-num(cn.angle, 0) + (up ? 180 : 0)) + ")" }, parent);
    var g = svgEl("g", null, pos);
    var base = clamp(num(cn.intensity, 0.3), 0, 1);
    g.style.opacity = String(base);
    var tw = wid * 0.22, bw = wid * 0.8;
    svgEl("polygon", { points: pts([[-tw, 0], [tw, 0], [bw, L], [-bw, L]]), fill: grad(h.defs, "l", [[0, col, 0.75], [0.45, col, 0.28], [0.85, col, 0.06], [1, col, 0]]) }, g);
    svgEl("polygon", { points: pts([[-tw * 0.4, 0], [tw * 0.4, 0], [bw * 0.35, L * 0.8], [-bw * 0.35, L * 0.8]]), fill: grad(h.defs, "l", [[0, col, 0.5], [0.6, col, 0.08], [1, col, 0]]) }, g);
    svgEl("ellipse", { cx: 0, cy: 0, rx: tw * 2.2, ry: tw * 1.2, fill: grad(h.defs, "r", [[0, "#ffffff", 0.9], [0.4, col, 0.4], [1, col, 0]]) }, g);
    svgEl("ellipse", { cx: 0, cy: L * 0.93, rx: bw * 1.05, ry: bw * 0.16, fill: grad(h.defs, "r", [[0, col, 0.35], [1, col, 0]]) }, g);
    var key = "cone" + idx;
    h._st[key] = base;
    return { el: g, base, key };
  }
  function setCamera(h, cx, cy, zoom) {
    if (typeof gsap !== "undefined") {
      gsap.set(h.camPan, { x: CX - cx, y: CY - cy });
      gsap.set(h.camZoom, { scale: zoom || 1 });
    } else {
      h.camPan.style.transform = "translate(" + (CX - cx) + "px," + (CY - cy) + "px)";
    }
  }
  function track(tl, h, key, el, to, t, dur, ease) {
    var from = h._st[key] == null ? 0 : h._st[key];
    var last = h._last[key];
    if (last && last.end > t + 1e-6) {
      var nd = Math.max(1e-3, t - last.start);
      last.tween.duration(nd);
      from = last.to;
    }
    var d = Math.max(1e-3, dur);
    var tw = tl.fromTo(el, { opacity: from }, { opacity: to, duration: d, ease: ease || "sine.inOut", immediateRender: false }, t);
    h._last[key] = { tween: tw, start: t, end: t + d, to };
    h._st[key] = to;
    return tw;
  }
  function lightPreset(tl, h, preset, t, durSec, opts) {
    opts = opts || {};
    var dur = Math.max(1e-3, num(durSec, 0.5)), S = h.set, r = rng(hashSeed(preset) + Math.round(t * 30));
    var conesTo = function(k, d, ease, tt) {
      h.cones.forEach(function(c) {
        track(tl, h, c.key, c.el, r2(c.base * k), tt == null ? t : tt, d, ease);
      });
    };
    switch (preset) {
      case "storm": {
        var flash = opts.flash !== false;
        if (flash) {
          track(tl, h, "bolt", h.bolt, 0.85, t, 1e-3, "none");
          track(tl, h, "bolt", h.bolt, 0, t + 1 / 30, 0.3, "expo.out");
          if (opts.x != null && opts.y != null) {
            var bw = drawWorldBolt(h, r, opts.x, opts.y), bk = "boltW" + h._boltN;
            h._st[bk] = 0;
            track(tl, h, bk, bw, 1, t, 1e-3, "none");
            track(tl, h, bk, bw, 0, t + 4 / 30, 0.16, "power1.in");
          } else {
            drawBolt(h, r);
            track(tl, h, "boltSvg", h.boltSvg, 1, t, 1e-3, "none");
            track(tl, h, "boltSvg", h.boltSvg, 0, t + 3 / 30, 0.12, "power1.in");
          }
          var fa = opts.flicker_at === false ? null : num(opts.flicker_at, 0.42);
          if (fa != null && dur > fa + 0.25) {
            track(tl, h, "bolt", h.bolt, 0.5, t + fa, 1e-3, "none");
            track(tl, h, "bolt", h.bolt, 0, t + fa + 1 / 30, 0.22, "expo.out");
          }
        }
        track(tl, h, "dark", h.dark, num(opts.level, 0.5), t, 0.12, "power2.out");
        track(tl, h, "cold", h.cold, num(opts.cold, 0.24), t, 0.12, "power2.out");
        track(tl, h, "warm", h.warm, 0, t, 0.2);
        track(tl, h, "rays", h.rays, r2(h.rayBase * 0.2), t, 0.15);
        conesTo(0.45, 0.15);
        break;
      }
      case "dawn":
        track(tl, h, "dark", h.dark, 0, t, dur);
        track(tl, h, "cold", h.cold, 0, t, dur);
        track(tl, h, "warm", h.warm, num(opts.level, 0.5), t, dur);
        track(tl, h, "rays", h.rays, Math.max(h.rayBase, 0.6), t, dur);
        conesTo(1, dur);
        break;
      case "dim":
        track(tl, h, "dark", h.dark, num(opts.level, 0.35), t, dur);
        track(tl, h, "rays", h.rays, r2(h.rayBase * 0.4), t, dur);
        conesTo(0.5, dur);
        break;
      case "restore":
        ["dark", "cold", "warm", "spotDim"].forEach(function(k) {
          track(tl, h, k, h[k], 0, t, dur);
        });
        track(tl, h, "rays", h.rays, h.rayBase, t, dur);
        conesTo(1, dur);
        h.spots.forEach(function(sp2) {
          track(tl, h, sp2.key, sp2.el, 0, t, dur);
        });
        break;
      case "god_rays_on":
        if (opts.x != null || opts.y != null) {
          var nx = num(opts.x, num((S.god_rays || {}).x, S.world[0] / 2)) - num((S.god_rays || {}).x, S.world[0] / 2);
          var ny = num(opts.y, num((S.god_rays || {}).y, -200)) - num((S.god_rays || {}).y, -200);
          tl.fromTo(h.raysPos, { x: h._st.raysX, y: h._st.raysY }, { x: nx, y: ny, duration: 1e-3, ease: "none", immediateRender: false }, Math.max(0, t - 2e-3));
          h._st.raysX = nx;
          h._st.raysY = ny;
        }
        track(tl, h, "rays", h.rays, num(opts.intensity, 0.85), t, dur, "power2.inOut");
        track(tl, h, "dark", h.dark, num(opts.dark, 0), t, dur);
        break;
      case "god_rays_off":
        track(tl, h, "rays", h.rays, 0, t, dur);
        break;
      case "spot_on": {
        var sp = makeSpot(h, num(opts.x, S.camera.x), num(opts.y, S.camera.y + 400), num(opts.w, 240), opts.color);
        track(tl, h, sp.key, sp.el, num(opts.intensity, 0.9), t, Math.min(dur, 0.4), "power2.out");
        track(tl, h, "spotDim", h.spotDim, num(opts.dim, 0.3), t, Math.min(dur, 0.4));
        break;
      }
      case "spot_off":
        h.spots.forEach(function(sp2) {
          if (h._st[sp2.key] > 0) track(tl, h, sp2.key, sp2.el, 0, t, dur);
        });
        track(tl, h, "spotDim", h.spotDim, 0, t, dur);
        break;
      default:
        if (root.console) console.warn("[P3Set] unknown light preset", preset);
    }
    return h;
  }
  function makeSpot(h, x, y, w, color) {
    var col = color || mix(h.set.pal.light, h.set.accent, 0.25);
    var L = 1300, g = svgEl("g", { transform: "translate(" + r1(x) + "," + r1(y - L) + ")" }, h.spotsG);
    var inner = svgEl("g", null, g);
    inner.style.opacity = "0";
    svgEl("polygon", { points: pts([[-w * 0.14, 0], [w * 0.14, 0], [w * 0.62, L], [-w * 0.62, L]]), fill: grad(h.defs, "l", [[0, col, 0.15], [0.6, col, 0.35], [1, col, 0.5]]) }, inner);
    svgEl("ellipse", { cx: 0, cy: L, rx: w * 0.75, ry: w * 0.16, fill: grad(h.defs, "r", [[0, col, 0.8], [1, col, 0]]) }, inner);
    var key = "spot" + h.spots.length;
    h._st[key] = 0;
    var sp = { el: inner, key, x, y };
    h.spots.push(sp);
    return sp;
  }
  function drawWorldBolt(h, r, tx, ty) {
    h._boltN = (h._boltN || 0) + 1;
    var g = svgEl("g", null, h.svg);
    g.style.opacity = "0";
    var y0 = ty - 1900, x = tx + rr(r, -220, 220), y = y0, p = [[x, y]], steps = 14;
    for (var i = 1; i <= steps; i++) {
      y = y0 + (ty - y0) * i / steps;
      x = i === steps ? tx : x + (tx - x) / (steps - i + 1) + rr(r, -55, 55);
      p.push([x, y]);
    }
    var glow = h._boltGlow || (h._boltGlow = blurFilter(h.defs, 12));
    svgEl("ellipse", { cx: r1(tx), cy: r1(ty), rx: 170, ry: 46, fill: grad(h.defs, "r", [[0, "#dfe8ff", 0.9], [1, "#9fb8ff", 0]]) }, g);
    svgEl("path", { d: openPath(p), fill: "none", stroke: "#b9ccff", "stroke-width": 18, opacity: 0.6, filter: glow }, g);
    svgEl("path", { d: openPath(p), fill: "none", stroke: "#ffffff", "stroke-width": 4.5, "stroke-linejoin": "round" }, g);
    for (var b = 0; b < 2; b++) {
      var bi = ri(r, 3, steps - 4), q = [p[bi]], bx = p[bi][0], by = p[bi][1];
      for (var k = 0; k < 3; k++) {
        bx += rr(r, 40, 90) * (b ? 1 : -1);
        by += rr(r, 60, 110);
        q.push([bx, by]);
      }
      svgEl("path", { d: openPath(q), fill: "none", stroke: "#e6edff", "stroke-width": 2.2, opacity: 0.8 }, g);
    }
    return g;
  }
  function drawBolt(h, r) {
    var x = rr(r, 260, 820), y = -10, p = [[x, y]];
    while (y < rr(r, 520, 820)) {
      y += rr(r, 40, 90);
      x += rr(r, -60, 60);
      p.push([x, y]);
    }
    var g = svgEl("g", null, h.boltSvg);
    var glow = blurFilter(h.boltDefs, 10);
    svgEl("path", { d: openPath(p), fill: "none", stroke: "#b9ccff", "stroke-width": 14, opacity: 0.6, filter: glow }, g);
    svgEl("path", { d: openPath(p), fill: "none", stroke: "#ffffff", "stroke-width": 3.5, "stroke-linejoin": "round" }, g);
    var bi = ri(r, 2, p.length - 2), q = [p[bi]], bx = p[bi][0], by = p[bi][1];
    for (var k = 0; k < 3; k++) {
      bx += rr(r, 30, 70) * (r() < 0.5 ? -1 : 1);
      by += rr(r, 40, 70);
      q.push([bx, by]);
    }
    svgEl("path", { d: openPath(q), fill: "none", stroke: "#e6edff", "stroke-width": 2, opacity: 0.8 }, g);
  }
  function ambient(tl, h, t0, t1, seed) {
    var r = rng(seed == null ? 7 : seed), span = Math.max(0.1, t1 - t0);
    h.fogBands.forEach(function(b, i) {
      var dx = (i % 2 ? 1 : -1) * rr(r, 18, 30) * span;
      tl.fromTo(b, { x: 0 }, { x: r1(clamp(dx, -480, 480)), duration: span, ease: "none", immediateRender: false }, t0);
    });
    h.beams.forEach(function(b) {
      var base = parseFloat(b.style.opacity) || 0.7, t = t0 + rr(r, 0, 1.5), cur = base;
      while (t < t1 - 0.5) {
        var d = Math.min(rr(r, 1.6, 3.2), t1 - t), nv = r2(clamp(base * rr(r, 0.55, 1.15), 0.2, 1));
        tl.fromTo(b, { opacity: cur }, { opacity: nv, duration: d, ease: "sine.inOut", immediateRender: false }, t);
        cur = nv;
        t += d;
      }
    });
    (h.moteList || []).forEach(function(m) {
      tl.fromTo(m, { x: 0, y: 0 }, { x: r1(rr(r, -40, 40) * span / 10), y: r1(rr(r, 20, 70) * span / 10), duration: span, ease: "none", immediateRender: false }, t0);
    });
  }
  function propColors(base, P, accent) {
    return { face: base, faceTop: mix(base, P.rim, 0.08), faceBot: darken(base, 0.5), top: mix(base, P.rim, 0.32), topBack: mix(base, P.rim, 0.14), side: darken(base, 0.32), rim: P.rim, line: darken(base, 0.55), light: P.light, accent, pal: P };
  }
  function makeKit(spec, body, defs, P) {
    var accent = spec.accent || current.accent;
    var base = spec.color || P.prop;
    var c = propColors(base, P, accent);
    var kit = { svg: svgEl, defs, body, c, P, accent, rng: rng(spec.id || spec.type || "prop"), mix, darken, lighten, rgba, pts, grad: function(kind, stops, attrs) {
      return grad(defs, kind, stops, attrs);
    }, vgrad: function(a, b) {
      return grad(defs, "l", [[0, a], [1, b]]);
    }, blur: function(sd) {
      return blurFilter(defs, sd);
    }, noshard: function(e) {
      e.setAttribute("class", ((e.getAttribute("class") || "") + " p3-noshard").trim());
      return e;
    }, shadow: function(w, op, dy) {
      return svgEl("ellipse", { "class": "p3-noshard", cx: 0, cy: dy || 2, rx: r1(w * 0.62), ry: r1(Math.max(6, w * 0.07)), fill: grad(defs, "r", [[0, "#000000", op == null ? 0.6 : op], [1, "#000000", 0]]) }, body);
    }, slab: function(parent, x0, w, h, d, opts) {
      opts = opts || {};
      var yTop = -h, g = svgEl("g", null, parent || body);
      svgEl("rect", { x: r1(x0), y: r1(yTop + d * 0.5), width: r1(w), height: r1(Math.max(1, h - d * 0.5 - (opts.lift || 0))), fill: opts.faceFill || grad(defs, "l", [[0, c.faceTop], [1, c.faceBot]]) }, g);
      var ins = d * 0.7;
      svgEl("polygon", { points: pts([[x0, yTop + d * 0.5], [x0 + w, yTop + d * 0.5], [x0 + w - ins, yTop - d * 0.5], [x0 + ins, yTop - d * 0.5]]), fill: opts.topFill || grad(defs, "l", [[0, c.topBack], [1, c.top]]) }, g);
      svgEl("line", { x1: r1(x0 + 1), y1: r1(yTop + d * 0.5), x2: r1(x0 + w - 1), y2: r1(yTop + d * 0.5), stroke: opts.rim || c.rim, "stroke-width": 2, opacity: opts.rimOp == null ? 0.55 : opts.rimOp }, g);
      svgEl("line", { x1: r1(x0 + 1), y1: r1(yTop + d * 0.5 + 2), x2: r1(x0 + 1), y2: r1(-(opts.lift || 0)), stroke: c.rim, "stroke-width": 1.5, opacity: 0.12 }, g);
      return g;
    } };
    return kit;
  }
  var PROPS = { block: function(s, k) {
    var w = s.w, h = s.h, d = Math.min(22, Math.max(8, w * 0.14));
    k.shadow(w);
    k.slab(null, -w / 2, w, h, d);
    var r = k.rng;
    if (h > 60) svgEl("line", { x1: r1(-w / 2 + 8), y1: r1(-h * rr(r, 0.35, 0.6)), x2: r1(w / 2 - 8), y2: r1(-h * rr(r, 0.35, 0.6)), stroke: k.c.line, "stroke-width": 2, opacity: 0.35 }, k.body);
    return { top: -h, outline: [[-w / 2, 0], [-w / 2, -h + d / 2], [-w / 2 + d * 0.7, -h - d / 2], [w / 2 - d * 0.7, -h - d / 2], [w / 2, -h + d / 2], [w / 2, 0]] };
  }, wall: function(s, k) {
    var w = s.w, h = s.h, d = Math.min(16, w * 0.25), r = k.rng, c = k.c;
    k.shadow(w * 1.6);
    k.slab(null, -w / 2, w, h - 14, d * 0.6, { rimOp: 0.2 });
    var g = svgEl("g", { opacity: 0.55 }, k.body), row = 0;
    for (var y = -24; y > -h + 20; y -= rr(r, 30, 42), row++) {
      svgEl("line", { x1: r1(-w / 2 + 2), y1: r1(y), x2: r1(w / 2 - 2), y2: r1(y), stroke: c.line, "stroke-width": 2 }, g);
      var jx = (row % 2 ? -0.2 : 0.22) * w + rr(r, -6, 6);
      svgEl("line", { x1: r1(jx), y1: r1(y), x2: r1(jx), y2: r1(y - 30), stroke: c.line, "stroke-width": 2 }, g);
      svgEl("line", { x1: r1(-w / 2 + 3), y1: r1(y - 2), x2: r1(w / 2 - 3), y2: r1(y - 2), stroke: c.rim, "stroke-width": 1, opacity: 0.12 }, g);
    }
    var cx = rr(r, -w * 0.2, w * 0.2), cy = -h * rr(r, 0.4, 0.7), cp = [[cx, cy]];
    for (var i = 0; i < 4; i++) {
      cx += rr(r, -10, 10);
      cy += rr(r, 14, 26);
      cp.push([cx, cy]);
    }
    svgEl("path", { d: openPath(cp), fill: "none", stroke: c.line, "stroke-width": 2.5, opacity: 0.7 }, k.body);
    var cw = w + 14;
    k.slab(null, -cw / 2, cw, h, 12, { lift: h - 16 });
    return { top: -h, outline: [[-w / 2, 0], [-w / 2, -h + 16], [-cw / 2, -h + 16], [-cw / 2, -h - 6], [cw / 2, -h - 6], [cw / 2, -h + 16], [w / 2, -h + 16], [w / 2, 0]] };
  }, boulder: function(s, k) {
    var w = s.w, h = s.h || w * 0.8, r = k.rng, c = k.c, n = 11, p = [];
    k.shadow(w * 1.05, 0.7);
    for (var i = 0; i < n; i++) {
      var a = Math.PI / 2 + i / n * Math.PI * 2, rad = rr(r, 0.86, 1.08);
      var x = Math.cos(a) * w / 2 * rad, y = -h / 2 + Math.sin(a) * h / 2 * rad;
      p.push([x, Math.min(y, 0)]);
    }
    var d = smoothClosed(p);
    svgEl("path", { d, fill: k.grad("r", [[0, mix(c.face, c.rim, 0.35)], [0.45, c.face], [1, c.faceBot]], { cx: "0.42", cy: "0.22", r: "0.85", fx: "0.4", fy: "0.12" }) }, k.body);
    svgEl("path", { d: "M" + r1(w * 0.05) + "," + r1(-h * 0.95) + " L" + r1(w * 0.18) + "," + r1(-h * 0.5) + " L" + r1(w * 0.46) + "," + r1(-h * 0.36) + " L" + r1(w * 0.42) + ",0 L" + r1(-w * 0.1) + ",0 Z", fill: c.faceBot, opacity: 0.35 }, k.body);
    svgEl("path", { d: "M" + r1(-w * 0.36) + "," + r1(-h * 0.62) + " L" + r1(w * 0.18) + "," + r1(-h * 0.5), fill: "none", stroke: c.rim, "stroke-width": 1.5, opacity: 0.18 }, k.body);
    var up = p.filter(function(q) {
      return q[1] < -h * 0.55;
    }).sort(function(a2, b) {
      return a2[0] - b[0];
    });
    if (up.length > 1) svgEl("path", { d: openPath(up), fill: "none", stroke: c.rim, "stroke-width": 2.5, opacity: 0.45, "stroke-linecap": "round" }, k.body);
    var cx = rr(r, -w * 0.15, w * 0.1), cy = -h * 0.75, cp = [[cx, cy]];
    for (var j = 0; j < 3; j++) {
      cx += rr(r, -14, 18);
      cy += rr(r, 14, 22);
      cp.push([cx, cy]);
    }
    svgEl("path", { d: openPath(cp), fill: "none", stroke: c.line, "stroke-width": 2.5, opacity: 0.6 }, k.body);
    return { top: -h, h, outline: p };
  }, path: function(s, k) {
    var w = s.w, h = s.h, d = 26, r = k.rng, c = k.c;
    var front = d * 0.35, back = -d * 0.65;
    var fp = [[-w / 2, front]];
    for (var x = -w / 2; x <= w / 2; x += 40) fp.push([x, front]);
    var bot = [];
    for (var x2 = w / 2; x2 >= -w / 2; x2 -= 60) bot.push([x2, h + rr(r, -18, 18)]);
    svgEl("polygon", { points: pts([[-w / 2, front], [w / 2, front]].concat(bot)), fill: k.grad("l", [[0, c.faceTop, 1], [0.5, c.face, 0.9], [1, c.faceBot, 0]]) }, k.body);
    var sg = svgEl("g", { opacity: 0.3 }, k.body);
    for (var i = 0; i < Math.round(w / 220); i++) {
      var sx = rr(r, -w / 2, w / 2 - 200), sy = rr(r, front + 12, h * 0.6);
      svgEl("line", { x1: r1(sx), y1: r1(sy), x2: r1(sx + rr(r, 80, 220)), y2: r1(sy + rr(r, -4, 4)), stroke: c.line, "stroke-width": 2 }, sg);
    }
    var ends = Math.min(30, w * 0.05);
    svgEl("polygon", { points: pts([[-w / 2, front], [w / 2, front], [w / 2 - ends, back], [-w / 2 + ends, back]]), fill: k.grad("l", [[0, c.topBack], [1, c.top]]) }, k.body);
    svgEl("line", { x1: r1(-w / 2), y1: r1(front), x2: r1(w / 2), y2: r1(front), stroke: c.rim, "stroke-width": 2.5, opacity: 0.5 }, k.body);
    var pg = svgEl("g", null, k.body);
    for (var j = 0; j < Math.round(w / 90); j++) {
      var px = rr(r, -w / 2 + 40, w / 2 - 40), py = rr(r, back + 4, front - 3), ps = rr(r, 3, 8);
      svgEl("ellipse", { cx: r1(px), cy: r1(py), rx: r1(ps), ry: r1(ps * 0.5), fill: c.faceBot, opacity: 0.7 }, pg);
      svgEl("ellipse", { cx: r1(px - 1), cy: r1(py - ps * 0.25), rx: r1(ps * 0.6), ry: r1(ps * 0.22), fill: c.rim, opacity: 0.2 }, pg);
    }
    return { top: 0, h, outline: [[-w / 2, back], [w / 2, back], [w / 2, h], [-w / 2, h]], bbox: [-w / 2, back, w, h - back] };
  }, stairs: function(s, k) {
    var w = s.w, h = s.h, n = Math.max(2, Math.round(s.steps)), dir = s.dir === -1 ? -1 : 1, c = k.c;
    var run = w / n, rise = h / n, d = Math.min(22, run * 0.3), steps = [];
    var X = function(x) {
      return dir * x;
    };
    k.shadow(w * 1.05);
    var prof = [[X(-w / 2), 0]];
    for (var i = 0; i < n; i++) {
      prof.push([X(-w / 2 + i * run), -(i + 1) * rise]);
      prof.push([X(-w / 2 + (i + 1) * run), -(i + 1) * rise]);
    }
    prof.push([X(w / 2), 0]);
    if (s.style === "floating") {
      for (var f = 0; f < n; f++) {
        var fx0 = -w / 2 + f * run, sg = svgEl("g", { transform: dir < 0 ? "scale(-1,1)" : null }, k.body);
        k.slab(sg, fx0, run + 2, (f + 1) * rise, d, { lift: (f + 1) * rise - Math.min(rise * 0.9, 60) });
        steps.push({ x: r1(X(fx0 + run / 2)), y: r1(-(f + 1) * rise) });
      }
    } else {
      svgEl("polygon", { points: pts(prof), fill: k.grad("l", [[0, c.face], [1, c.faceBot]]) }, k.body);
      var sg2 = svgEl("g", { transform: dir < 0 ? "scale(-1,1)" : null }, k.body);
      for (var j = 0; j < n; j++) {
        var x0 = -w / 2 + j * run, y = -(j + 1) * rise;
        svgEl("rect", { x: r1(x0), y: r1(y + d * 0.5), width: r1(run), height: r1(Math.min(rise, 80) - d * 0.5), fill: k.grad("l", [[0, c.faceTop, 0.9], [1, c.face, 0]]) }, sg2);
        svgEl("polygon", { points: pts([[x0, y + d * 0.5], [x0 + run, y + d * 0.5], [x0 + run - d * 0.3, y - d * 0.5], [x0 + d * 0.5, y - d * 0.5]]), fill: k.grad("l", [[0, c.topBack], [1, c.top]]) }, sg2);
        svgEl("line", { x1: r1(x0), y1: r1(y + d * 0.5), x2: r1(x0 + run), y2: r1(y + d * 0.5), stroke: c.rim, "stroke-width": 2, opacity: 0.55 }, sg2);
        svgEl("line", { x1: r1(x0 + 1), y1: r1(y + d * 0.5), x2: r1(x0 + 1), y2: r1(y + rise), stroke: c.rim, "stroke-width": 1.5, opacity: 0.12 }, sg2);
        steps.push({ x: r1(X(x0 + run / 2)), y: r1(y) });
      }
    }
    return { top: -h, outline: prof, pieces: { steps } };
  }, door: function(s, k) {
    var w = s.w, h = s.h, c = k.c, jamb = 14, lightCol = s.light || k.accent;
    k.shadow(w * 1.2);
    var spill = svgEl("polygon", { points: pts([[-w / 2 + jamb, 0], [w / 2 - jamb, 0], [w * 1.1, 46], [-w * 1.1, 46]]), fill: k.grad("l", [[0, lightCol, 0.5], [1, lightCol, 0]]) }, k.body);
    spill.style.opacity = s.open ? "1" : "0.25";
    svgEl("rect", { x: r1(-w / 2), y: r1(-h), width: w, height: h, fill: c.side }, k.body);
    svgEl("rect", { x: r1(-w / 2 - 8), y: r1(-h - 16), width: w + 16, height: 18, fill: c.top }, k.body);
    svgEl("line", { x1: r1(-w / 2 - 8), y1: r1(-h - 16), x2: r1(w / 2 + 8), y2: r1(-h - 16), stroke: c.rim, "stroke-width": 2, opacity: 0.6 }, k.body);
    var iw = w - jamb * 2, ih = h - jamb;
    var inside = svgEl("rect", { x: r1(-iw / 2), y: r1(-h + jamb), width: r1(iw), height: r1(ih), fill: k.grad("l", [[0, mix(lightCol, "#ffffff", 0.5)], [1, lightCol]]) }, k.body);
    var glow = svgEl("ellipse", { cx: 0, cy: r1(-h / 2), rx: r1(w * 1.1), ry: r1(h * 0.75), fill: k.grad("r", [[0, lightCol, 0.35], [1, lightCol, 0]]) }, k.body);
    glow.style.opacity = s.open ? "1" : "0";
    var hinge = svgEl("g", { transform: "translate(" + r1(-iw / 2) + ",0)" }, k.body);
    var leaf = svgEl("g", null, hinge);
    svgEl("rect", { x: 0, y: r1(-h + jamb), width: r1(iw), height: r1(ih - 3), fill: k.grad("l", [[0, c.faceTop], [1, c.faceBot]]) }, leaf);
    svgEl("rect", { x: 12, y: r1(-h + jamb + 16), width: r1(iw - 24), height: r1(ih * 0.36), fill: "none", stroke: c.line, "stroke-width": 3, opacity: 0.7 }, leaf);
    svgEl("rect", { x: 12, y: r1(-h + jamb + ih * 0.5), width: r1(iw - 24), height: r1(ih * 0.4), fill: "none", stroke: c.line, "stroke-width": 3, opacity: 0.7 }, leaf);
    svgEl("circle", { cx: r1(iw - 14), cy: r1(-h * 0.48), r: 5, fill: c.rim, opacity: 0.8 }, leaf);
    svgEl("line", { x1: 0, y1: r1(-h + jamb), x2: r1(iw), y2: r1(-h + jamb), stroke: c.rim, "stroke-width": 1.5, opacity: 0.3 }, leaf);
    var under = svgEl("rect", { x: r1(-iw / 2), y: -4, width: r1(iw), height: 4, fill: mix(lightCol, "#ffffff", 0.4) }, k.body);
    if (typeof gsap !== "undefined") gsap.set(leaf, { scaleX: s.open ? 0.12 : 1, svgOrigin: "0 0" });
    else if (s.open) leaf.setAttribute("transform", "scale(0.12,1)");
    return { top: -h, outline: [[-w / 2 - 8, 0], [-w / 2 - 8, -h - 16], [w / 2 + 8, -h - 16], [w / 2 + 8, 0]], pieces: { leaf, inside, glow, spill, under } };
  }, mountain: function(s, k) {
    var w = s.w, h = s.h, r = k.rng, c = k.c, px = rr(r, -0.06, 0.06) * w, plat = Math.max(46, w * 0.07), n = 9;
    var left = [[-w / 2, 0]], right = [];
    for (var i = 1; i < n; i++) {
      var t = i / n, e = Math.pow(t, 0.85);
      left.push([-w / 2 + (w / 2 + px - plat / 2) * e + rr(r, -0.035, 0.035) * w, -h * t + (i % 2 ? rr(r, 0, 0.04) * h : 0)]);
    }
    left.push([px - plat / 2, -h]);
    right.push([px + plat / 2, -h]);
    for (var j = n - 1; j >= 1; j--) {
      var u = j / n, e2 = Math.pow(u, 0.85);
      right.push([w / 2 - (w / 2 - px - plat / 2) * e2 + rr(r, -0.035, 0.035) * w, -h * u + (j % 2 ? rr(r, 0, 0.04) * h : 0)]);
    }
    right.push([w / 2, 0]);
    var outline = left.concat(right);
    svgEl("polygon", { points: pts(outline), fill: k.grad("l", [[0, mix(c.face, c.rim, 0.16)], [0.55, c.face], [1, c.faceBot]]) }, k.body);
    var ridge = [[px + plat / 2, -h]], rx = px + plat / 2;
    for (var q = 1; q <= n; q++) {
      rx += rr(r, 5e-3, 0.045) * w;
      ridge.push([rx, -h + h * q / n]);
    }
    svgEl("polygon", { points: pts(ridge.concat(right.slice().reverse())), fill: darken(c.face, 0.55), opacity: 0.7 }, k.body);
    for (var gI = 0; gI < 3; gI++) {
      var gx = px - plat / 2 - rr(r, 0.05, 0.25) * w, gy = -h * rr(r, 0.45, 0.85), gp = [[gx, gy]];
      for (var z = 0; z < 4; z++) {
        gx += rr(r, -0.03, 0.01) * w;
        gy += h * rr(r, 0.06, 0.12);
        gp.push([gx, Math.min(0, gy)]);
      }
      svgEl("path", { d: openPath(gp), fill: "none", stroke: c.faceBot, "stroke-width": 3, opacity: 0.55, "stroke-linejoin": "round" }, k.body);
    }
    var capY = -h * 0.84, cap = [];
    left.forEach(function(p) {
      if (p[1] <= capY) cap.push(p);
    });
    ridge.forEach(function(p) {
      if (p[1] <= capY + h * 0.02) cap.push(p);
    });
    var lx = Math.max.apply(null, cap.map(function(p) {
      return p[0];
    })), sx = Math.min.apply(null, cap.map(function(p) {
      return p[0];
    }));
    for (var m = 1; m < 6; m++) cap.push([lx - (lx - sx) * m / 6, capY + (m % 2 ? rr(r, 0.01, 0.05) : -rr(r, 0, 0.02)) * h]);
    svgEl("polygon", { points: pts(cap), fill: mix(c.face, c.light, 0.3), opacity: 0.6 }, k.body);
    svgEl("path", { d: openPath(left.slice(1)), fill: "none", stroke: c.rim, "stroke-width": 2.5, opacity: 0.55, "stroke-linejoin": "round" }, k.body);
    svgEl("rect", { x: r1(px - plat / 2), y: r1(-h - 3), width: r1(plat), height: 6, rx: 3, fill: mix(c.top, c.light, 0.3) }, k.body);
    k.shadow(w * 0.9, 0.5);
    return { top: -h, outline };
  }, pillar: function(s, k) {
    var w = s.w, h = s.h, c = k.c, ry = Math.max(8, w * 0.11), A = k.accent;
    k.shadow(w * 1.15, 0.7);
    var pieces = {};
    if (s.glow) {
      var beam = svgEl("polygon", { points: pts([[-w * 0.42, -h], [w * 0.42, -h], [w * 0.7, -h - 900], [-w * 0.7, -h - 900]]), fill: k.grad("l", [[0, A, 0], [0.7, A, 0.1], [1, A, 0.28]]), filter: k.blur(10) }, k.body);
      var halo = svgEl("ellipse", { cx: 0, cy: r1(-h), rx: r1(w * 1.3), ry: r1(w * 0.55), fill: k.grad("r", [[0, A, 0.55], [0.5, A, 0.16], [1, A, 0]]) }, k.body);
      pieces.beam = beam;
      pieces.halo = halo;
    }
    var cyl = k.grad("l", [[0, darken(c.face, 0.45)], [0.28, mix(c.face, c.rim, 0.22)], [0.5, c.face], [1, darken(c.face, 0.6)]], { x1: 0, y1: 0, x2: 1, y2: 0 });
    svgEl("rect", { x: r1(-w * 0.58), y: -18, width: r1(w * 1.16), height: 18, fill: c.side }, k.body);
    svgEl("line", { x1: r1(-w * 0.58), y1: -18, x2: r1(w * 0.58), y2: -18, stroke: c.rim, "stroke-width": 2, opacity: 0.3 }, k.body);
    svgEl("rect", { x: r1(-w / 2), y: r1(-h), width: w, height: r1(h - 18), fill: cyl }, k.body);
    for (var f = 1; f < 6; f++) {
      var fx2 = -w / 2 + w * f / 6;
      svgEl("line", { x1: r1(fx2), y1: r1(-h + 22), x2: r1(fx2), y2: -24, stroke: darken(c.face, 0.5), "stroke-width": 2, opacity: 0.35 }, k.body);
    }
    svgEl("rect", { x: r1(-w / 2), y: r1(-h + 10), width: w, height: 26, fill: k.grad("l", [[0, "#000000", 0.45], [1, "#000000", 0]]) }, k.body);
    svgEl("rect", { x: r1(-w * 0.55), y: r1(-h - 2), width: r1(w * 1.1), height: 14, fill: k.grad("l", [[0, darken(c.face, 0.3)], [0.3, mix(c.face, c.rim, 0.3)], [1, darken(c.face, 0.5)]], { x1: 0, y1: 0, x2: 1, y2: 0 }) }, k.body);
    var topFill = s.glow ? k.grad("r", [[0, "#ffffff"], [0.35, mix(A, "#ffffff", 0.45)], [1, A]]) : k.grad("l", [[0, c.topBack], [1, c.top]]);
    var top = svgEl("ellipse", { cx: 0, cy: r1(-h - 2), rx: r1(w * 0.55), ry: r1(ry), fill: topFill }, k.body);
    svgEl("path", { d: "M" + r1(-w * 0.55) + "," + r1(-h - 2) + " A" + r1(w * 0.55) + "," + r1(ry) + " 0 0 0 " + r1(w * 0.55) + "," + r1(-h - 2), fill: "none", stroke: s.glow ? mix(A, "#ffffff", 0.5) : c.rim, "stroke-width": 2.5, opacity: s.glow ? 0.9 : 0.5 }, k.body);
    if (s.glow) svgEl("path", { d: "M" + r1(-w * 0.5) + "," + r1(-h + 14) + " L" + r1(-w * 0.5) + "," + r1(-h * 0.55), stroke: A, "stroke-width": 3, opacity: 0.45, fill: "none" }, k.body);
    pieces.top = top;
    return { top: -h, outline: [[-w * 0.58, 0], [-w * 0.58, -18], [-w / 2, -18], [-w / 2, -h], [-w * 0.55, -h - ry], [w * 0.55, -h - ry], [w / 2, -h], [w / 2, -18], [w * 0.58, -18], [w * 0.58, 0]], pieces };
  }, platform: function(s, k) {
    var w = s.w, h = s.h, c = k.c, A = k.accent, d = Math.min(26, w * 0.09), pieces = {};
    if (!s.float) k.shadow(w);
    if (s.glow) {
      pieces.halo = svgEl("ellipse", { cx: 0, cy: r1(-h), rx: r1(w * 0.85), ry: r1(w * 0.3), fill: k.grad("r", [[0, A, 0.45], [0.5, A, 0.12], [1, A, 0]]) }, k.body);
      pieces.beam = svgEl("polygon", { points: pts([[-w * 0.4, -h], [w * 0.4, -h], [w * 0.62, -h - 800], [-w * 0.62, -h - 800]]), fill: k.grad("l", [[0, A, 0], [0.75, A, 0.08], [1, A, 0.22]]), filter: k.blur(10) }, k.body);
    }
    var D = Math.max(h, w * 0.26);
    var under = [[-w / 2, -h + d * 0.5 + 2], [w / 2, -h + d * 0.5 + 2], [w * 0.38, D * 0.45], [w * 0.12, D], [-w * 0.08, D * 0.8], [-w * 0.34, D * 0.5]];
    if (s.float) svgEl("polygon", { points: pts(under), fill: k.grad("l", [[0, c.face], [1, c.faceBot, 0.2]]) }, k.body);
    k.slab(null, -w / 2, w, h, d, s.glow ? { rim: mix(A, "#ffffff", 0.35), rimOp: 0.95, topFill: k.grad("l", [[0, mix(c.topBack, A, 0.35)], [1, mix(c.top, A, 0.55)]]) } : null);
    return { top: -h, outline: s.float ? [[-w / 2, -h - d / 2], [w / 2, -h - d / 2]].concat(under.slice(1)) : [[-w / 2, 0], [-w / 2, -h - d / 2], [w / 2, -h - d / 2], [w / 2, 0]], pieces };
  }, sign: function(s, k) {
    var c = k.c, text = String(s.text || s.label || "").toUpperCase(), fs = 30;
    var bw = Math.max(s.w, text.length * fs * 0.68 + 40), bh = 68, h = s.h;
    k.shadow(30);
    svgEl("rect", { x: -6, y: r1(-h + bh / 2), width: 12, height: r1(h - bh / 2), fill: k.grad("l", [[0, c.side], [1, c.faceBot]], { x1: 0, y1: 0, x2: 1, y2: 0 }) }, k.body);
    var by = -h;
    svgEl("rect", { x: r1(-bw / 2 + 4), y: r1(by + 6), width: r1(bw), height: bh, rx: 6, fill: "#000000", opacity: 0.4 }, k.body);
    svgEl("rect", { x: r1(-bw / 2), y: r1(by), width: r1(bw), height: bh, rx: 6, fill: k.grad("l", [[0, mix(c.face, c.rim, 0.15)], [1, darken(c.face, 0.25)]]) }, k.body);
    svgEl("rect", { x: r1(-bw / 2 + 6), y: r1(by + 6), width: r1(bw - 12), height: bh - 12, rx: 4, fill: "none", stroke: c.rim, "stroke-width": 1.5, opacity: 0.25 }, k.body);
    svgEl("line", { x1: r1(-bw / 2 + 6), y1: r1(by + 1), x2: r1(bw / 2 - 6), y2: r1(by + 1), stroke: c.rim, "stroke-width": 2, opacity: 0.6 }, k.body);
    var t = null;
    if (text) {
      t = svgEl("text", { x: 0, y: r1(by + bh / 2 + fs * 0.36), "text-anchor": "middle", "font-family": FONT, "font-weight": 800, "font-size": fs, "letter-spacing": 2, fill: "#ffffff" }, k.body);
      t.textContent = text;
    }
    return { top: -h, w: bw, outline: [[-6, 0], [-6, by + bh], [-bw / 2, by + bh], [-bw / 2, by], [bw / 2, by], [bw / 2, by + bh], [6, by + bh], [6, 0]], pieces: { text: t }, noLabel: true };
  }, orb: function(s, k) {
    var rad = s.w / 2, col = s.color || k.accent, cy = -rad;
    var halo = svgEl("circle", { cx: 0, cy: r1(cy), r: r1(rad * 3.2), fill: k.grad("r", [[0, col, 0.5], [0.35, col, 0.16], [1, col, 0]]) }, k.body);
    var core = svgEl("circle", { cx: 0, cy: r1(cy), r: r1(rad), fill: k.grad("r", [[0, "#ffffff"], [0.3, mix(col, "#ffffff", 0.55)], [0.8, col], [1, darken(col, 0.35)]], { cx: "0.4", cy: "0.35", r: "0.7" }) }, k.body);
    svgEl("ellipse", { cx: r1(-rad * 0.32), cy: r1(cy - rad * 0.4), rx: r1(rad * 0.28), ry: r1(rad * 0.16), fill: "#ffffff", opacity: 0.7, transform: "rotate(-30 " + r1(-rad * 0.32) + " " + r1(cy - rad * 0.4) + ")" }, k.body);
    svgEl("circle", { cx: 0, cy: r1(cy), r: r1(rad), fill: "none", stroke: mix(col, "#ffffff", 0.6), "stroke-width": 1.5, opacity: 0.6 }, k.body);
    return { top: -rad * 2, h: rad * 2, outline: [[-rad, 0], [-rad, -rad * 2], [rad, -rad * 2], [rad, 0]], pieces: { core, halo } };
  }, chain: function(s, k) {
    var c = k.c, lw = s.orient === "h" ? 30 : s.w, metal = mix(c.face, c.rim, 0.3), hi = mix(c.rim, "#ffffff", 0.2);
    var linkL = lw * 1.5, out = [];
    function link(x2, y3, ang, front) {
      var g = svgEl("g", { transform: "translate(" + r1(x2) + "," + r1(y3) + ") rotate(" + r1(ang) + ")" }, k.body);
      if (front) {
        svgEl("rect", { x: r1(-lw / 2), y: r1(-linkL / 2), width: r1(lw), height: r1(linkL), rx: r1(lw / 2), fill: "none", stroke: darken(metal, 0.4), "stroke-width": r1(lw * 0.3) }, g);
        svgEl("rect", { x: r1(-lw / 2), y: r1(-linkL / 2), width: r1(lw), height: r1(linkL), rx: r1(lw / 2), fill: "none", stroke: metal, "stroke-width": r1(lw * 0.2) }, g);
        svgEl("path", { d: "M" + r1(-lw / 2 + 2) + "," + r1(linkL / 4) + " L" + r1(-lw / 2 + 2) + "," + r1(-linkL / 4), stroke: hi, "stroke-width": 2, opacity: 0.6, fill: "none" }, g);
      } else {
        svgEl("rect", { x: r1(-lw * 0.14), y: r1(-linkL / 2), width: r1(lw * 0.28), height: r1(linkL), rx: r1(lw * 0.14), fill: darken(metal, 0.2) }, g);
        svgEl("line", { x1: r1(-lw * 0.05), y1: r1(-linkL / 2 + 4), x2: r1(-lw * 0.05), y2: r1(linkL / 2 - 4), stroke: hi, "stroke-width": 1.5, opacity: 0.5 }, g);
      }
    }
    var step = linkL * 0.6, i = 0;
    if (s.orient === "h") {
      var L = s.w, sag = num(s.sag, 30), n = Math.max(2, Math.floor(L / step));
      for (i = 0; i <= n; i++) {
        var t = i / n, x = -L / 2 + L * t, y = -lw * 0.6 - 4 * sag * t * (1 - t) * -1 - sag;
        var slope = Math.atan2(4 * sag * (1 - 2 * t), L) * 180 / Math.PI;
        link(x, y + sag, 90 + slope, i % 2 === 0);
      }
      k.shadow(L * 0.9, 0.4);
      return { top: -lw, h: lw * 1.2, outline: [[-L / 2, 0], [-L / 2, -lw * 1.4], [L / 2, -lw * 1.4], [L / 2, 0]] };
    }
    var H = s.h;
    svgEl("rect", { x: r1(-lw * 0.8), y: r1(-H - 10), width: r1(lw * 1.6), height: 14, rx: 3, fill: c.side }, k.body);
    for (var y2 = -H + linkL / 2; y2 <= -linkL / 2 + 2; y2 += step, i++) link(0, y2, 0, i % 2 === 0);
    return { top: -H, outline: [[-lw * 0.8, 0], [-lw * 0.8, -H - 10], [lw * 0.8, -H - 10], [lw * 0.8, 0]] };
  }, desk: function(s, k) {
    var w = s.w, h = s.h, c = k.c, dir = s.dir === -1 ? -1 : 1, d = 16, pieces = {};
    k.shadow(w * 1.05, 0.65);
    var g = svgEl("g", { transform: dir < 0 ? "scale(-1,1)" : null }, k.body);
    svgEl("rect", { x: r1(w / 2 - 22), y: r1(-h + 10), width: 14, height: r1(h - 10), fill: k.grad("l", [[0, c.side], [1, c.faceBot]]) }, g);
    var dw = w * 0.36;
    svgEl("rect", { x: r1(-w / 2 + 8), y: r1(-h + 10), width: r1(dw), height: r1(h - 10), fill: k.grad("l", [[0, c.faceTop], [1, c.faceBot]]) }, g);
    for (var i = 0; i < 3; i++) {
      var yy = -h + 18 + i * (h - 26) / 3;
      svgEl("rect", { x: r1(-w / 2 + 14), y: r1(yy + 4), width: r1(dw - 12), height: r1((h - 26) / 3 - 6), fill: "none", stroke: c.line, "stroke-width": 2, opacity: 0.6 }, g);
      svgEl("rect", { x: r1(-w / 2 + 8 + dw / 2 - 10), y: r1(yy + (h - 26) / 6), width: 20, height: 4, rx: 2, fill: c.rim, opacity: 0.5 }, g);
    }
    k.slab(g, -w / 2, w, h, d, { lift: h - 14 });
    if (s.lamp) {
      var L = svgEl("g", { transform: "translate(" + r1(w / 2 - 60) + "," + r1(-h - d / 2) + ")" }, g);
      var warm = "#ffd49a";
      pieces.glow = svgEl("ellipse", { cx: -40, cy: 4, rx: 120, ry: 22, fill: k.grad("r", [[0, warm, 0.45], [1, warm, 0]]) }, L);
      svgEl("ellipse", { cx: 0, cy: 0, rx: 22, ry: 5, fill: c.side }, L);
      svgEl("line", { x1: 0, y1: -2, x2: -16, y2: -70, stroke: mix(c.face, c.rim, 0.2), "stroke-width": 5, "stroke-linecap": "round" }, L);
      svgEl("line", { x1: -16, y1: -70, x2: -50, y2: -96, stroke: mix(c.face, c.rim, 0.2), "stroke-width": 5, "stroke-linecap": "round" }, L);
      svgEl("polygon", { points: pts([[-50, -110], [-36, -92], [-74, -64], [-86, -82]]), fill: mix(c.face, c.rim, 0.25) }, L);
      svgEl("ellipse", { cx: -80, cy: -72, rx: 10, ry: 5, fill: "#fff2d6", transform: "rotate(-36 -80 -72)" }, L);
      pieces.cone = svgEl("polygon", { points: pts([[-86, -82], [-74, -64], [-10, 2], [-120, 2]]), fill: k.grad("l", [[0, warm, 0.3], [1, warm, 0.05]]), filter: k.blur(4) }, L);
    }
    return { top: -h, outline: [[-w / 2, 0], [-w / 2, -h - d / 2], [w / 2, -h - d / 2], [w / 2, 0]], pieces };
  }, phone: function(s, k) {
    var w = s.w, h = s.h, c = k.c, on = s.screen !== "off", glowCol = s.color || "#9fd4ff", pieces = {};
    if (on) pieces.glow = svgEl("ellipse", { cx: 0, cy: r1(-h / 2), rx: r1(w * 2.6), ry: r1(h * 1.4), fill: k.grad("r", [[0, glowCol, 0.4], [0.5, glowCol, 0.1], [1, glowCol, 0]]) }, k.body);
    svgEl("rect", { x: r1(-w / 2), y: r1(-h), width: w, height: h, rx: r1(w * 0.16), fill: darken(c.face, 0.45) }, k.body);
    svgEl("rect", { x: r1(-w / 2), y: r1(-h), width: w, height: h, rx: r1(w * 0.16), fill: "none", stroke: c.rim, "stroke-width": 1.5, opacity: 0.45 }, k.body);
    pieces.screen = svgEl("rect", { x: r1(-w / 2 + 4), y: r1(-h + 8), width: r1(w - 8), height: r1(h - 16), rx: r1(w * 0.1), fill: on ? k.grad("l", [[0, mix(glowCol, "#ffffff", 0.55)], [1, glowCol]]) : "#05070b" }, k.body);
    if (on) for (var i = 0; i < 3; i++) svgEl("rect", { x: r1(-w / 2 + 9), y: r1(-h + 16 + i * h * 0.22), width: r1(w - 18), height: r1(h * 0.14), rx: 3, fill: "#ffffff", opacity: 0.35 }, k.body);
    return { top: -h, outline: [[-w / 2, 0], [-w / 2, -h], [w / 2, -h], [w / 2, 0]], pieces };
  }, coin_stack: function(s, k) {
    var n = Math.max(1, Math.round(s.stacks)), coins = Array.isArray(s.coins) ? s.coins : null, r = k.rng;
    var base = s.color || "#a8853c", topC = mix(base, "#fff2c4", 0.35), edge = darken(base, 0.35);
    var cw = Math.min(56, s.w / n * 0.95), th = cw * 0.17, maxH = 0;
    k.shadow(s.w);
    for (var i = 0; i < n; i++) {
      var cnt = coins ? coins[i % coins.length] || 1 : Math.max(1, Math.round(num(s.coins, 5) * rr(r, 0.5, 1.2)));
      var x = (i - (n - 1) / 2) * (s.w / n);
      for (var j = 0; j < cnt; j++) {
        var y = -j * th - th, dx = rr(r, -2.5, 2.5);
        svgEl("rect", { x: r1(x - cw / 2 + dx), y: r1(y), width: r1(cw), height: r1(th), fill: k.grad("l", [[0, base], [0.5, edge], [1, darken(base, 0.55)]], { x1: 0, y1: 0, x2: 1, y2: 0 }) }, k.body);
        svgEl("line", { x1: r1(x - cw / 2 + dx), y1: r1(y + th), x2: r1(x + cw / 2 + dx), y2: r1(y + th), stroke: darken(base, 0.6), "stroke-width": 1.2 }, k.body);
        if (j === cnt - 1) {
          svgEl("ellipse", { cx: r1(x + dx), cy: r1(y), rx: r1(cw / 2), ry: r1(th * 0.7), fill: topC }, k.body);
          svgEl("ellipse", { cx: r1(x + dx), cy: r1(y), rx: r1(cw * 0.32), ry: r1(th * 0.42), fill: "none", stroke: base, "stroke-width": 1.5 }, k.body);
        }
      }
      maxH = Math.max(maxH, cnt * th + th * 0.7);
    }
    return { top: -maxH, h: maxH, outline: [[-s.w / 2, 0], [-s.w / 2, -maxH], [s.w / 2, -maxH], [s.w / 2, 0]] };
  }, bed: function(s, k) {
    var w = s.w, h = s.h, c = k.c, dir = s.dir === -1 ? -1 : 1, P = k.P;
    k.shadow(w * 1.05, 0.65);
    var g = svgEl("g", { transform: dir < 0 ? "scale(-1,1)" : null }, k.body);
    var mt = -h + 8;
    svgEl("rect", { x: r1(-w / 2), y: r1(-h * 1.75), width: 18, height: r1(h * 1.75), rx: 4, fill: k.grad("l", [[0, c.faceTop], [1, c.faceBot]]) }, g);
    svgEl("line", { x1: r1(-w / 2 + 2), y1: r1(-h * 1.75 + 2), x2: r1(-w / 2 + 16), y2: r1(-h * 1.75 + 2), stroke: c.rim, "stroke-width": 2, opacity: 0.5 }, g);
    svgEl("rect", { x: r1(w / 2 - 16), y: r1(-h * 1.05), width: 16, height: r1(h * 1.05), rx: 4, fill: k.grad("l", [[0, c.faceTop], [1, c.faceBot]]) }, g);
    svgEl("rect", { x: r1(-w / 2 + 14), y: r1(-h * 0.45), width: r1(w - 28), height: r1(h * 0.3), fill: c.side }, g);
    svgEl("rect", { x: r1(-w / 2 + 16), y: r1(mt), width: r1(w - 32), height: r1(h * 0.42), rx: 10, fill: k.grad("l", [[0, mix(c.face, c.rim, 0.2)], [1, c.face]]) }, g);
    svgEl("rect", { x: r1(-w / 2 + 24), y: r1(mt - 22), width: r1(w * 0.22), height: 30, rx: 14, fill: mix(c.face, P.light, 0.32) }, g);
    var bx = -w / 2 + 24 + w * 0.2;
    svgEl("path", { d: "M" + r1(bx) + "," + r1(mt - 6) + " Q" + r1(bx + 40) + "," + r1(mt - 26) + " " + r1(bx + 110) + "," + r1(mt - 12) + " L" + r1(w / 2 - 18) + "," + r1(mt - 8) + " L" + r1(w / 2 - 14) + "," + r1(mt + h * 0.5) + " L" + r1(bx - 6) + "," + r1(mt + h * 0.5) + " Z", fill: k.grad("l", [[0, mix(c.face, c.rim, 0.3)], [1, darken(c.face, 0.2)]]) }, g);
    svgEl("path", { d: "M" + r1(bx) + "," + r1(mt - 6) + " Q" + r1(bx + 40) + "," + r1(mt - 26) + " " + r1(bx + 110) + "," + r1(mt - 12) + " L" + r1(w / 2 - 18) + "," + r1(mt - 8), fill: "none", stroke: c.rim, "stroke-width": 2, opacity: 0.45 }, g);
    svgEl("rect", { x: r1(-w / 2 + 20), y: -h * 0.15, width: 10, height: r1(h * 0.15), fill: c.faceBot }, g);
    svgEl("rect", { x: r1(w / 2 - 30), y: -h * 0.15, width: 10, height: r1(h * 0.15), fill: c.faceBot }, g);
    return { top: mt, outline: [[-w / 2, 0], [-w / 2, -h * 1.75], [-w / 2 + 18, -h * 1.75], [-w / 2 + 18, mt - 26], [w / 2, mt - 26], [w / 2, 0]].map(function(p) {
      return [p[0] * dir, p[1]];
    }) };
  } };
  function propDefaults(type) {
    var d = {}, t = cat.props[type];
    if (t && t.fields) Object.keys(t.fields).forEach(function(k) {
      if (t.fields[k].default !== void 0) d[k] = t.fields[k].default;
    });
    return d;
  }
  function createProp(spec) {
    spec = spec || {};
    var P = cat.palettes[spec.palette || current.palette] || cat.palettes.slate;
    var type = spec.type || "block";
    var s = Object.assign(propDefaults(type), spec);
    s.w = num(spec.w, num(s.w, 140));
    if (spec.h != null) s.h = spec.h;
    var scale = num(spec.scale, 1);
    var el = svgEl("g", { "class": "p3-prop p3-prop-" + String(type).replace(/[^a-z0-9_-]/gi, "_"), "data-id": spec.id || "" });
    var defs = svgEl("defs", null, el);
    var sc = svgEl("g", { transform: scale !== 1 ? "scale(" + scale + ")" : null }, el);
    var body = svgEl("g", { "class": "p3-body" }, sc);
    var frags = svgEl("g", { "class": "p3-frags" }, sc);
    frags.style.opacity = "0";
    var kit = makeKit(s, body, defs, P);
    var res;
    if (PROPS[type]) res = PROPS[type](s, kit);
    else if (registry[type]) res = registry[type](s, kit) || {};
    else {
      if (root.console) console.warn('[P3Set] unknown prop type "' + type + '": drawing a placeholder block');
      res = PROPS.block(Object.assign({}, s, { w: s.w || 120, h: s.h || 120 }), kit);
      svgEl("rect", { x: -(s.w || 120) / 2, y: -(s.h || 120), width: s.w || 120, height: s.h || 120, fill: "none", stroke: "#ff5a5a", "stroke-dasharray": "8 6", "stroke-width": 2 }, body);
    }
    ["halo", "beam", "glow", "cone", "spill"].forEach(function(k) {
      if (res.pieces && res.pieces[k]) kit.noshard(res.pieces[k]);
    });
    var w = num(res.w, s.w), h = num(res.h, num(s.h, w));
    var top = num(res.top, -h);
    var outline = res.outline || [[-w / 2, 0], [-w / 2, top], [w / 2, top], [w / 2, 0]];
    var label = null;
    if (spec.label && !res.noLabel) {
      var minY = Math.min.apply(null, outline.map(function(p) {
        return p[1];
      }));
      label = svgEl("text", { x: 0, y: r1(minY - 22), "text-anchor": "middle", "font-family": FONT, "font-weight": 800, "font-size": 30, "letter-spacing": 2.5, fill: "#ffffff", stroke: "rgba(0,0,0,0.65)", "stroke-width": 6, "paint-order": "stroke", "stroke-linejoin": "round", "class": "p3-prop-label" }, sc);
      label.textContent = String(spec.label).toUpperCase();
    }
    var pieces = Object.assign({ body, frags, label }, res.pieces || {});
    return { el, type, id: spec.id, spec: s, w: w * scale, h: h * scale, top: top * scale, scale, outline, colors: kit.c, pieces, _kit: kit };
  }
  function registerProp(type, factory) {
    if (!type || typeof factory !== "function") throw new Error("P3Set.registerProp(type, factory)");
    registry[type] = factory;
    return type;
  }
  function doorState(tl, prop, open, t, dur) {
    var pc = prop.pieces;
    if (!pc.leaf) return;
    var cur = prop._open == null ? !!prop.spec.open : prop._open, d = Math.max(1e-3, num(dur, 0.3));
    tl.fromTo(pc.leaf, { scaleX: cur ? 0.12 : 1 }, { scaleX: open ? 0.12 : 1, svgOrigin: "0 0", duration: d, ease: "power2.inOut", immediateRender: false }, t);
    tl.fromTo(pc.glow, { opacity: cur ? 1 : 0 }, { opacity: open ? 1 : 0, duration: d, ease: "sine.inOut", immediateRender: false }, t);
    tl.fromTo(pc.spill, { opacity: cur ? 1 : 0.25 }, { opacity: open ? 1 : 0.25, duration: d, ease: "sine.inOut", immediateRender: false }, t);
    prop._open = open;
  }
  function polyCentroid(p) {
    var x = 0, y = 0;
    p.forEach(function(q) {
      x += q[0];
      y += q[1];
    });
    return [x / p.length, y / p.length];
  }
  function shatter(tl, prop, t, seed, opts) {
    opts = opts || {};
    var r = rng(seed == null ? prop.id || "shatter" : seed);
    var scale = prop.scale || 1;
    var o = prop.outline, xs = o.map(function(p) {
      return p[0];
    }), ys = o.map(function(p) {
      return p[1];
    });
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    var bw = x1 - x0, bh = y1 - y0;
    var target = clamp(num(opts.pieces, 12), 6, 18);
    var cols = clamp(Math.round(Math.sqrt(target * 0.75 * bw / Math.max(1, bh))), 1, 5);
    var rows = clamp(Math.round(target * 0.75 / cols), 1, 6);
    var grid = [];
    for (var i = 0; i <= cols; i++) {
      grid[i] = [];
      for (var j = 0; j <= rows; j++) {
        var jx = i > 0 && i < cols ? rr(r, -0.28, 0.28) * bw / cols : 0;
        var jy = j > 0 && j < rows ? rr(r, -0.28, 0.28) * bh / rows : 0;
        grid[i][j] = [x0 + bw * i / cols + jx, y0 + bh * j / rows + jy];
      }
    }
    var polys = [];
    for (var a = 0; a < cols; a++) for (var b = 0; b < rows; b++) {
      var q = [grid[a][b], grid[a + 1][b], grid[a + 1][b + 1], grid[a][b + 1]];
      if (polys.length + (cols * rows - a * rows - b) < target && r() < 0.8) {
        if (r() < 0.5) {
          polys.push([q[0], q[1], q[2]]);
          polys.push([q[0], q[2], q[3]]);
        } else {
          polys.push([q[0], q[1], q[3]]);
          polys.push([q[1], q[2], q[3]]);
        }
      } else polys.push(q);
    }
    var defs = prop.el.querySelector("defs"), frags = prop.pieces.frags, body = prop.pieces.body;
    var T = num(opts.dur, 0.72), strength = clamp(num(opts.strength, 0.7), 0.2, 1.2);
    var center = [(x0 + x1) / 2, (y0 + y1) / 2 + bh * 0.15];
    polys.forEach(function(poly) {
      var cid = nid("clip");
      var cp = svgEl("clipPath", { id: cid }, defs);
      svgEl("polygon", { points: pts(poly) }, cp);
      var c = polyCentroid(poly);
      var fo = svgEl("g", { transform: "translate(" + r1(c[0]) + "," + r1(c[1]) + ")" }, frags);
      var fi = svgEl("g", null, fo);
      var content = svgEl("g", { transform: "translate(" + r1(-c[0]) + "," + r1(-c[1]) + ")", "clip-path": "url(#" + cid + ")" }, fi);
      var bc = body.cloneNode(true);
      Array.prototype.slice.call(bc.querySelectorAll(".p3-noshard")).forEach(function(e) {
        e.parentNode.removeChild(e);
      });
      content.appendChild(bc);
      svgEl("polygon", { points: pts(poly), fill: "none", stroke: prop.colors.rim, "stroke-width": 1.5, opacity: 0.35 }, content);
      var dx = c[0] - center[0], dy = c[1] - center[1], dl = Math.max(1, Math.hypot(dx, dy));
      var vx = dx / dl * rr(r, 70, 230) * strength + rr(r, -30, 30);
      var rise = rr(r, 30, 150) * strength * (dy < 0 ? 1.2 : 0.6);
      var land = -c[1] - rr(r, 4, 16);
      var tUp = T * rr(r, 0.22, 0.32), tDown = T * 0.62 - tUp + rr(r, 0, 0.08);
      var rot = rr(r, 90, 420) * (vx < 0 ? -1 : 1);
      if (typeof gsap !== "undefined") gsap.set(fi, { svgOrigin: "0 0" });
      tl.fromTo(fi, { x: 0 }, { x: r1(vx), duration: tUp + tDown, ease: "power1.out", immediateRender: false }, t);
      tl.fromTo(fi, { y: 0 }, { y: r1(-rise), duration: tUp, ease: "power2.out", immediateRender: false }, t);
      tl.fromTo(fi, { y: r1(-rise) }, { y: r1(land), duration: tDown, ease: "power2.in", immediateRender: false }, t + tUp);
      tl.fromTo(fi, { rotation: 0 }, { rotation: r1(rot), duration: tUp + tDown, ease: "power1.out", immediateRender: false }, t);
      tl.fromTo(fi, { opacity: 1 }, { opacity: 0, duration: T - (tUp + tDown) + 0.12, ease: "power1.in", immediateRender: false }, t + tUp + tDown - 0.06);
    });
    var dg = svgEl("g", null, frags);
    for (var k = 0; k < 10; k++) {
      var s = rr(r, 3, 7), px = rr(r, x0 + bw * 0.2, x1 - bw * 0.2), py = rr(r, y0, y1 * 0.6 + y0 * 0.4);
      var deb = svgEl("polygon", { points: pts([[-s, s * 0.6], [s, s * 0.4], [0, -s]]), fill: k % 3 ? prop.colors.top : prop.colors.rim, transform: "translate(" + r1(px) + "," + r1(py) + ")" }, dg);
      var di = svgEl("g", null);
      dg.replaceChild(di, deb);
      di.appendChild(deb);
      var ang = rr(r, -Math.PI * 0.9, -Math.PI * 0.1), sp = rr(r, 120, 300) * strength;
      tl.fromTo(di, { x: 0, y: 0 }, { x: r1(Math.cos(ang) * sp), y: r1(Math.sin(ang) * sp * 0.6), duration: T * 0.35, ease: "power2.out", immediateRender: false }, t);
      tl.fromTo(di, { opacity: 1 }, { opacity: 0, duration: T * 0.3, ease: "none", immediateRender: false }, t + T * 0.25);
    }
    tl.fromTo(frags, { opacity: 0 }, { opacity: 1, duration: 1e-3, ease: "none", immediateRender: false }, t);
    tl.fromTo(body, { opacity: 1 }, { opacity: 0, duration: 1e-3, ease: "none", immediateRender: false }, t);
    if (prop.pieces.label && opts.keepLabel !== true) tl.fromTo(prop.pieces.label, { opacity: 1 }, { opacity: 0, duration: 0.1, ease: "none", immediateRender: false }, t);
    ["halo", "beam", "glow"].forEach(function(k2) {
      if (prop.pieces[k2] && prop.pieces[k2].parentNode === body) return;
      if (prop.pieces[k2]) tl.fromTo(prop.pieces[k2], { opacity: 1 }, { opacity: 0, duration: 0.1, immediateRender: false }, t);
    });
    void scale;
    return { end: t + T, pieces: polys.length };
  }
  function box(prop) {
    var xs = prop.outline.map(function(p) {
      return p[0];
    }), ys = prop.outline.map(function(p) {
      return p[1];
    });
    var o = { x0: Math.min.apply(null, xs), x1: Math.max.apply(null, xs), y0: Math.min.apply(null, ys), y1: Math.max.apply(null, ys) };
    o.w = o.x1 - o.x0;
    o.h = o.y1 - o.y0;
    return o;
  }
  function pinned(el) {
    if (typeof gsap !== "undefined") gsap.set(el, { svgOrigin: "0 0" });
    return el;
  }
  function chips(tl, prop, parent, x, y, t, r, n, dir, st) {
    for (var i = 0; i < n; i++) {
      var s = rr(r, 4, 10) * (0.7 + 0.5 * st), o = svgEl("g", { transform: "translate(" + r1(x + rr(r, -10, 10)) + "," + r1(y + rr(r, -14, 14)) + ")" }, parent), g = pinned(svgEl("g", null, o));
      g.style.opacity = "0";
      svgEl("polygon", { points: pts([[-s, s * 0.7], [s * 0.9, s * 0.4], [s * 0.2, -s], [-s * 0.6, -s * 0.5]]), fill: i % 3 ? prop.colors.top : prop.colors.rim, stroke: prop.colors.line, "stroke-width": 1.2 }, g);
      var vx = -dir * rr(r, 50, 190) * st + rr(r, -50, 50), up = rr(r, 50, 170) * st, d = rr(r, 0.42, 0.62), dn = Math.max(20, -y + rr(r, -8, 4));
      F(tl, g, { opacity: 1 }, { opacity: 0 }, 0.16, t + d * 0.85, "none");
      tl.set(g, { opacity: 1 }, t);
      F(tl, g, { x: 0, rotation: 0 }, { x: r1(vx), rotation: r1(rr(r, -400, 400)) }, d, t, "power1.out");
      F(tl, g, { y: 0 }, { y: r1(-up) }, d * 0.38, t, "power2.out");
      F(tl, g, { y: r1(-up) }, { y: r1(dn) }, d * 0.62, t + d * 0.38, "power2.in");
    }
  }
  function dent(tl, prop, t, seed, opts) {
    opts = opts || {};
    var r = rng(seed == null ? prop.id || "dent" : seed), b = box(prop), st = clamp(num(opts.strength, 0.7), 0.2, 1.2), dir = num(opts.dir, 1) < 0 ? -1 : 1;
    var R0 = clamp(Math.min(b.w, b.h) * 0.3 * (0.6 + st * 0.6), 14, 90);
    var x = opts.x != null ? b.x0 + b.w * clamp(opts.x, 0, 1) : dir > 0 ? b.x0 + R0 * 0.75 : b.x1 - R0 * 0.75, y = b.y1 - b.h * clamp(num(opts.y, 0.6), 0, 1);
    var defs = prop.el.querySelector("defs"), body = prop.pieces.body, cid = nid("dent");
    svgEl("polygon", { points: pts(prop.outline) }, svgEl("clipPath", { id: cid }, defs));
    var g = svgEl("g", { "clip-path": "url(#" + cid + ")" }, body), m = svgEl("g", { transform: "translate(" + r1(x) + "," + r1(y) + ")" }, g), k;
    g.style.opacity = "0";
    var rim = [], hole = [], n = 11;
    for (k = 0; k < n; k++) {
      var a = k / n * Math.PI * 2, q = R0 * rr(r, 0.82, 1.15);
      rim.push([Math.cos(a) * q, Math.sin(a) * q]);
      hole.push([Math.cos(a) * q * 0.72 + dir * R0 * 0.07, Math.sin(a) * q * 0.72]);
    }
    for (k = 0; k < 7; k++) {
      var an = k / 7 * Math.PI * 2 + rr(r, -0.3, 0.3), L = R0 * rr(r, 1.5, 2.6), p1 = [Math.cos(an) * R0 * 0.8, Math.sin(an) * R0 * 0.8], p2 = [Math.cos(an + rr(r, -0.25, 0.25)) * L * 0.65, Math.sin(an) * L * 0.65], p3 = [Math.cos(an) * L, Math.sin(an + rr(r, -0.15, 0.15)) * L];
      svgEl("polyline", { points: pts([p1, p2, p3]), fill: "none", stroke: "#05060a", "stroke-width": r1(rr(r, 3, 5)), "stroke-linecap": "round", opacity: 0.85 }, m);
      svgEl("polyline", { points: pts([[p1[0] + 1.5, p1[1] + 2], [p2[0] + 1.5, p2[1] + 2], p3]), fill: "none", stroke: prop.colors.rim, "stroke-width": 1.3, opacity: 0.5 }, m);
    }
    svgEl("polygon", { points: pts(rim), fill: prop.colors.side, stroke: prop.colors.rim, "stroke-width": 2.5, "stroke-linejoin": "round" }, m);
    svgEl("polygon", { points: pts(hole), fill: grad(defs, "l", [[0, "#030407"], [1, darken(prop.colors.side, 0.35)]]) }, m);
    tl.set(g, { opacity: 1 }, t);
    chips(tl, prop, svgEl("g", null, body.parentNode), x, y, t, r, Math.round(7 + st * 6), dir, st);
    var from = prop._bend || 0, to = clamp(from + dir * 3.2 * st * clamp(1.6 * b.h / Math.max(1, b.w), 0.25, 1), -14, 14);
    prop._bend = to;
    pinned(body);
    F(tl, body, { rotation: from, x: 0 }, { rotation: to + dir * 4 * st, x: dir * 9 * st }, 2 / 30, t, "power2.out");
    F(tl, body, { rotation: to + dir * 4 * st, x: dir * 9 * st }, { rotation: to, x: 0 }, 0.3, t + 2 / 30, "back.out(3)");
    return { x: x * prop.scale, y: y * prop.scale };
  }
  function snap(tl, prop, t, seed, opts) {
    opts = opts || {};
    var r = rng(seed == null ? prop.id || "snap" : seed), b = box(prop), st = clamp(num(opts.strength, 0.8), 0.2, 1.2), dir = num(opts.dir, 1) < 0 ? -1 : 1;
    var hang = opts.hang != null ? !!opts.hang : prop.type === "chain" && prop.spec.orient !== "h", wide = !hang && b.w > b.h * 1.25, cut = clamp(num(opts.at, 0.5), 0.15, 0.85);
    var defs = prop.el.querySelector("defs"), body = prop.pieces.body, frags = prop.pieces.frags, i, z = [], N = 7, P = 60;
    var amp = clamp((wide ? b.h : b.w) * 0.09, 5, 22), c0 = wide ? b.x0 + b.w * cut : b.y1 - b.h * cut;
    for (i = 0; i <= N; i++) {
      var j = (i % 2 ? 1 : -1) * amp * rr(r, 0.5, 1.1);
      z.push(wide ? [c0 + j, b.y0 - P + (b.h + 2 * P) * i / N] : [b.x0 - P + (b.w + 2 * P) * i / N, c0 + j]);
    }
    var A = wide ? z.concat([[b.x0 - P, b.y1 + P], [b.x0 - P, b.y0 - P]]) : z.concat([[b.x1 + P, b.y0 - P], [b.x0 - P, b.y0 - P]]);
    var B = wide ? z.concat([[b.x1 + P, b.y1 + P], [b.x1 + P, b.y0 - P]]) : z.concat([[b.x1 + P, b.y1 + P], [b.x0 - P, b.y1 + P]]);
    function half(poly, c) {
      var cid = nid("snap");
      svgEl("polygon", { points: pts(poly) }, svgEl("clipPath", { id: cid }, defs));
      var fi = pinned(svgEl("g", null, svgEl("g", { transform: "translate(" + r1(c[0]) + "," + r1(c[1]) + ")" }, frags)));
      var co = svgEl("g", { transform: "translate(" + r1(-c[0]) + "," + r1(-c[1]) + ")", "clip-path": "url(#" + cid + ")" }, fi), bc = body.cloneNode(true);
      Array.prototype.slice.call(bc.querySelectorAll(".p3-noshard")).forEach(function(e) {
        e.parentNode.removeChild(e);
      });
      co.appendChild(bc);
      if (!hang) svgEl("polyline", { points: pts(z), fill: "none", stroke: prop.colors.rim, "stroke-width": 4, opacity: 0.8, "clip-path": "none" }, svgEl("g", { "clip-path": "url(#" + outl() + ")" }, co));
      return fi;
    }
    var oid = null;
    function outl() {
      if (!oid) {
        oid = nid("snapo");
        svgEl("polygon", { points: pts(prop.outline) }, svgEl("clipPath", { id: oid }, defs));
      }
      return oid;
    }
    var land = null, D = 0.5, mx = (b.x0 + b.x1) / 2, a, d2;
    if (wide) {
      a = half(A, [(b.x0 + c0) / 2, b.y1]);
      d2 = half(B, [(b.x1 + c0) / 2, b.y1]);
      [[a, -1], [d2, 1]].forEach(function(q) {
        F(tl, q[0], { x: 0, rotation: 0 }, { x: r1(q[1] * (18 + 26 * st)), rotation: r1(q[1] * (4 + 5 * st)) }, 0.36, t, "power2.out");
        F(tl, q[0], { y: 0 }, { y: r1(-34 * st) }, 0.14, t, "power2.out");
        F(tl, q[0], { y: r1(-34 * st) }, { y: 0 }, 0.18, t + 0.14, "power2.in");
      });
      land = { x: 0, y: 0, t: t + 0.32 };
    } else if (hang) {
      a = half(A, [mx, b.y0]);
      d2 = half(B, [mx, (c0 + b.y1) / 2]);
      F(tl, a, { rotation: 0, scaleY: 1 }, { rotation: dir * 5 * st, scaleY: 0.95 }, 0.1, t, "power2.out");
      F(tl, a, { rotation: dir * 5 * st, scaleY: 0.95 }, { rotation: 0, scaleY: 1 }, 1, t + 0.1, "elastic.out(1,0.35)");
      F(tl, d2, { y: 0, rotation: 0 }, { y: r1(b.h * cut + 260), rotation: dir * 14 }, 0.62, t, "power2.in");
      F(tl, d2, { opacity: 1 }, { opacity: 0 }, 0.12, t + 0.5, "none");
    } else {
      var tH = c0 - b.y0, cx = mx, cy = (b.y0 + c0) / 2, gx = dir * (b.w / 2 + tH / 2 + 14), gy = b.y1 - b.w / 2;
      a = half(A, [cx, cy]);
      d2 = half(B, [mx, b.y1]);
      F(tl, a, { x: 0 }, { x: r1(gx) }, D, t, "power1.inOut");
      F(tl, a, { rotation: 0 }, { rotation: dir * 90 }, D, t, "power2.in");
      F(tl, a, { y: 0 }, { y: r1(-18 * st) }, 0.1, t, "power2.out");
      F(tl, a, { y: r1(-18 * st) }, { y: r1(gy - cy) }, D - 0.1, t + 0.1, "power2.in");
      F(tl, a, { y: r1(gy - cy) }, { y: r1(gy - cy - 9) }, 0.07, t + D, "power1.out");
      F(tl, a, { y: r1(gy - cy - 9) }, { y: r1(gy - cy) }, 0.07, t + D + 0.07, "power1.in");
      F(tl, d2, { rotation: 0 }, { rotation: dir * 3 * st }, 0.08, t, "power2.out");
      F(tl, d2, { rotation: dir * 3 * st }, { rotation: 0 }, 0.4, t + 0.08, "elastic.out(1,0.4)");
      land = { x: (mx + gx) * prop.scale, y: 0, t: t + D };
    }
    chips(tl, prop, svgEl("g", null, body.parentNode), wide ? c0 : mx, wide ? (b.y0 + b.y1) / 2 : c0, t, r, Math.round(8 + st * 7), dir, st);
    tl.fromTo(frags, { opacity: 0 }, { opacity: 1, duration: 1e-3, immediateRender: false }, t);
    tl.fromTo(body, { opacity: 1 }, { opacity: 0, duration: 1e-3, immediateRender: false }, t);
    if (prop.pieces.label) tl.fromTo(prop.pieces.label, { opacity: 1 }, { opacity: 0, duration: 0.1, immediateRender: false }, t);
    return land;
  }
  function fxRoot(layerEl, x, y) {
    var host = layerEl, screen = false;
    if (!layerEl || layerEl.namespaceURI !== NS) {
      host = svgEl("svg", { width: SW, height: SH, viewBox: "0 0 " + SW + " " + SH });
      host.style.position = "absolute";
      host.style.left = "0";
      host.style.top = "0";
      host.style.overflow = "hidden";
      if (layerEl) layerEl.appendChild(host);
      screen = true;
    } else if (layerEl.getAttribute && layerEl.getAttribute("data-p3-screen") === "1") {
      screen = true;
    }
    var defs = svgEl("defs", null, host);
    var g = svgEl("g", { transform: "translate(" + r1(x) + "," + r1(y) + ")", "class": "p3-fx" }, host);
    return { g, defs, screen };
  }
  function F(tl, el, from, to, d, t, ease) {
    to.duration = Math.max(1e-3, d);
    to.ease = ease || "none";
    to.immediateRender = false;
    return tl.fromTo(el, from, to, t);
  }
  function hid(el) {
    el.style.opacity = "0";
    return el;
  }
  function puffFill(defs, col, a) {
    return grad(defs, "r", [[0, col, a], [0.55, col, a * 0.45], [1, col, 0]]);
  }
  var FX = { burst: function(tl, R, t, dur, r, o) {
    var st = clamp(num(o.strength, 0.6), 0.1, 1.2), A = o.color || current.accent, Rr = 55 + 115 * st;
    var g = R.g, d = num(dur, 0.33);
    var ring = hid(svgEl("circle", { cx: 0, cy: 0, r: 10, fill: "none", stroke: mix(A, "#ffffff", 0.5), "stroke-width": 10 }, g));
    F(tl, ring, { opacity: 0.9 }, { opacity: 0 }, d, t, "power1.in");
    F(tl, ring, { attr: { r: 10, "stroke-width": 10 } }, { attr: { r: r1(Rr * 1.7), "stroke-width": 1 } }, d, t, "power2.out");
    var n = ri(r, 9, 12);
    for (var i = 0; i < n; i++) {
      var a = i / n * 360 + rr(r, -12, 12), L = Rr * rr(r, 0.6, 1.1);
      var lg = svgEl("g", { transform: "rotate(" + r1(a) + ")" }, g);
      var ln = hid(svgEl("line", { x1: r1(Rr * 0.3), y1: 0, x2: r1(Rr * 0.3 + L), y2: 0, stroke: i % 3 ? "#ffffff" : A, "stroke-width": r1(rr(r, 3, 6) * (0.6 + st * 0.5)), "stroke-linecap": "round" }, lg));
      F(tl, ln, { opacity: 1 }, { opacity: 0 }, d * 0.9, t, "power2.in");
      F(tl, ln, { attr: { x1: r1(Rr * 0.3), x2: r1(Rr * 0.3 + L) } }, { attr: { x1: r1(Rr * 1.5 + L * 0.6), x2: r1(Rr * 1.5 + L * 0.8) } }, d * 0.9, t, "power2.out");
    }
    var sp = [], k = ri(r, 10, 13);
    for (var j = 0; j < k * 2; j++) {
      var aa = j / (k * 2) * Math.PI * 2, rad = (j % 2 ? 0.38 : rr(r, 0.8, 1.15)) * Rr;
      sp.push([Math.cos(aa) * rad, Math.sin(aa) * rad]);
    }
    var si = svgEl("g", null, g);
    hid(si);
    svgEl("polygon", { points: pts(sp), fill: grad(R.defs, "r", [[0, "#ffffff"], [0.45, "#ffffff"], [1, mix(A, "#ffffff", 0.25)]]) }, si);
    svgEl("circle", { cx: 0, cy: 0, r: r1(Rr * 1.1), fill: grad(R.defs, "r", [[0, A, 0.5], [1, A, 0]]) }, si);
    if (typeof gsap !== "undefined") gsap.set(si, { svgOrigin: "0 0" });
    var tIn = Math.min(0.1, d * 0.3);
    F(tl, si, { scale: 0.2, rotation: 0 }, { scale: 1.15, rotation: r1(rr(r, -12, 12)) }, tIn, t, "power3.out");
    F(tl, si, { scale: 1.15 }, { scale: 0.75 }, d - tIn, t + tIn, "power1.in");
    F(tl, si, { opacity: 0 }, { opacity: 1 }, 1e-3, t);
    F(tl, si, { opacity: 1 }, { opacity: 0 }, d - tIn, t + tIn, "power2.in");
  }, dust: function(tl, R, t, dur, r, o) {
    var d = num(dur, 0.6), dir = num(o.dir, 0), col = o.color || mix(cat.palettes[current.palette].fog, "#ffffff", 0.1), n = ri(r, 7, 10), st = num(o.strength, 0.7);
    for (var i = 0; i < n; i++) {
      var side = dir ? -dir : i % 2 ? 1 : -1, size = rr(r, 18, 36) * (0.6 + st * 0.6);
      var c = hid(svgEl("circle", { cx: 0, cy: r1(-size * 0.4), r: r1(size), fill: puffFill(R.defs, col, 0.5) }, R.g));
      if (typeof gsap !== "undefined") gsap.set(c, { svgOrigin: "0 " + r1(-size * 0.4) });
      var t0 = t + rr(r, 0, 0.08);
      F(tl, c, { x: 0, y: 0, scale: 0.3 }, { x: r1(side * rr(r, 40, 150) * (0.6 + st * 0.5)), y: r1(-rr(r, 8, 60)), scale: rr(r, 1.3, 2) }, d, t0, "power2.out");
      F(tl, c, { opacity: 0 }, { opacity: r2(rr(r, 0.45, 0.8)) }, d * 0.15, t0, "power1.out");
      F(tl, c, { opacity: 0.6 }, { opacity: 0 }, d * 0.85, t0 + d * 0.15, "power1.in");
    }
  }, sparkle: function(tl, R, t, dur, r, o) {
    var d = num(dur, 1), A = o.color || current.accent, rx = num(o.rx, 110), ry = num(o.ry, 160), n = clamp(Math.round(6 + d * 5), 6, 18);
    for (var i = 0; i < n; i++) {
      var x = rr(r, -rx, rx), y = rr(r, -ry, ry), s = rr(r, 8, 20);
      var pg = svgEl("g", { transform: "translate(" + r1(x) + "," + r1(y) + ")" }, R.g);
      var st = hid(svgEl("g", null, pg));
      var col = i % 3 ? "#ffffff" : A;
      svgEl("path", { d: "M0," + -s + " Q" + s * 0.12 + "," + -s * 0.12 + " " + s + ",0 Q" + s * 0.12 + "," + s * 0.12 + " 0," + s + " Q" + -s * 0.12 + "," + s * 0.12 + " " + -s + ",0 Q" + -s * 0.12 + "," + -s * 0.12 + " 0," + -s + " Z", fill: col }, st);
      svgEl("circle", { cx: 0, cy: 0, r: r1(s * 0.9), fill: grad(R.defs, "r", [[0, A, 0.45], [1, A, 0]]) }, st);
      if (typeof gsap !== "undefined") gsap.set(st, { svgOrigin: "0 0" });
      var t0 = t + rr(r, 0, Math.max(0.05, d - 0.4)), life = Math.min(rr(r, 0.3, 0.5), t + d - t0);
      F(tl, st, { scale: 0, rotation: 0 }, { scale: 1, rotation: 45 }, life * 0.4, t0, "back.out(2)");
      F(tl, st, { scale: 1 }, { scale: 0 }, life * 0.6, t0 + life * 0.4, "power2.in");
      F(tl, st, { opacity: 0 }, { opacity: 1 }, 1e-3, t0);
      F(tl, st, { opacity: 1 }, { opacity: 0 }, 1e-3, t0 + life);
    }
  }, smoke: function(tl, R, t, dur, r, o) {
    var d = num(dur, 1.2), col = o.color || "#3a3f4f", n = clamp(Math.round(6 + d * 5), 6, 16);
    for (var i = 0; i < n; i++) {
      var s = rr(r, 30, 60), c = hid(svgEl("circle", { cx: r1(rr(r, -40, 40)), cy: r1(rr(r, -30, 10)), r: r1(s), fill: puffFill(R.defs, i % 2 ? col : lighten(col, 0.12), 0.75) }, R.g));
      var t0 = t + i / n * d * 0.6, life = Math.min(d * 0.7, t + d - t0);
      F(tl, c, { x: 0, y: 0, scale: 0.4 }, { x: r1(rr(r, -60, 60)), y: r1(-rr(r, 90, 220)), scale: rr(r, 1.6, 2.6) }, life, t0, "power1.out");
      F(tl, c, { opacity: 0 }, { opacity: r2(rr(r, 0.5, 0.85)) }, life * 0.25, t0, "none");
      F(tl, c, { opacity: 0.7 }, { opacity: 0 }, life * 0.75, t0 + life * 0.25, "power1.in");
    }
  }, materialize: function(tl, R, t, dur, r, o) {
    var d = num(dur, 0.6), col = o.color || "#4a4560", A = current.accent, H = num(o.h, 300), n = 16;
    for (var i = 0; i < n; i++) {
      var a = i / n * Math.PI * 2, cy = -H * rr(r, 0.15, 0.85), s = rr(r, 34, 70);
      var c = hid(svgEl("circle", { cx: 0, cy: 0, r: r1(s), fill: puffFill(R.defs, i % 4 ? col : mix(col, A, 0.35), 0.85) }, R.g));
      var sx = Math.cos(a) * rr(r, 80, 140), ex = Math.cos(a + 1.2) * rr(r, 30, 110);
      var t0 = t + rr(r, 0, d * 0.2);
      F(tl, c, { x: r1(sx), y: r1(cy + 30), scale: 0.3 }, { x: r1(ex), y: r1(cy - rr(r, 40, 120)), scale: rr(r, 1.5, 2.3) }, d - (t0 - t), t0, "power2.out");
      F(tl, c, { opacity: 0 }, { opacity: 0.9 }, d * 0.25, t0, "power2.out");
      F(tl, c, { opacity: 0.9 }, { opacity: 0 }, d * 0.55, t0 + d * 0.25, "power1.in");
    }
    FX.sparkle(tl, R, t + d * 0.3, d * 0.8, r, { rx: 90, ry: H * 0.4, color: A });
  }, speed_lines: function(tl, R, t, dur, r, o) {
    var d = num(dur, 0.6), dir = num(o.dir, 1), H = num(o.h, 260), cyc = 0.18, ncy = Math.max(1, Math.round(d / cyc));
    var mover = svgEl("g", null, R.g);
    if (o.to) F(tl, mover, { x: 0, y: 0 }, { x: r1(o.to[0] - R.x), y: r1(o.to[1] - R.y) }, d, t, "none");
    for (var c = 0; c < ncy; c++) for (var i = 0; i < 4; i++) {
      var y = -rr(r, 30, H), L = rr(r, 60, 160), x0 = -dir * rr(r, 30, 60);
      var ln = hid(svgEl("line", { x1: 0, y1: r1(y), x2: r1(-dir * L), y2: r1(y), stroke: "#ffffff", "stroke-width": r1(rr(r, 2, 4)), "stroke-linecap": "round" }, mover));
      var t0 = t + c * cyc + rr(r, 0, cyc * 0.6);
      if (t0 > t + d - 0.05) continue;
      F(tl, ln, { x: r1(x0) }, { x: r1(x0 - dir * rr(r, 80, 160)) }, cyc * 1.4, t0, "power1.out");
      F(tl, ln, { opacity: 0.7 }, { opacity: 0 }, cyc * 1.4, t0, "power1.in");
    }
  }, rain: function(tl, R, t, dur, r, o) {
    var d = num(dur, 2.67), wind = num(o.wind, 0.16), dens = num(o.density, 1);
    var w = R.screen ? SW + 240 : num(o.w, 2400), h = R.screen ? SH + 200 : num(o.h, 2200);
    var ox = R.screen ? -120 : -w / 2, oy = R.screen ? -100 : 0;
    var g = hid(svgEl("g", null, R.g)), col = cat.palettes[current.palette].light;
    svgEl("rect", { x: r1(ox), y: r1(oy), width: r1(w), height: r1(h), fill: col, opacity: 0.025 }, g);
    var layers = [{ n: 70, len: [40, 80], sw: 1.5, op: [0.1, 0.22], speed: 2400, tile: 600 }, { n: 40, len: [80, 140], sw: 2.2, op: [0.16, 0.32], speed: 3300, tile: 700 }, { n: 12, len: [150, 240], sw: 3, op: [0.2, 0.38], speed: 4300, tile: 900 }];
    layers.forEach(function(Ly) {
      var tid = nid("rain"), tile = svgEl("g", { id: tid }, R.defs);
      var cnt = Math.round(Ly.n * dens * w / 2400);
      for (var i = 0; i < cnt; i++) {
        var x = rr(r, ox - Ly.tile * wind, ox + w), y = rr(r, 0, Ly.tile), L = rr(r, Ly.len[0], Ly.len[1]);
        svgEl("line", { x1: r1(x), y1: r1(y), x2: r1(x - L * wind), y2: r1(y + L), stroke: col, "stroke-width": Ly.sw, opacity: r2(rr(r, Ly.op[0], Ly.op[1])), "stroke-linecap": "round" }, tile);
      }
      var mv = svgEl("g", null, g);
      for (var k = -1; k * Ly.tile < h + Ly.tile; k++) svgEl("use", { href: "#" + tid, y: r1(oy + k * Ly.tile) }, mv);
      var per = Ly.tile / Ly.speed, rep = Math.max(0, Math.ceil(d / per) - 1);
      tl.fromTo(mv, { x: 0, y: 0 }, { x: r1(-Ly.tile * wind), y: Ly.tile, duration: per, ease: "none", repeat: rep, immediateRender: false }, t);
    });
    var fin = Math.min(0.25, d * 0.2), fout = Math.min(0.4, d * 0.25);
    F(tl, g, { opacity: 0 }, { opacity: 1 }, fin, t, "power1.out");
    F(tl, g, { opacity: 1 }, { opacity: 0 }, fout, t + d - fout, "power1.in");
  } };
  function fx(tl, layerEl, kind, x, y, t, durSec, seed, opts) {
    opts = opts || {};
    var f = FX[kind];
    if (!f) {
      if (root.console) console.warn("[P3Set] unknown fx", kind);
      return null;
    }
    var R = fxRoot(layerEl, num(x, 0), num(y, 0));
    R.x = num(x, 0);
    R.y = num(y, 0);
    if (R.screen && kind === "rain") R.g.setAttribute("transform", "translate(0,0)");
    var dur = durSec == null ? cat.fx[kind].default_sec : durSec;
    f(tl, R, t, dur, rng(seed == null ? kind + ":" + Math.round(t * 30) : seed), opts);
    return R.g;
  }
  function load(catalog) {
    if (catalog) {
      cat = deepMerge(clone(CATALOG), catalog);
      if (catalog.palettes) cat.palettes = deepMerge(clone(CATALOG.palettes), catalog.palettes);
      if (catalog.presets) cat.presets = deepMerge(clone(CATALOG.presets), catalog.presets);
    }
    return cat;
  }
  root.P3Set = { version: "1.0.0", rng, load, catalog: function() {
    return cat;
  }, defaultCatalog: function() {
    return clone(CATALOG);
  }, resolveSet, buildBackground, buildParallax, parallaxPos, buildLights, setLightsCamera: setCamera, ambient, createProp, registerProp, doorState, shatter, dent, snap, fx, lightPreset, util: { mix, darken, lighten, rgba, svgEl, grad } };
})(typeof window !== "undefined" ? window : globalThis);
