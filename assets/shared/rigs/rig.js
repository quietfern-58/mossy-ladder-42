(function() {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  var NS = "http://www.w3.org/2000/svg";
  var SK = { hipY: -146, thigh: 68, shin: 68, foot: 12, torsoLen: 92, shoulderY: -84, neckY: -92, upperArm: 58, foreArm: 54, headCY: -29, headRX: 24, headRY: 26 };
  var ROT = ["lean", "torso", "head", "l_sh", "l_el", "r_sh", "r_el", "l_hip", "l_kn", "r_hip", "r_kn", "r_wr"];
  var JOINTS = ["root_x", "root_y"].concat(ROT);
  var DEFAULTS = { role: "extra", head: "round", body: "#F4F4F2", outline: "#0C0F15", accent: "#8FB8D8", line: 14, outline_w: 3.5, glow: 0, rim: 0, ring: 9, eyes: "none", eye_color: null, accessories: [], opacity: 1, smoke: false, aura: null, flicker: false, scale: 1, head_size: 1, torso_shape: "line", arms: 1, far_tint: 0.26, arm_near: 1, ring_r: 22, ring_fill: 100, ring_track: 0.3, ring_tip: "#FFF1C9", ring_glow: null, head_hi: null, head_lo: null, sh_dx: 0, sh_y: null, creature: null, icon: null, icon_color: null, fed: null, swell: 0, hip_dx: 0, head_text: null };
  var HEAD_ALIASES = { crescent: "moon", octagon: "gem", spiky: "spiked", spike: "spiked", horns: "horned", circle: "round", ellipse: "oval", triangle: "horned" };
  var EYE_ALIASES = { glow: "glowing", glowing_eyes: "glowing", dot: "dots", none: "none" };
  var ACC_ALIASES = { phone: "phone_glow", helmet: "helmet_lamp", pick: "pickaxe", jar_hours: "hours_jar", scar: "ring_scar" };
  var RING_STAGES = { broke: { pct: 0.065, glow: 0.25 }, aware: { pct: 0.08, glow: 0.35 }, saving: { pct: 0.11, glow: 0.45 }, tempted: { pct: 0.11, glow: 0.45 }, steady: { pct: 0.145, glow: 0.55 }, free: { pct: 0.2, glow: 0.7 } };
  function ringWidth(val, r) {
    var maxW = 2 * r / 3;
    if (typeof val === "string" && RING_STAGES[val.toLowerCase()]) {
      var p = RING_STAGES[val.toLowerCase()].pct;
      return Math.round(2 * r * p / (1 - p) * 100) / 100;
    }
    var n = Number(val);
    if (!(n > 0)) n = 9;
    return Math.min(n, maxW);
  }
  var BAR_Y = -400;
  var BARBELL_R = 36;
  var DIG_HIT = [171, -144];
  var HELD_TOOLS = ["pickaxe", "pencil", "card", "barbell"];
  var TOOL_REST = { pickaxe: { rot: -22.3, ox: -22, oy: -12, dist: 62 }, pencil: { rot: 0, ox: -17, oy: -9, dist: 56 }, card: { rot: -90, ox: -17, oy: -10, dist: 56 }, barbell: { rot: 0, ox: 0, oy: -(BARBELL_R + 4), dist: 48 } };
  var S = { poses: {}, gaits: {}, variants: {}, loaded: false };
  var uid = 0;
  function warn(m) {
    if (G.console && G.console.warn) G.console.warn("[P3Rig] " + m);
  }
  function strip(o) {
    var r = {};
    for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k) && k.charAt(0) !== "_") r[k] = o[k];
    return r;
  }
  function hex2rgb(h) {
    h = String(h || "#000").replace("#", "");
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h.slice(0, 6), 16);
    return [n >> 16 & 255, n >> 8 & 255, n & 255];
  }
  function mix(a, b, t) {
    var A = hex2rgb(a), B = hex2rgb(b), o = "#";
    for (var i = 0; i < 3; i++) {
      var v = Math.round(A[i] + (B[i] - A[i]) * t);
      o += (v < 16 ? "0" : "") + v.toString(16);
    }
    return o;
  }
  function mk(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    if (attrs) {
      for (var k in attrs) if (attrs[k] !== void 0 && attrs[k] !== null) e.setAttribute(k, attrs[k]);
    }
    if (parent) parent.appendChild(e);
    return e;
  }
  function hash(str) {
    var h = 2166136261;
    str = String(str);
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function mulberry(a) {
    return function() {
      a |= 0;
      a = a + 1831565813 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function clamp(v, a, b) {
    return v < a ? a : v > b ? b : v;
  }
  function load(data) {
    data = data || {};
    var p = data.poses || {};
    var gaits = data.gaits || p.gaits || {};
    if (p.poses && typeof p.poses === "object") p = p.poses;
    var vs = data.variants || {};
    if (vs.variants && typeof vs.variants === "object" && !vs.variants.head) vs = vs.variants;
    S.poses = strip(p);
    S.gaits = strip(gaits);
    S.variants = strip(vs);
    S.loaded = true;
    return P3Rig;
  }
  function normAcc(list) {
    var out = [];
    (list || []).forEach(function(a) {
      if (!a) return;
      if (typeof a === "string") {
        var p = a.split(":");
        out.push({ name: p[0], state: p[1] || null });
      } else {
        var o = {};
        for (var k in a) o[k] = a[k];
        o.state = a.state === void 0 || a.state === null ? null : a.state;
        o.color = a.color || null;
        out.push(o);
      }
    });
    out.forEach(function(o) {
      if (ACC_ALIASES[o.name]) o.name = ACC_ALIASES[o.name];
    });
    return out;
  }
  function resolveVariant(name, overrides) {
    var chain = [], cur = name, guard = 0;
    while (cur && guard++ < 10) {
      var def = S.variants[cur];
      if (!def) {
        if (cur === name) warn('unknown variant "' + name + '", using defaults');
        break;
      }
      chain.unshift(def);
      cur = def.extends;
    }
    var v = {};
    var k;
    for (k in DEFAULTS) v[k] = DEFAULTS[k];
    chain.forEach(function(d) {
      for (var kk in d) if (kk !== "extends" && kk.charAt(0) !== "_") v[kk] = d[kk];
    });
    var acc = normAcc(v.accessories);
    if (overrides) {
      for (k in overrides) {
        if (k === "accessories") acc = normAcc(overrides.accessories);
        else if (k === "accessories_add") acc = acc.concat(normAcc(overrides.accessories_add));
        else if (k === "accessories_remove") {
          var rm = overrides.accessories_remove || [];
          acc = acc.filter(function(a) {
            return rm.indexOf(a.name) < 0;
          });
        } else v[k] = overrides[k];
      }
    }
    v.accessories = acc;
    if (v.torso && !v.torso_shape) v.torso_shape = v.torso;
    if (typeof v.torso === "string") v.torso_shape = v.torso;
    if (typeof v.head === "string" && HEAD_ALIASES[v.head]) v.head = HEAD_ALIASES[v.head];
    if (typeof v.eyes === "string" && EYE_ALIASES[v.eyes]) v.eyes = EYE_ALIASES[v.eyes];
    if (v.torso_shape === "screen") v.torso_shape = "slab";
    if (v.torso_shape === "phone") {
      v.sh_dx = v.sh_dx || 50;
      v.hip_dx = v.hip_dx || 20;
      if (v.sh_y === null) v.sh_y = -98;
    }
    acc = acc.filter(function(a) {
      if (a.name === "ring_fill") {
        if (a.state !== null && a.state !== void 0) v.ring_fill = Number(a.state);
        return false;
      }
      if (a.name === "ring_stroke") {
        if (a.state) v.ring = isNaN(Number(a.state)) ? a.state : Number(a.state);
        return false;
      }
      return true;
    });
    v.accessories = acc;
    acc.forEach(function(a) {
      if (a.name === "screen_torso") {
        v.torso_shape = "slab";
        v.screen_torso = true;
      }
      if (a.name === "long_arm") v.arm_near = a.length > 0 ? a.length : v.arm_near > 1 ? v.arm_near : 1.8;
    });
    v.far = v.far || mix(v.body, v.outline, v.far_tint);
    v.aura = v.aura || v.accent;
    v.name = name;
    return v;
  }
  function fullPose(p) {
    var src = p;
    if (typeof p === "string") {
      src = S.poses[p];
      if (!src) {
        warn('unknown pose "' + p + '", using idle');
        src = S.poses.idle || {};
      }
    }
    var o = {};
    JOINTS.forEach(function(j) {
      o[j] = src && typeof src[j] === "number" ? src[j] : 0;
    });
    return o;
  }
  var fullPoseRaw = fullPose;
  var PH = { x: -48, y: -172, w: 96, h: 198, r: 17 };
  function ramp(a, a0, a1) {
    return clamp((a - a0) / (a1 - a0), 0, 1);
  }
  function shoulderX(v, joint, P) {
    return joint === "r_sh" ? -v.sh_dx + (v.sh_dx + 12) * ramp(-P.r_sh, 30, 80) : v.sh_dx + 4 - 2 * v.sh_dx * ramp(P.l_sh, 30, 80);
  }
  function M(px, py, deg) {
    var r = deg * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
    return [c, s, -s, c, px, py];
  }
  function mul(m, n) {
    return [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
  }
  function ap(m, x, y) {
    return [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
  }
  function fk(pose, opt) {
    var P = fullPose(pose), arms0 = opt && opt.arms || 1, armNear = opt && opt.arm_near || 1;
    var mL = mul(M(P.root_x, P.root_y, 0), M(0, 0, P.lean));
    var o = { hip: ap(mL, 0, SK.hipY) };
    ["l", "r"].forEach(function(s) {
      var mH = mul(mL, M(0, SK.hipY, P[s + "_hip"])), mK = mul(mH, M(0, SK.thigh, P[s + "_kn"]));
      o[s + "_knee"] = ap(mK, 0, 0);
      o[s + "_ankle"] = ap(mK, 0, SK.shin);
      o[s + "_toe"] = ap(mK, SK.foot, SK.shin);
    });
    var mT = mul(mL, M(0, SK.hipY, P.torso));
    o.neck = ap(mT, 0, SK.neckY);
    o.shoulder = ap(mT, 0, SK.shoulderY);
    ["l", "r"].forEach(function(s) {
      var arms = arms0 * (s === "r" ? armNear : 1);
      var mS = mul(mT, M(0, SK.shoulderY, P[s + "_sh"])), mE = mul(mS, M(0, SK.upperArm * arms, P[s + "_el"]));
      o[s + "_elbow"] = ap(mE, 0, 0);
      o[s + "_hand"] = ap(mE, 0, SK.foreArm * arms);
    });
    var mHd = mul(mT, M(0, SK.neckY, P.head));
    o.head = ap(mHd, 0, SK.headCY);
    o.head_pts = [];
    for (var i = 0; i < 12; i++) {
      var a = i * Math.PI / 6;
      o.head_pts.push(ap(mHd, Math.cos(a) * SK.headRX, SK.headCY + Math.sin(a) * SK.headRY));
    }
    return o;
  }
  function ik2(fx, fy, tx, ty, L1, L2, bend) {
    var dx = tx - fx, dy = ty - fy, d = clamp(Math.hypot(dx, dy), Math.abs(L1 - L2) + 6, L1 + L2 - 0.6), phi = Math.atan2(-dx, dy);
    var A = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1)), B = Math.acos(clamp((L2 * L2 + d * d - L1 * L1) / (2 * L2 * d), -1, 1));
    return [(phi + bend * A) * 180 / Math.PI, -bend * (A + B) * 180 / Math.PI];
  }
  function ropePose(up, S2, arms, armNear) {
    var ua = SK.upperArm * (arms || 1), fa = SK.foreArm * (arms || 1), near = armNear || 1, DUTY = 0.58;
    var c = up / (2 * S2), sw = Math.sin(2 * Math.PI * c), P = {};
    P.lean = -5 + 4 * sw;
    P.torso = 10 - 5 * sw;
    P.head = -30 + 4 * sw;
    P.root_x = -34 - 5 * sw;
    P.root_y = -6 - Math.min(9, S2 * 0.1) * Math.sin(4 * Math.PI * c);
    var o = fk(P), sx = o.shoulder[0], sy = o.shoulder[1], hx = o.hip[0], hy = o.hip[1], S0 = -232, H0 = -152;
    function limb(phase, y0, travel, out) {
      var f = phase - Math.floor(phase);
      if (f < DUTY) return [0, y0 + travel * f / DUTY];
      var q = (f - DUTY) / (1 - DUTY), e = q * q * (3 - 2 * q);
      return [out * Math.sin(Math.PI * q), y0 + travel * (1 - e)];
    }
    var tv = 2 * S2 * DUTY, top = Math.max(-103, -50 - tv / 2), ft = Math.min(tv, 72);
    var hr = limb(c, S0 + top, tv, 20), hl = limb(c + 0.5, S0 + top, tv, 26);
    var fr = limb(c + 0.5, H0 + 92 - ft / 2, ft, 24), fl = limb(c, H0 + 92 - ft / 2, ft, 16);
    var a = ik2(sx, sy, hr[0], hr[1], ua * near, fa * near, 1), b = ik2(sx, sy, hl[0], hl[1], ua, fa, 1), T = P.lean + P.torso;
    P.r_sh = a[0] - T;
    P.r_el = a[1];
    P.l_sh = b[0] - T;
    P.l_el = b[1];
    a = ik2(hx, hy, fr[0] - 5, fr[1], SK.thigh, SK.shin, -1);
    b = ik2(hx, hy, fl[0] - 5, fl[1], SK.thigh, SK.shin, -1);
    P.r_hip = a[0] - P.lean;
    P.r_kn = a[1];
    P.l_hip = b[0] - P.lean;
    P.l_kn = b[1];
    return P;
  }
  function stroke(parent, d, color, w, extra) {
    var a = { d, fill: "none", stroke: color, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round" };
    if (extra) for (var k in extra) a[k] = extra[k];
    return mk("path", a, parent);
  }
  function shape(parent, d, fill, strokeC, w, extra) {
    var a = { d, fill: fill || "none", stroke: strokeC || "none", "stroke-width": w || 0, "stroke-linejoin": "round", "stroke-linecap": "round" };
    if (extra) for (var k in extra) a[k] = extra[k];
    return mk("path", a, parent);
  }
  function ellipseD(cx, cy, rx, ry) {
    return "M" + (cx - rx) + " " + cy + "A" + rx + " " + ry + " 0 1 0 " + (cx + rx) + " " + cy + "A" + rx + " " + ry + " 0 1 0 " + (cx - rx) + " " + cy + "Z";
  }
  function circleD(cx, cy, r) {
    return ellipseD(cx, cy, r, r);
  }
  function rrectD(x, y, w, h, r) {
    return "M" + (x + r) + " " + y + "H" + (x + w - r) + "A" + r + " " + r + " 0 0 1 " + (x + w) + " " + (y + r) + "V" + (y + h - r) + "A" + r + " " + r + " 0 0 1 " + (x + w - r) + " " + (y + h) + "H" + (x + r) + "A" + r + " " + r + " 0 0 1 " + x + " " + (y + h - r) + "V" + (y + r) + "A" + r + " " + r + " 0 0 1 " + (x + r) + " " + y + "Z";
  }
  function polyD(pts) {
    return "M" + pts.map(function(p) {
      return p[0].toFixed(2) + " " + p[1].toFixed(2);
    }).join("L") + "Z";
  }
  var CY = SK.headCY;
  var HEADS = { round: { d: function() {
    return ellipseD(0, CY, SK.headRX, SK.headRY);
  }, top: CY - SK.headRY, eyes: [[5, CY - 2], [14, CY - 2]] }, square: { d: function() {
    return rrectD(-23, CY - 23, 46, 46, 9);
  }, top: CY - 23, eyes: [[8, CY - 3], [17, CY - 3]] }, hex: { d: function() {
    var p = [];
    for (var i = 0; i < 6; i++) {
      var a = i * Math.PI / 3;
      p.push([Math.cos(a) * 27, CY + Math.sin(a) * 27]);
    }
    return polyD(p);
  }, top: CY - 23.4, eyes: [[9, CY - 2], [18, CY - 2]] }, drop: { d: function() {
    var R = 24, c = CY + 2;
    return "M-6 " + (c - 46) + "C" + R * 0.55 + " " + (c - R * 1.15) + " " + R + " " + (c - R * 0.55) + " " + R + " " + c + "A" + R + " " + R + " 0 0 1 " + -R + " " + c + "C" + -R + " " + (c - R * 0.6) + " " + -R * 0.6 + " " + (c - R * 1.1) + " -6 " + (c - 46) + "Z";
  }, top: CY + 2 - 46, eyes: [[8, CY + 2], [17, CY + 2]] }, ring: { d: function() {
    return circleD(0, CY + 1, 22);
  }, top: CY + 1 - 22, eyes: [] }, moon: { d: function() {
    return "M0 " + (CY - 26) + "A26 26 0 0 1 0 " + (CY + 26) + "A13 26 0 0 0 0 " + (CY - 26) + "Z";
  }, top: CY - 26, eyes: [[17, CY - 3]] }, antenna: { d: function() {
    return circleD(0, -20, 16);
  }, top: -62, eyes: [[6, -22], [12, -22]] }, hourglass: { d: null, top: -63, eyes: [] }, gem: { d: function() {
    return polyD(octPts(26.5));
  }, top: CY - 26.5 * Math.cos(Math.PI / 8), eyes: [[9, CY - 4], [18, CY - 4]], deco: function(g, v) {
    var O = octPts(26.5), T = octPts(14), hi = v.head_hi || mix(v.body, "#FFFFFF", 0.3), lo = v.head_lo || mix(v.body, "#000000", 0.3);
    var fc = { 4: hi, 5: hi, 3: mix(v.body, "#FFFFFF", 0.12), 6: mix(v.body, "#FFFFFF", 0.12), 0: lo, 1: lo, 7: mix(v.body, "#000000", 0.12), 2: mix(v.body, "#000000", 0.12) };
    for (var k = 0; k < 8; k++) {
      var k2 = (k + 1) % 8;
      shape(g, polyD([O[k], O[k2], T[k2], T[k]]), fc[k], null, 0);
    }
    shape(g, polyD(T), mix(v.body, "#FFFFFF", 0.08), mix(v.body, "#FFFFFF", 0.35), 1.2);
  } }, spiked: { d: function() {
    var p = [];
    for (var i = 0; i < 20; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 10, r = i % 2 ? 18 : 30;
      p.push([Math.cos(a) * r, CY + Math.sin(a) * r]);
    }
    return polyD(p);
  }, top: CY - 30, eyes: [[5, CY - 1], [13, CY - 1]], deco: function(g, v) {
    var tipC = mix(v.body, "#FFFFFF", 0.3);
    for (var i = 0; i < 20; i += 2) {
      var a = -Math.PI / 2 + i * Math.PI / 10, b1 = a - 0.07, b2 = a + 0.07;
      shape(g, polyD([[Math.cos(a) * 30, CY + Math.sin(a) * 30], [Math.cos(b1) * 23, CY + Math.sin(b1) * 23], [Math.cos(b2) * 23, CY + Math.sin(b2) * 23]]), tipC);
    }
    stroke(g, "M-9 " + (CY + 6) + "L-3 " + (CY + 2) + "L-5 " + (CY - 4), v.accent, 1.8, { opacity: 0.85 });
    stroke(g, "M3 " + (CY + 11) + "L8 " + (CY + 7), v.accent, 1.6, { opacity: 0.75 });
  } }, horned: { d: function() {
    return polyD([[3, CY + 23], [-18, CY + 5], [-23, CY - 41], [-8, CY - 18], [9, CY - 19], [25, CY - 41], [21, CY + 4]]);
  }, top: CY - 41, eyes: [[5, CY - 3], [14, CY - 3]] }, leaf: { d: function() {
    return "M-2 " + (CY + 25) + "C-32 " + (CY + 10) + " -24 " + (CY - 28) + " 17 " + (CY - 35) + "C26 " + (CY - 13) + " 24 " + (CY + 15) + " -2 " + (CY + 25) + "Z";
  }, top: CY - 35, eyes: [[5, CY - 2], [13, CY - 2]], deco: function(g, v) {
    var vc = mix(v.body, v.outline, 0.38);
    stroke(g, "M-3 " + (CY + 22) + "C-4 " + (CY + 2) + " 4 " + (CY - 20) + " 15 " + (CY - 31), vc, 2.2);
    [[-1, 8, -14, -2], [1, -4, -14, -16], [-1, 10, 13, 2], [3, -6, 14, -12]].forEach(function(q) {
      stroke(g, "M" + q[0] + " " + (CY + q[1]) + "L" + q[2] + " " + (CY + q[3]), vc, 1.5, { opacity: 0.8 });
    });
  } }, badge: { d: function() {
    return circleD(0, CY, 23);
  }, top: CY - 23, eyes: [[5, CY + 2], [14, CY + 2]], deco: function(g, v) {
    shape(g, circleD(0, CY, 19.5), "none", mix(v.body, "#FFFFFF", 0.75), 2.2, { opacity: 0.85 });
    shape(g, ellipseD(-8, CY - 10, 5, 3), mix(v.body, "#FFFFFF", 0.7), null, 0, { opacity: 0.8, transform: "rotate(-35 -8 " + (CY - 10) + ")" });
  } }, oval: { d: function() {
    return ellipseD(0, CY - 4, 19, 31);
  }, top: CY - 35, eyes: [[6, CY - 9], [14, CY - 9]] }, mask: { d: function() {
    return ellipseD(0, CY, SK.headRX, SK.headRY);
  }, top: CY - SK.headRY, eyes: [[9, CY - 4], [19, CY - 4]], deco: function(g, v) {
    var md = "M-3 " + (CY - 25) + "C13 " + (CY - 29) + " 27 " + (CY - 15) + " 26 " + (CY + 1) + "C25 " + (CY + 15) + " 15 " + (CY + 25) + " 0 " + (CY + 24) + "C8 " + (CY + 10) + " 7 " + (CY - 10) + " -3 " + (CY - 25) + "Z";
    shape(g, md, v.accent, v.outline, 2.4);
    [[9, CY - 4], [19, CY - 4]].forEach(function(p) {
      shape(g, "M" + (p[0] - 4.5) + " " + (p[1] - 1) + "A4.5 4.5 0 0 0 " + (p[0] + 4.5) + " " + (p[1] - 1) + "A4.5 2.2 0 0 1 " + (p[0] - 4.5) + " " + (p[1] - 1) + "Z", v.outline);
    });
    stroke(g, "M6 " + (CY + 12) + "Q12 " + (CY + 15) + " 18 " + (CY + 11), mix(v.accent, v.outline, 0.5), 1.6);
  } } };
  function octPts(R) {
    var p = [];
    for (var i = 0; i < 8; i++) {
      var a = (22.5 + 45 * i) * Math.PI / 180;
      p.push([Math.cos(a) * R, CY + Math.sin(a) * R]);
    }
    return p;
  }
  var HG = { glass: "M-16 -56C-16 -41 -4 -37 -3 -33C-4 -29 -16 -25 -16 -10L16 -10C16 -25 4 -29 3 -33C4 -37 16 -41 16 -56Z", top: rrectD(-22, -63, 44, 8, 3), bot: rrectD(-22, -11, 44, 8, 3), sandTop: "M-11 -50L11 -50L1 -37L-1 -37Z", sandBot: "M-12 -11Q0 -25 12 -11Z" };
  var LN = 11, LR = [12, 15, 19, 23, 26, 28, 28, 26, 23, 20, 18];
  function leechGrow(i, k) {
    return k * 46 * Math.pow(Math.sin(Math.PI * (i + 0.7) / (LN + 0.2)), 1.5);
  }
  var LPOSES = (function() {
    function ground(x0, x1, arch, lift) {
      var o = [];
      for (var i = 0; i < LN; i++) {
        var q = i / (LN - 1);
        o.push([x0 + (x1 - x0) * q, -LR[i] - arch * Math.sin(Math.PI * q) - (lift && i > 7 ? lift * (i - 7) / 3 : 0)]);
      }
      return o;
    }
    function arc(pts) {
      return pts;
    }
    var L = {};
    L.idle = { p: ground(-74, 74, 5, 26), m: -12, open: 1 };
    L.low = { p: ground(-82, 82, 0, 0), m: 6, open: 1 };
    L.stretch = { p: ground(-96, 98, 0, 6), m: 4, open: 1 };
    L.bunch = { p: ground(-46, 46, 62, 0), m: 40, open: 1 };
    L.rear = { p: arc([[-62, -12], [-50, -15], [-36, -19], [-21, -24], [-8, -32], [2, -46], [8, -63], [10, -81], [12, -98], [18, -113], [30, -124]]), m: -28, open: 1 };
    L.leap = { p: arc([[-88, -34], [-72, -42], [-55, -51], [-37, -60], [-19, -69], [0, -77], [19, -84], [37, -90], [54, -95], [70, -99], [85, -102]]), m: -10, open: 1 };
    L.latch = { p: arc([[-9, 104], [-23, 104], [-37, 100], [-49, 91], [-57, 79], [-60, 64], [-59, 48], [-53, 33], [-43, 20], [-30, 10], [-15, 4]]), m: 0, open: 0, hold: 1 };
    L.feed_in = { p: arc([[-9, 98], [-25, 99], [-41, 96], [-54, 88], [-63, 76], [-66, 61], [-64, 45], [-57, 30], [-45, 17], [-30, 8], [-14, 3]]), m: 0, open: 0, hold: 1 };
    L.dangle = { p: arc([[-44, 150], [-46, 136], [-49, 121], [-52, 105], [-53, 89], [-52, 73], [-48, 57], [-42, 42], [-34, 28], [-24, 15], [-13, 5]]), m: 8, open: 0, hold: 1 };
    L.limp = { p: arc([[-84, -9], [-68, -11], [-51, -14], [-34, -17], [-17, -20], [0, -22], [17, -22], [34, -20], [51, -17], [67, -14], [81, -13]]), m: 30, open: 1 };
    return L;
  })();
  var LALIAS = { crouch: "low", slump: "low", kneel: "low", sit: "low", jump: "leap", reach: "rear", celebrate: "rear", hold_up: "rear", look_up: "rear", carry: "rear", point: "rear", fall: "limp", lie: "limp", shoved: "limp", hang: "dangle", feed: "latch", crawl: "idle", bunched: "bunch" };
  var LICONS = { play: function(g, c) {
    shape(g, "M-6.5 -9.5L10.5 0L-6.5 9.5Z", c, c, 3);
  }, calendar: function(g, c) {
    shape(g, rrectD(-11, -9.5, 22, 20, 3.5), "#FFFFFF", c, 2.6);
    shape(g, "M-11 -3.5V-6A3.5 3.5 0 0 1 -7.5 -9.5H7.5A3.5 3.5 0 0 1 11 -6V-3.5Z", c);
    stroke(g, "M-5.5 -12.5V-7.5M5.5 -12.5V-7.5", c, 3);
    [[-5.5, 1], [0, 1], [5.5, 1], [-5.5, 6], [0, 6]].forEach(function(p) {
      shape(g, circleD(p[0], p[1], 1.7), c);
    });
  }, coin: function(g, c) {
    shape(g, circleD(0, 0, 10), "none", c, 3);
    stroke(g, "M0 -5V5", c, 3.6);
  }, bell: function(g, c) {
    shape(g, "M-9 6C-6 3 -7 -9 0 -9C7 -9 6 3 9 6Z", c, c, 2);
    shape(g, circleD(0, 9.5, 2.6), c);
  }, cart: function(g, c) {
    stroke(g, "M-11 -8H-7L-4 4H7L10 -4H-6", c, 3);
    shape(g, circleD(-2, 9, 2.3), c);
    shape(g, circleD(6, 9, 2.3), c);
  }, heart: function(g, c) {
    shape(g, "M0 9C-15 -1 -9 -11 -3.5 -9C-1.5 -8.3 0 -6 0 -6C0 -6 1.5 -8.3 3.5 -9C9 -11 15 -1 0 9Z", c);
  } };
  function createLeech(name, v) {
    var gsap = G.gsap, id = "p3r" + ++uid, OW = v.outline_w, INK = v.outline, i;
    var el = mk("g", { "class": "p3rig p3rig-leech p3rig-" + name, "data-variant": name }), defs = mk("defs", null, el);
    var f = mk("filter", { id: id + "-halo", filterUnits: "userSpaceOnUse", x: -320, y: -320, width: 640, height: 640 }, defs);
    mk("feGaussianBlur", { stdDeviation: 7 }, f);
    var flip = mk("g", { "class": "p3-flip" }, el), vs = mk("g", { transform: v.scale !== 1 ? "scale(" + v.scale + ")" : null }, flip);
    var breath = mk("g", { "class": "p3-leech-breath", opacity: v.opacity }, vs);
    var layers = ["halo", "out", "body", "top"].map(function(n) {
      return mk("g", { "class": "p3-leech-" + n }, breath);
    });
    layers[0].setAttribute("filter", "url(#" + id + "-halo)");
    var fed = v.fed || "#F2B33D", lite = mix(v.body, "#FFFFFF", 0.3), dark = mix(v.body, INK, 0.45), POSE = [], PULSE = [], OFF = [], circ = [];
    var bg = mk("radialGradient", { id: id + "-skin", cx: 0.45, cy: 0.25, r: 0.8 }, defs);
    mk("stop", { offset: 0, "stop-color": lite }, bg);
    mk("stop", { offset: 0.55, "stop-color": v.body }, bg);
    mk("stop", { offset: 1, "stop-color": dark }, bg);
    var fg = mk("radialGradient", { id: id + "-fed" }, defs);
    mk("stop", { offset: 0, "stop-color": mix(fed, "#FFFFFF", 0.4), "stop-opacity": 0.95 }, fg);
    mk("stop", { offset: 0.55, "stop-color": fed, "stop-opacity": 0.6 }, fg);
    mk("stop", { offset: 1, "stop-color": fed, "stop-opacity": 0 }, fg);
    function chain(parent, k) {
      var a2 = mk("g", null, parent), b = mk("g", null, a2), c = mk("g", null, b);
      a2._i = b._i = c._i = k;
      POSE.push(a2);
      PULSE.push(b);
      OFF.push(c);
      return c;
    }
    function ball(parent, k, extra, attrs) {
      attrs.r = LR[k] + extra;
      var c = mk("circle", attrs, parent);
      c._i = k;
      c._x = extra;
      circ.push(c);
      return c;
    }
    for (i = 0; i < LN; i++) ball(chain(layers[0], i), i, 3, { fill: v.accent });
    for (i = 0; i < LN; i++) ball(chain(layers[1], i), i, OW, { fill: INK });
    var seg = [];
    for (i = 0; i < LN; i++) {
      seg[i] = chain(layers[2], i);
      ball(seg[i], i, -0.8, { fill: "url(#" + id + "-skin)", stroke: dark, "stroke-width": 2.4 });
    }
    shape(seg[0], ellipseD(-5, 4, 8, 11), mix(v.body, "#FFFFFF", 0.16), INK, 2.5);
    var belly = [];
    [3, 4, 5, 6, 7].forEach(function(k) {
      var c = ball(chain(layers[3], k), k, 4, { fill: "url(#" + id + "-fed)" });
      belly.push(c.parentNode);
    });
    belly = belly.map(function(g) {
      return g.firstChild;
    });
    for (i = 2; i < 9; i++) {
      var sh = mk("g", null, chain(layers[3], i));
      sh._i = i;
      sh._hl = 1;
      stroke(sh, "M-5 -" + (LR[i] - 7) + "q5 -3 10 0", "#FFFFFF", 3.4, { opacity: 0.45 });
      seg["h" + i] = sh;
    }
    var badge = null, cf = [];
    if (v.icon && v.icon !== "none") {
      var bh = chain(layers[3], 5);
      badge = mk("g", null, bh);
      shape(badge, circleD(0, 0, 19), "#FFFFFF", INK, 3.5);
      var ig = mk("g", null, badge);
      cf.push(ig);
      if (LICONS[v.icon]) LICONS[v.icon](ig, v.icon_color || v.accent);
      else warn('leech: unknown icon "' + v.icon + '"');
    }
    var head = mk("g", null, chain(layers[3], LN - 1)), open = mk("g", null, head), shut = mk("g", null, head);
    shape(open, ellipseD(11, 2, 11.5, 17), mix(v.body, "#FFFFFF", 0.34), INK, 3.2);
    shape(open, ellipseD(13, 2, 7.8, 12.5), "#1A0710", null, 0);
    for (i = 0; i < 9; i++) {
      var a = i / 9 * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
      shape(open, polyD([[13 + ca * 7.8 - sa * 2.2, 2 + sa * 12.5 + ca * 2.8], [13 + ca * 7.8 + sa * 2.2, 2 + sa * 12.5 - ca * 2.8], [13 + ca * 3, 2 + sa * 5.6]]), "#FFF6E8");
    }
    shape(shut, ellipseD(12, -4, 6, 19), mix(v.body, "#FFFFFF", 0.34), INK, 3.2);
    [[-7, -9], [4, -13]].forEach(function(p) {
      shape(head, circleD(p[0], p[1], 5.2), v.eye_color || "#FFF2B0", INK, 2.4);
      shape(head, circleD(p[0] + 1.8, p[1] + 0.4, 2.1), "#1A0710");
    });
    gsap.set(POSE.concat(PULSE, OFF), { svgOrigin: "0 0", x: 0, y: 0, scale: 1 });
    gsap.set([head, breath].concat(cf, badge ? [badge] : []), { svgOrigin: "0 0", scale: 1 });
    gsap.set(layers[0], { opacity: clamp(v.glow, 0, 1) });
    gsap.set(belly, { opacity: 0 });
    var PLAN = [{ t: -1, k: clamp(Number(v.swell) || 0, 0, 100) / 100 }], KIND = [];
    function level(t) {
      var k = 0;
      PLAN.forEach(function(p) {
        if (p.t <= t + 1e-6) k = p.k;
      });
      return k;
    }
    function kindAt(t) {
      var h = 0;
      KIND.forEach(function(q) {
        if (q.t <= t + 1e-6) h = q.h;
      });
      return h;
    }
    function P(n) {
      if (LPOSES[n]) return LPOSES[n];
      return LPOSES[LALIAS[n]] || LPOSES.idle;
    }
    function go(tl, targets, vars, t, d, ease) {
      if (d > 0) {
        vars.duration = d;
        vars.ease = ease || "power2.inOut";
        tl.to(targets, vars, t);
      } else tl.set(targets, vars, t);
    }
    function offs(tl, k, h, t, d, ease) {
      go(tl, OFF, { x: function(j, e) {
        return h ? -leechGrow(e._i, k) * 0.9 : 0;
      }, y: function(j, e) {
        return h ? leechGrow(e._i, k) * 0.35 : -leechGrow(e._i, k);
      } }, t, d, ease);
    }
    function swell(tl, k, t, d) {
      offs(tl, k, kindAt(t), t, d, "sine.inOut");
      go(tl, circ, { attr: { r: function(j, e) {
        return LR[e._i] + e._x + leechGrow(e._i, k);
      } } }, t, d, "sine.inOut");
      go(tl, belly, { opacity: Math.min(1, k * 1.25) }, t, d, "none");
      for (var q = 2; q < 9; q++) go(tl, seg["h" + q], { y: -leechGrow(q, k) * 0.86 }, t, d, "sine.inOut");
      if (badge) go(tl, badge, { scale: 1 + 0.75 * k }, t, d, "sine.inOut");
    }
    var rig = { el, name, variant: v, id, headTop: Math.round(-84 * v.scale), bar: { x: 0, y: -84 }, digHit: { x: 0, y: 0 }, dropEl: null, joints: {}, layers: {}, creature: "leech", noMirror: cf, plan: function(list) {
      PLAN = PLAN.concat(list).sort(function(a2, b) {
        return a2.t - b.t;
      });
    }, setPose: function(tl, n, t) {
      return rig.poseTo(tl, n, t || 0, 0);
    }, poseTo: function(tl, n, t, d, ease) {
      var L = P(n), h = L.hold || 0, was = KIND.length ? KIND[KIND.length - 1].h : -1;
      go(tl, POSE, { x: function(j, e) {
        return L.p[e._i][0];
      }, y: function(j, e) {
        return L.p[e._i][1];
      } }, t, d, ease);
      go(tl, head, { rotation: L.m }, t, d, ease);
      if (h !== was) {
        tl.set(open, { opacity: L.open }, t + (d || 0));
        tl.set(shut, { opacity: 1 - L.open }, t + (d || 0));
        offs(tl, level(t), h, t, d, ease);
      }
      KIND.push({ t, h });
      if (was < 0) swell0(tl, t);
      return rig;
    }, gait: function(tl, n, t0, t1, beatSec) {
      if (!n || n === "none" || !(t1 > t0)) return rig;
      var T = t1 - t0, bs = beatSec || 0.6667, j, m, s;
      if (n === "feed") {
        if (!kindAt(t0)) rig.poseTo(tl, "latch", t0, Math.min(0.1, T));
        m = Math.max(1, Math.round(T / bs));
        s = T / m;
        for (j = 0; j < m; j++) for (var q = LN - 1; q >= 0; q--) {
          var seq = PULSE.filter(function(e) {
            return e._i === q;
          }), at = t0 + j * s + (LN - 1 - q) * s * 0.055;
          tl.to(seq, { scale: 1.26, duration: s * 0.17, ease: "sine.out" }, at);
          tl.to(seq, { scale: 1, duration: s * 0.22, ease: "sine.in" }, at + s * 0.17);
        }
        return rig;
      }
      m = Math.max(1, Math.round(T / (bs * (n === "run" ? 0.5 : 0.75))));
      s = T / m;
      for (j = 0; j < m; j++) {
        rig.poseTo(tl, "bunch", t0 + j * s, s * 0.5, "sine.inOut");
        rig.poseTo(tl, "stretch", t0 + (j + 0.5) * s, s * 0.5, "sine.inOut");
      }
      return rig;
    }, reps: function() {
      return [];
    }, letGo: function(tl, t) {
      return rig.poseTo(tl, "limp", t, 0.2);
    }, dropTool: function() {
    }, detachDrop: function() {
      return rig;
    }, poseAt: function() {
      return {};
    }, breathe: function(tl, t0, t1, beatSec) {
      var per = 2 * (beatSec || 0.6667), n = Math.max(1, Math.round((t1 - t0) / per)), c = (t1 - t0) / n;
      for (var j = 0; j < n; j++) {
        tl.to(breath, { scaleY: 1.045, scaleX: 0.985, duration: c / 2, ease: "sine.inOut" }, t0 + j * c);
        tl.to(breath, { scaleY: 1, scaleX: 1, duration: c / 2, ease: "sine.inOut" }, t0 + (j + 0.5) * c);
      }
      return rig;
    }, flicker: function() {
      return rig;
    }, ring: function() {
      return rig;
    }, ringState: function() {
      return null;
    }, face: function(tl, dir, t, d) {
      go(tl, [flip].concat(cf), { scaleX: dir < 0 ? -1 : 1 }, t, d === void 0 ? 0.1 : d);
      return rig;
    }, glow: function(tl, t, d, lv) {
      go(tl, layers[0], { opacity: clamp(lv, 0, 1) }, t, d, "sine.inOut");
      return rig;
    }, accessory: function(tl, n, st, t, d) {
      if (n === "swell") swell(tl, clamp(Number(st) || 0, 0, 100) / 100, t, d === void 0 ? 0.4 : d);
      else warn('leech has no accessory "' + n + '" (only swell 0..100)');
      return rig;
    }, accessories: function() {
      return { swell: ["0..100"] };
    } };
    function swell0(tl, t) {
      if (PLAN[0].k > 0) swell(tl, PLAN[0].k, t, 0);
    }
    return rig;
  }
  var LAYERS = ["back", "a_out", "a_body", "b_out", "b_body", "c_out", "c_body", "front"];
  function buildTree(parent, v) {
    var T = {};
    var ua = SK.upperArm * v.arms, uaN = ua * (v.arm_near || 1);
    function node(p, joint, px, py, cls) {
      var g = mk("g", cls ? { "class": cls } : null, p);
      g._p3j = joint;
      g._px = px;
      g._py = py;
      return g;
    }
    T.root = node(parent, "root", 0, 0, "j-root");
    T.lean = node(T.root, "lean", 0, 0);
    var hx = v.hip_dx || 0, sx = v.sh_dx || 0, sy = v.sh_y === null || v.sh_y === void 0 ? SK.shoulderY : v.sh_y;
    T.l_hip = node(T.lean, "l_hip", hx, SK.hipY);
    T.l_kn = node(T.l_hip, "l_kn", 0, SK.thigh);
    T.torso = node(T.lean, "torso", 0, SK.hipY);
    T.breath = node(T.torso, null, 0, 0, "j-breath");
    T.l_sh = node(T.breath, "l_sh", sx ? sx + 4 : 0, sy);
    T.l_el = node(T.l_sh, "l_el", 0, ua);
    T.nod = node(T.breath, null, 0, SK.neckY, "j-nod");
    T.head = node(T.nod, "head", 0, 0);
    T.hs = mk("g", { transform: v.head_size !== 1 ? "scale(" + v.head_size + ")" : null }, T.head);
    T.r_sh = node(T.breath, "r_sh", -sx, sy);
    T.r_el = node(T.r_sh, "r_el", 0, uaN);
    T.r_hip = node(T.lean, "r_hip", -hx, SK.hipY);
    T.r_kn = node(T.r_hip, "r_kn", 0, SK.thigh);
    return T;
  }
  function create(name, overrides) {
    if (!G.gsap) throw new Error("[P3Rig] gsap must be loaded before create()");
    if (!S.loaded) warn("create() before load(): poses/variants empty");
    var gsap = G.gsap;
    var v = resolveVariant(name, overrides);
    if (v.creature === "leech") return createLeech(name, v);
    if (v.creature) warn('unknown creature "' + v.creature + '", using a stickman');
    var id = "p3r" + ++uid;
    var OW = v.outline_w, LW = v.line, PHONE = v.torso_shape === "phone";
    function fullPose2(p) {
      var P = fullPoseRaw(p);
      if (!PHONE) return P;
      var m = mul(mul(M(P.root_x, P.root_y, 0), M(0, 0, P.lean)), M(0, SK.hipY, P.torso)), low = 0;
      [[PH.x, PH.y], [PH.x + PH.w, PH.y], [PH.x, PH.y + PH.h], [PH.x + PH.w, PH.y + PH.h]].forEach(function(q) {
        low = Math.max(low, ap(m, q[0], q[1])[1] + OW);
      });
      if (low > 0) P.root_y -= low;
      return P;
    }
    var el = mk("g", { "class": "p3rig p3rig-" + name, "data-variant": name });
    var defs = mk("defs", null, el);
    function blurFilter(fid, sd2) {
      var f = mk("filter", { id: fid, filterUnits: "userSpaceOnUse", x: -260, y: -260, width: 520, height: 520, "color-interpolation-filters": "sRGB" }, defs);
      mk("feGaussianBlur", { stdDeviation: sd2 }, f);
      return "url(#" + fid + ")";
    }
    var HALO = blurFilter(id + "-halo", 5);
    var SOFT = blurFilter(id + "-soft", 2.6);
    var flip = mk("g", { "class": "p3-flip" }, el);
    var vscale = mk("g", { "class": "p3-scale", transform: v.scale !== 1 ? "scale(" + v.scale + ")" : null }, flip);
    var fxg = mk("g", { "class": "p3-fx", opacity: v.opacity }, vscale);
    if (v.smoke) {
      var sf = mk("filter", { id: id + "-smoke", filterUnits: "userSpaceOnUse", x: -440, y: -560, width: 880, height: 700, "color-interpolation-filters": "sRGB" }, defs);
      mk("feTurbulence", { type: "fractalNoise", baseFrequency: "0.028", numOctaves: 2, seed: hash(name) % 97 + 1, result: "n" }, sf);
      mk("feDisplacementMap", { "in": "SourceGraphic", in2: "n", scale: 8, xChannelSelector: "R", yChannelSelector: "G", result: "d" }, sf);
      mk("feGaussianBlur", { "in": "d", stdDeviation: 1.1, result: "soft" }, sf);
      mk("feGaussianBlur", { "in": "SourceAlpha", stdDeviation: 11, result: "ab" }, sf);
      mk("feFlood", { "flood-color": v.aura, "flood-opacity": 0.6 }, sf);
      mk("feComposite", { in2: "ab", operator: "in", result: "aura" }, sf);
      var mg = mk("feMerge", null, sf);
      mk("feMergeNode", { "in": "aura" }, mg);
      mk("feMergeNode", { "in": "soft" }, mg);
      fxg.setAttribute("filter", "url(#" + id + "-smoke)");
    }
    var flick = mk("g", { "class": "p3-flicker" }, fxg);
    if (v.smoke) mk("ellipse", { cx: 0, cy: -3, rx: 62, ry: 11, fill: v.aura, opacity: 0.45, filter: SOFT }, flick);
    var L = {};
    LAYERS.forEach(function(n) {
      L[n] = buildTree(mk("g", { "class": "p3-l-" + n }, flick), v);
    });
    var halos = [];
    var counterFlip = [];
    var tops = [];
    var acc = {};
    function stateGroup(accName, state, parent) {
      var g = mk("g", { "class": "acc acc-" + accName + " acc-" + accName + "-" + [].concat(state).join("-") }, parent);
      acc[accName] = acc[accName] || { states: {}, all: [] };
      [].concat(state).forEach(function(s) {
        (acc[accName].states[s] = acc[accName].states[s] || []).push(g);
      });
      acc[accName].all.push(g);
      return g;
    }
    var ST = { out: [v.outline, LW + 2 * OW], far: [v.far, LW], body: [v.body, LW] };
    var ua = SK.upperArm * v.arms, fa = SK.foreArm * v.arms;
    var uaN = ua * (v.arm_near || 1), faN = fa * (v.arm_near || 1);
    function leg(T, s, st) {
      stroke(T[s + "_hip"], "M0 0L0 " + SK.thigh, st[0], st[1]);
      stroke(T[s + "_kn"], "M0 0L0 " + SK.shin + "L" + SK.foot + " " + SK.shin, st[0], st[1]);
    }
    function arm(T, s, st) {
      stroke(T[s + "_sh"], "M0 0L0 " + (s === "r" ? uaN : ua), st[0], st[1]);
      stroke(T[s + "_el"], "M0 0L0 " + (s === "r" ? faN : fa), st[0], st[1]);
    }
    function spine(T, st) {
      if (v.torso_shape === "slab" || PHONE) return;
      T.torso.insertBefore(stroke(null, "M0 0L0 -56", st[0], st[1]), T.torso.firstChild);
      T.breath.insertBefore(stroke(null, "M0 -48L0 " + SK.neckY, st[0], st[1]), T.breath.firstChild);
    }
    leg(L.a_out, "l", ST.out);
    arm(L.a_out, "l", ST.out);
    leg(L.a_body, "l", ST.far);
    arm(L.a_body, "l", ST.far);
    spine(L.b_out, ST.out);
    leg(L.b_out, "r", ST.out);
    spine(L.b_body, ST.body);
    leg(L.b_body, "r", ST.body);
    arm(L.c_out, "r", ST.out);
    arm(L.c_body, "r", ST.body);
    if (v.torso_shape === "slab") {
      var sd = rrectD(-25, -104, 50, 100, 11);
      shape(L.b_out.breath, sd, v.outline, v.outline, 2 * OW);
      var slabBody = shape(L.b_body.breath, sd, v.body, null, 0);
      var scr = rrectD(-18, -96, 36, 80, 6);
      if (!v.screen_torso) {
        halos.push(shape(L.b_out.breath, scr, "none", v.accent, 12, { filter: HALO }));
        shape(L.b_body.breath, scr, v.accent, null, 0, { opacity: 0.92 });
        [-84, -72, -60, -48].forEach(function(y, i) {
          shape(L.b_body.breath, rrectD(-13, y, i % 2 ? 18 : 26, 7, 3.5), mix(v.accent, "#FFFFFF", 0.55), null, 0, { opacity: 0.85 });
        });
      } else {
        var sIt = v.accessories.filter(function(a) {
          return a.name === "screen_torso";
        })[0] || {};
        var sc = sIt.color || v.body;
        slabBody.setAttribute("fill", mix(v.body, v.outline, 0.72));
        var sOn = stateGroup("screen_torso", "on", L.b_body.breath);
        var sOff = stateGroup("screen_torso", "off", L.b_body.breath);
        var sHalo = stateGroup("screen_torso", "on", L.b_out.breath);
        halos.push(shape(sHalo, scr, "none", sc, 14, { filter: HALO }));
        shape(sOn, scr, mix(sc, "#FFFFFF", 0.22), null, 0, { opacity: 0.97 });
        [-84, -72, -60, -48].forEach(function(y, i) {
          shape(sOn, rrectD(-13, y, i % 2 ? 18 : 26, 7, 3.5), mix(sc, "#FFFFFF", 0.75), null, 0, { opacity: 0.9 });
        });
        shape(sOn, circleD(14, -94, 6), v.accent, v.outline, 1.5);
        shape(sOff, scr, mix(v.outline, sc, 0.12), null, 0);
        stroke(sOff, "M-12 -88L-2 -78", "#FFFFFF", 2, { opacity: 0.18 });
        sIt._built = true;
      }
      stroke(L.b_out.breath, "M0 -100L0 " + SK.neckY, v.outline, LW + 2 * OW);
      stroke(L.b_body.breath, "M0 -100L0 " + SK.neckY, v.body, LW);
    }
    if (PHONE) {
      var BK = L.b_out.breath, FR = L.c_out, A = v.accent, INK = v.outline;
      var body0 = mk("g", { "class": "p3-phone" }, null);
      FR.breath.insertBefore(body0, FR.breath.firstChild);
      var cased = rrectD(PH.x, PH.y, PH.w, PH.h, PH.r), glass = rrectD(PH.x + 3.5, PH.y + 3.5, PH.w - 7, PH.h - 7, PH.r - 3);
      var gx = PH.x + 7, gy = PH.y + 7, gw = PH.w - 14, gh = PH.h - 14, scrD = rrectD(gx, gy, gw, gh, PH.r - 6);
      var gHalo = stateGroup("screen", ["idle", "buzz", "cracked"], BK), gHalo2 = stateGroup("screen", "bright", BK);
      halos.push(shape(gHalo, cased, "none", A, 20, { filter: HALO }));
      var BIG = blurFilter(id + "-big", 17);
      shape(gHalo2, rrectD(PH.x - 14, PH.y - 14, PH.w + 28, PH.h + 28, 30), mix(A, "#FFFFFF", 0.35), null, 0, { filter: BIG, opacity: 0.95 });
      shape(gHalo2, cased, "none", "#FFFFFF", 14, { filter: HALO, opacity: 0.9 });
      [[PH.x - 3, -128, 26], [PH.x - 3, -96, 26], [PH.x + PH.w - 3, -122, 38]].forEach(function(b) {
        shape(body0, rrectD(b[0], b[1], 6, b[2], 2.5), mix(v.body, INK, 0.35), INK, 3);
      });
      shape(body0, cased, INK, INK, 2 * OW);
      shape(body0, cased, mix(v.body, "#FFFFFF", 0.22), null, 0);
      shape(body0, glass, "#05060B", null, 0);
      var grd = function(nm, c0, c1) {
        var lg = mk("linearGradient", { id: id + nm, gradientUnits: "userSpaceOnUse", x1: 0, y1: gy, x2: 0, y2: gy + gh }, defs);
        mk("stop", { offset: 0, "stop-color": c0 }, lg);
        mk("stop", { offset: 1, "stop-color": c1 }, lg);
        return "url(#" + id + nm + ")";
      };
      var tile = function(g, x, y, z, c, o) {
        shape(g, rrectD(x, y, z, z, z * 0.28), c, null, 0, { opacity: o === void 0 ? 1 : o });
      };
      var scrG = function(st, fill) {
        var g = stateGroup("screen", st, body0);
        shape(g, scrD, fill, null, 0);
        return g;
      };
      var homeBar = function(g, c) {
        shape(g, rrectD(-17, gy + gh - 8, 34, 3.6, 1.8), c, null, 0, { opacity: 0.9 });
      };
      var faceG = function(st) {
        return stateGroup("screen", st, FR.hs);
      };
      var EY = -27, EX = [-9, 21];
      var gI = scrG("idle", grd("-wi", mix(A, "#FFFFFF", 0.18), mix(A, "#120A3A", 0.62)));
      var TC = ["#FF6B7D", "#FFC857", "#4FD1C5", "#F4F4FF", "#5AB0FF", "#8BE28B", "#FFC857", "#F4F4FF", "#FF6B7D"];
      for (var ti = 0; ti < 9; ti++) tile(gI, -33 + ti % 3 * 23.5, -84 + Math.floor(ti / 3) * 24.5, 19, TC[ti], 0.94);
      shape(gI, rrectD(gx + 4, -9.5, gw - 8, 19, 7), "#FFFFFF", null, 0, { opacity: 0.22 });
      homeBar(gI, "#FFFFFF");
      var fI = faceG("idle");
      EX.forEach(function(x) {
        shape(fI, rrectD(x - 5.5, EY - 13, 11, 26, 5.5), "#FFFFFF");
      });
      var gB = scrG("buzz", grd("-wb", mix(A, "#FFFFFF", 0.4), mix(A, "#120A3A", 0.3)));
      ["#FF3B5C", "#4FD1C5", "#FFC857", "#FF3B5C"].forEach(function(c, k) {
        var y = -86 + k * 25;
        shape(gB, rrectD(gx + 4, y, gw - 8, 21, 6.5), "#FFFFFF", null, 0, { opacity: 0.96 });
        shape(gB, circleD(gx + 15.5, y + 10.5, 6.5), c);
        stroke(gB, "M" + (gx + 27) + " " + (y + 7.5) + "H" + (gx + gw - 11), "#2A2F45", 3.4);
        stroke(gB, "M" + (gx + 27) + " " + (y + 14) + "H" + (gx + gw - 24), "#9AA0B8", 3);
      });
      var fB = faceG("buzz");
      EX.forEach(function(x, k) {
        shape(fB, polyD([[x - 7, EY - (k ? 4 : 12)], [x + 7, EY - (k ? 12 : 4)], [x + 5, EY + 11], [x - 5, EY + 11]]), "#FFFFFF", "#FFFFFF", 3);
      });
      var gA = stateGroup("screen", "buzz", BK);
      [[1, 0], [1, 1], [-1, 0], [-1, 1]].forEach(function(q) {
        var x = q[0] * (62 + q[1] * 15), h = 26 + q[1] * 16;
        [-128, -18].forEach(function(cy) {
          stroke(gA, "M" + x + " " + (cy - h) + "Q" + (x + q[0] * 11) + " " + cy + " " + x + " " + (cy + h), mix(A, "#FFFFFF", 0.55), 5.5, { opacity: q[1] ? 0.6 : 0.95 });
        });
      });
      var gR = stateGroup("screen", "buzz", FR.breath);
      FR.breath.insertBefore(gR, body0.nextSibling);
      shape(gR, circleD(PH.x + PH.w - 5, PH.y + 5, 14), "#FF3B5C", "#FFFFFF", 3.5);
      var gW = scrG("bright", grd("-ww", "#FFFFFF", mix(A, "#FFFFFF", 0.72)));
      homeBar(gW, A);
      var fW = faceG("bright");
      EX.forEach(function(x) {
        shape(fW, ellipseD(x, EY + 2, 9.5, 15), mix(A, "#0A0620", 0.72));
        shape(fW, circleD(x + 3, EY - 4, 3.4), "#FFFFFF");
      });
      shape(fW, ellipseD(6, EY + 38, 12, 9), mix(A, "#0A0620", 0.72));
      var gC = scrG("cracked", grd("-wc", mix(A, "#0A0A18", 0.5), mix(A, "#05050C", 0.86)));
      [[-22, 5], [-9, 2.5]].forEach(function(q) {
        shape(gC, "M" + gx + " " + q[0] + "h" + gw + "v" + q[1] + "h" + -gw + "Z", "#4FD1C5", null, 0, { opacity: 0.5 });
      });
      var fC = faceG("cracked");
      shape(fC, rrectD(EX[1] - 5.5, EY - 5, 11, 14, 5), "#FFFFFF", null, 0, { opacity: 0.85 });
      stroke(fC, "M" + (EX[0] - 7) + " " + (EY - 5) + "l14 14m0 -14l-14 14", "#FFFFFF", 4, { opacity: 0.75 });
      var gK = stateGroup("screen", "cracked", FR.breath);
      FR.breath.insertBefore(gK, body0.nextSibling);
      var cd = "M16 -66L-8 -92L-26 -88L-41 -104M-8 -92L-6 -122M16 -66L34 -88L41 -84M16 -66L41 -52M16 -66L20 -36L6 -12L10 19M20 -36L41 -20M16 -66L-10 -54L-24 -26L-41 -20M-10 -54L-41 -60M-24 -26L-18 6L-30 19M3 -79L6 -57M25 -76L30 -54";
      stroke(gK, cd, "#05060B", 5.5, { opacity: 0.55 });
      stroke(gK, cd, "#F2F0FF", 2.2, { opacity: 0.95 });
      shape(gK, "M" + (PH.x + PH.w + 4) + " -60l-13 -5l4 12l-8 8l17 4Z", INK);
      var gO = scrG("off", "#0B0D16");
      var fO = faceG("off");
      EX.forEach(function(x) {
        stroke(fO, "M" + (x - 6) + " " + EY + "q6 5 12 0", "#5A6078", 3);
      });
      shape(body0, polyD([[gx + 8, gy + 60], [gx + 8, gy + 36], [gx + 34, gy + 4], [gx + 52, gy + 4]]), "#FFFFFF", null, 0, { opacity: 0.13 });
      shape(body0, circleD(gx + 11, gy + 11, 4.6), "#05060B");
      shape(body0, circleD(gx + 10, gy + 10, 1.4), "#FFFFFF", null, 0, { opacity: 0.45 });
      acc.screen.current = "idle";
      acc.screen.all.forEach(function(g) {
        g.setAttribute("opacity", acc.screen.states.idle.indexOf(g) >= 0 ? 1 : 0);
      });
    }
    if (v.head && !HEADS[v.head]) warn('unknown head "' + v.head + '", using round');
    var H = HEADS[v.head] || HEADS.round;
    var RG = null;
    if (v.head === "ring") {
      var rr = v.ring_r > 0 ? v.ring_r : 22;
      RG = { r: rr, w: ringWidth(v.ring, rr), cy: CY + 1, fill: clamp(Number(v.ring_fill), 0, 100) };
      if (isNaN(RG.fill)) RG.fill = 100;
      RG.C = 2 * Math.PI * rr;
      tops.push(RG.cy - rr - RG.w / 2);
    } else if (PHONE) tops.push(PH.y - SK.neckY);
    else tops.push(H.top);
    if (PHONE) {
    } else if (v.head === "hourglass") {
      shape(L.b_out.hs, HG.glass, v.outline, v.outline, 2 * OW + 3);
      shape(L.b_out.hs, HG.top, v.outline, v.outline, 2 * OW);
      shape(L.b_out.hs, HG.bot, v.outline, v.outline, 2 * OW);
      halos.push(shape(L.b_out.hs, HG.glass, "none", v.accent, 10, { filter: HALO }));
      shape(L.b_body.hs, HG.glass, mix(v.outline, v.accent, 0.12), v.body, 3);
      shape(L.b_body.hs, HG.sandTop, v.accent);
      shape(L.b_body.hs, HG.sandBot, v.accent);
      stroke(L.b_body.hs, "M0 -37L0 -17", v.accent, 1.6, { "stroke-dasharray": "2 4" });
      shape(L.b_body.hs, HG.top, v.body);
      shape(L.b_body.hs, HG.bot, v.body);
    } else if (v.head === "ring") {
      var rcy = 0, rR = RG.r, w0 = RG.w, C = RG.C;
      var rd = circleD(0, rcy, rR);
      var arcD = "M0 " + (rcy - rR) + "A" + rR + " " + rR + " 0 1 1 0 " + (rcy + rR) + "A" + rR + " " + rR + " 0 1 1 0 " + (rcy - rR);
      RG.tilt = [];
      RG.pulse = [];
      RG.spin = [];
      RG.flick = [];
      RG.cfs = [];
      var ringLayer = function(parent) {
        var t0 = mk("g", { "class": "p3-ring", transform: "translate(0 " + RG.cy + ")" }, parent);
        var t1 = mk("g", { "class": "p3-ring-tilt" }, t0), t2 = mk("g", { "class": "p3-ring-pulse" }, t1), t3 = mk("g", { "class": "p3-ring-spin" }, t2), t4 = mk("g", { "class": "p3-ring-flick" }, t3), t5 = mk("g", { "class": "p3-ring-cf" }, t4);
        RG.tilt.push(t1);
        RG.pulse.push(t2);
        RG.spin.push(t3);
        RG.flick.push(t4);
        RG.cfs.push(t5);
        counterFlip.push({ el: t5, x: 0 });
        return t5;
      };
      var rOut = ringLayer(L.b_out.hs), rBody = ringLayer(L.b_body.hs);
      RG.halo = shape(rOut, rd, "none", v.ring_glow || v.accent, w0 + 12, { filter: HALO });
      halos.push(RG.halo);
      RG.outline = shape(rOut, rd, "none", v.outline, w0 + 2 * OW);
      RG.flash = shape(rOut, rd, "none", v.ring_tip, w0 + 8, { filter: HALO, opacity: 0 });
      RG.track = shape(rBody, rd, "none", v.accent, w0, { opacity: v.ring_track });
      RG.trackOpacity = v.ring_track;
      RG.dim = mk("g", { "class": "p3-ring-dim" }, rBody);
      RG.arc = stroke(RG.dim, arcD, v.accent, w0, { "stroke-linecap": "butt", "stroke-dasharray": C.toFixed(3) + " " + C.toFixed(3), "stroke-dashoffset": (C * (1 - RG.fill / 100)).toFixed(3) });
      RG.tipG = mk("g", { "class": "p3-ring-tip" }, RG.dim);
      var ta = 5 * Math.PI / 180;
      RG.tip = stroke(RG.tipG, "M" + (-Math.sin(ta) * rR).toFixed(3) + " " + (rcy - Math.cos(ta) * rR).toFixed(3) + "A" + rR + " " + rR + " 0 0 1 0 " + (rcy - rR), v.ring_tip, w0, { "stroke-linecap": "butt" });
      RG.loss = stroke(rBody, arcD, "#C8323C", w0, { "stroke-linecap": "butt", opacity: 0, "stroke-dasharray": "0 " + (2 * C).toFixed(3) });
      var sa = 60 * Math.PI / 180, sx = Math.sin(sa), sy = -Math.cos(sa);
      var sP = function(rad) {
        return (sx * rad).toFixed(2) + " " + (rcy + sy * rad).toFixed(2);
      };
      var gN = stateGroup("ring_scar", "notch", rBody), gM = stateGroup("ring_scar", "mended", rBody);
      stroke(gN, "M" + sP(rR - 9) + "L" + sP(rR + 9), v.outline, 3.4, { "stroke-linecap": "butt" });
      stroke(gN, "M" + sP(rR - 5) + "L" + (sx * rR + 3).toFixed(2) + " " + (rcy + sy * rR + 2).toFixed(2) + "L" + sP(rR + 5), v.outline, 1.6);
      stroke(gM, "M" + sP(rR - 8) + "L" + sP(rR + 8), "#FFE7A8", 2.2, { "stroke-linecap": "butt" });
      [-4, 0, 4].forEach(function(o) {
        var px = sx * (rR + o), py = rcy + sy * (rR + o);
        stroke(gM, "M" + (px - sy * 3).toFixed(2) + " " + (py + sx * 3).toFixed(2) + "L" + (px + sy * 3).toFixed(2) + " " + (py - sx * 3).toFixed(2), "#FFE7A8", 1.3);
      });
      acc.ring_scar.current = "off";
      acc.ring_scar.all.forEach(function(g) {
        g.setAttribute("opacity", 0);
      });
      RG.widthSets = [[[RG.track, RG.arc, RG.tip, RG.loss], 0], [[RG.outline], 2 * OW], [[RG.halo], 12], [[RG.flash], 8]];
    } else {
      var hd = H.d();
      halos.push(shape(L.b_out.hs, hd, "none", v.accent, 12 + (v.rim || 0), { filter: HALO }));
      shape(L.b_out.hs, hd, v.outline, v.outline, 2 * OW);
      shape(L.b_body.hs, hd, v.body, null, 0);
      if (H.deco) H.deco(L.b_body.hs, v);
      if (v.rim > 0) shape(L.b_body.hs, hd, "none", v.accent, v.rim);
      if (v.head === "antenna") {
        var ad = "M0 -35L7 -53";
        stroke(L.b_out.hs, ad, v.outline, 4 + 2 * OW);
        stroke(L.b_body.hs, ad, v.body, 4);
        halos.push(shape(L.b_out.hs, circleD(7, -56, 6), v.accent, null, 0, { filter: HALO }));
        shape(L.b_out.hs, circleD(7, -56, 5.5), v.outline, v.outline, 2 * OW);
        shape(L.b_body.hs, circleD(7, -56, 5.5), v.accent);
      }
    }
    if (!PHONE && v.eyes && v.eyes !== "none" && H.eyes.length && !(v.head_text && v.head === "badge")) {
      var ec = v.eye_color || (v.eyes === "dots" ? v.outline : v.accent);
      var e0 = H.eyes[0], e1 = H.eyes[H.eyes.length - 1];
      if (v.eyes === "visor") {
        var vd = "M" + (e0[0] - 5) + " " + e0[1] + "L" + (e1[0] + 4) + " " + e1[1];
        halos.push(stroke(L.b_body.hs, vd, ec, 12, { filter: HALO }));
        stroke(L.b_body.hs, vd, v.outline, 9);
        stroke(L.b_body.hs, vd, ec, 5.5);
      } else {
        H.eyes.forEach(function(p) {
          if (v.eyes === "glowing") mk("circle", { cx: p[0], cy: p[1], r: 6, fill: ec, opacity: 0.9, filter: SOFT }, L.b_body.hs);
          mk("circle", { cx: p[0], cy: p[1], r: v.eyes === "glowing" ? 3.6 : 3.3, fill: v.eyes === "glowing" ? mix(ec, "#FFFFFF", 0.45) : ec }, L.b_body.hs);
        });
      }
    }
    if (v.head_text && H.d && v.head !== "ring" && !PHONE) {
      var htx = 0, hty = CY + 5;
      var htg = mk("g", null, L.b_body.hs);
      counterFlip.push({ el: htg, x: htx });
      var hts = String(v.head_text);
      mk("text", { x: htx, y: hty, "text-anchor": "middle", "font-family": "Arial, Helvetica, sans-serif", "font-weight": 900, "font-size": hts.length > 2 ? 15 : 19, fill: "#FFFFFF" }, htg).textContent = hts;
    }
    function outlined(parent, d, fill, w) {
      shape(parent, d, v.outline, v.outline, 2 * OW + (w || 0));
      return shape(parent, d, fill, null, 0);
    }
    function line2(parent, d, color, w) {
      stroke(parent, d, v.outline, w + 2 * OW);
      return stroke(parent, d, color, w);
    }
    function halo(parent, d, color, w, fill) {
      var h = shape(parent, d, fill ? color : "none", fill ? null : color, w, { filter: HALO });
      halos.push(h);
      return h;
    }
    var BUILDERS = { hood: function(it, c) {
      var g = stateGroup("hood", "on", L.back.hs);
      var d = "M-4 -70C-20 -63 -40 -42 -40 -17C-40 -5 -31 1 -15 1L2 -2C8 -24 7 -48 -4 -70Z";
      halo(g, d, c, 9);
      shape(g, d, mix(v.outline, c, 0.26), v.outline, 3.5 + 2 * OW);
      shape(g, d, "none", c, 3.5);
      tops.push(-72);
    }, headphones: function(it, c) {
      var band = "#3A4250";
      var gOn = stateGroup("headphones", "on", L.front.hs);
      line2(gOn, "M-25 " + (CY - 2) + "C-27 " + (CY - 44) + " 27 " + (CY - 44) + " 25 " + (CY - 2), band, 5);
      [[-27, CY - 1], [27, CY - 1]].forEach(function(p) {
        var cd2 = rrectD(p[0] - 6, p[1] - 10, 12, 20, 5.5);
        halo(gOn, cd2, c, 8);
        outlined(gOn, cd2, c);
      });
      tops.push(CY - 38);
      var gNeck = stateGroup("headphones", "neck", L.front.breath);
      line2(gNeck, "M-19 -97C-17 -76 17 -76 19 -97", band, 5);
      [[-19, -96], [19, -96]].forEach(function(p) {
        var cd2 = rrectD(p[0] - 6, p[1] - 9, 12, 18, 5.5);
        halo(gNeck, cd2, c, 8);
        outlined(gNeck, cd2, c);
      });
      return "on";
    }, chain: function(it, c) {
      var g = stateGroup("chain", "on", L.front.breath);
      var d = "M-11 -91Q1 -50 13 -91";
      stroke(g, d, v.outline, 5 + 2 * OW);
      stroke(g, d, c, 5);
      stroke(g, d, mix(c, "#FFFFFF", 0.55), 2.2, { "stroke-dasharray": "1 6" });
      halo(g, circleD(1, -66, 6), c, 6);
      outlined(g, circleD(1, -65, 6.5), c);
    }, sunglasses: function(it, c) {
      var g = stateGroup("sunglasses", "on", L.front.hs);
      line2(g, "M-14 " + (CY - 4) + "L4 " + (CY - 4), c, 2.5);
      var ld = rrectD(3, CY - 10, 22, 12, 5);
      shape(g, ld, v.outline, v.outline, 2 * OW);
      shape(g, ld, "#0E1117", c, 2.4);
      stroke(g, "M8 " + (CY - 7) + "L14 " + (CY - 7), "#FFFFFF", 1.6, { opacity: 0.6 });
    }, glasses: function(it, c) {
      var g = stateGroup("glasses", "on", L.front.hs);
      stroke(g, "M-12 " + (CY - 3) + "L4 " + (CY - 3), v.outline, 2.5);
      [[8, CY - 2], [20, CY - 2]].forEach(function(p) {
        shape(g, circleD(p[0], p[1], 6.2), "none", v.outline, 5);
        shape(g, circleD(p[0], p[1], 6.2), "none", c, 2.4);
      });
    }, cap: function(it, c) {
      var g = stateGroup("cap", "on", L.front.hs);
      var d = "M-25 " + (CY - 6) + "C-26 " + (CY - 36) + " 24 " + (CY - 36) + " 25 " + (CY - 6) + "Z";
      outlined(g, d, c);
      line2(g, "M16 " + (CY - 7) + "L40 " + (CY - 4), c, 6);
      tops.push(CY - 31);
    }, scarf: function(it, c) {
      var gF = stateGroup("scarf", "on", L.front.breath);
      line2(gF, "M-10 -88L11 -88", c, 11);
      var gB2 = stateGroup("scarf", "on", L.back.breath);
      var tail = "M-6 -86C-20 -84 -30 -74 -38 -60";
      stroke(gB2, tail, v.outline, 9 + 2 * OW);
      stroke(gB2, tail, c, 9);
    }, backpack: function(it, c) {
      var g = stateGroup("backpack", "on", L.back.breath);
      outlined(g, rrectD(-33, -88, 27, 50, 9), c);
      stroke(g, "M-27 -70L-12 -70", mix(c, v.outline, 0.4), 3);
    }, tie: function(it, c) {
      var g = stateGroup("tie", "on", L.front.breath);
      outlined(g, polyD([[1, -88], [8, -88], [10, -56], [5, -47], [1, -56]]), c);
    }, cape: function(it, c) {
      var g = stateGroup("cape", "on", L.back.breath);
      outlined(g, "M-4 -92C-20 -70 -42 -30 -50 6L-14 8C-12 -30 -4 -62 4 -90Z", c);
    }, horns: function(it, c) {
      var g = stateGroup("horns", "on", L.back.hs);
      outlined(g, "M-14 " + (CY - 18) + "L-22 " + (CY - 44) + "L-4 " + (CY - 24) + "Z", c);
      outlined(g, "M6 " + (CY - 24) + "L18 " + (CY - 46) + "L18 " + (CY - 18) + "Z", c);
      tops.push(CY - 48);
    }, ponytail: function(it, c) {
      var g = stateGroup("ponytail", "on", L.back.hs);
      var d = "M-14 " + (CY - 18) + "C-34 " + (CY - 20) + " -42 " + (CY + 2) + " -36 " + (CY + 22);
      stroke(g, d, v.outline, 12 + 2 * OW);
      stroke(g, d, c, 12);
      outlined(g, circleD(-17, CY - 18, 5), mix(c, "#000000", 0.15));
    }, tail: function(it, c) {
      var g = stateGroup("tail", "on", L.back.lean);
      var d = "M-4 -142C-34 -136 -44 -110 -30 -96C-18 -84 -34 -70 -46 -74";
      stroke(g, d, v.outline, 5 + 2 * OW);
      stroke(g, d, c, 5);
      outlined(g, "M-46 -74L-58 -66L-50 -82Z", c);
    }, pencil: function(it, c) {
      var g = stateGroup("pencil", "on", held("pencil", it, c, drawPencil));
      drawPencil(g, it, c);
      mk("circle", { cx: 0, cy: faN, r: LW / 2, fill: v.body }, g);
    }, button: function(it, c) {
      var g = stateGroup("button", "on", L.front.r_el);
      var cx = 10, cy = faN + 8;
      halo(g, circleD(cx, cy, 25), c, 14, true);
      outlined(g, circleD(cx, cy, 23), mix(c, "#000000", 0.25));
      shape(g, circleD(cx, cy - 2.5, 19.5), c);
      var tg = mk("g", null, g);
      counterFlip.push({ el: tg, x: cx });
      mk("text", { x: cx, y: cy + 3, "text-anchor": "middle", "font-family": "Arial, Helvetica, sans-serif", "font-weight": 900, "font-size": 14, fill: "#FFFFFF" }, tg).textContent = it.text || "BUY";
      mk("circle", { cx: 0, cy: faN, r: LW / 2, fill: v.body }, g);
    }, card: function(it, c) {
      var g = stateGroup("card", "on", held("card", it, c, drawCard));
      drawCard(g, it, c);
      mk("circle", { cx: 0, cy: faN, r: LW / 2, fill: v.body }, g);
    }, leash: function(it, c) {
      var g = stateGroup("leash", "on", L.front.r_el);
      var d = "M0 " + faN + "C-8 " + (faN + 40) + " 24 " + (faN + 60) + " 34 " + (faN + 44);
      stroke(g, d, v.outline, 4 + 2 * OW);
      stroke(g, d, c, 4);
      outlined(g, rrectD(30, faN + 34, 12, 16, 3), c);
    }, shackles: function(it, c) {
      var parts = [[L.a_body.l_el, fa - 10, v.far], [L.c_body.r_el, faN - 10, v.body], [L.a_body.l_kn, SK.shin - 12, v.far], [L.front.r_kn, SK.shin - 12, v.body]];
      parts.forEach(function(p) {
        var g = stateGroup("shackles", "on", p[0]);
        outlined(g, rrectD(-13, p[1] - 5, 26, 10, 4), c);
        stroke(g, "M-9 " + p[1] + "L9 " + p[1], mix(c, "#FFFFFF", 0.35), 2);
      });
      var gb = stateGroup("shackles", "on", L.front.r_kn);
      var cd2 = "M-10 " + (SK.shin - 10) + "Q-26 " + (SK.shin + 2) + " -38 " + (SK.shin - 4);
      stroke(gb, cd2, v.outline, 4 + 2 * OW);
      stroke(gb, cd2, c, 4, { "stroke-dasharray": "5 3" });
      outlined(gb, circleD(-46, SK.shin - 3, 12), mix(c, "#000000", 0.35));
      stroke(gb, "M-51 " + (SK.shin - 8) + "L-47 " + (SK.shin - 11), "#FFFFFF", 2.5, { opacity: 0.35 });
    }, phone_glow: function(it, c) {
      var y = faN;
      var gCase = stateGroup("phone_glow", ["on", "dark"], L.front.r_el);
      outlined(gCase, rrectD(-5, y - 16, 19, 32, 4), "#161A26");
      var gOn = stateGroup("phone_glow", "on", L.front.r_el);
      shape(gOn, rrectD(-6, y - 17, 21, 34, 5), c, null, 0, { filter: HALO, opacity: 0.85 });
      outlined(gOn, rrectD(-5, y - 16, 19, 32, 4), "#161A26");
      shape(gOn, rrectD(-2.5, y - 13, 14, 26, 2.5), mix(c, "#FFFFFF", 0.35));
      var gDark = stateGroup("phone_glow", "dark", L.front.r_el);
      shape(gDark, rrectD(-2.5, y - 13, 14, 26, 2.5), mix("#161A26", c, 0.18));
      var gFist = stateGroup("phone_glow", ["on", "dark"], L.front.r_el);
      mk("circle", { cx: 0, cy: y + 6, r: LW / 2, fill: v.body }, gFist);
      var gid = id + "-uplight";
      var lg = mk("linearGradient", { id: gid, gradientUnits: "userSpaceOnUse", x1: 0, y1: CY + 28, x2: 0, y2: CY - 14 }, defs);
      mk("stop", { offset: 0, "stop-color": c, "stop-opacity": 0.85 }, lg);
      mk("stop", { offset: 0.5, "stop-color": c, "stop-opacity": 0.3 }, lg);
      mk("stop", { offset: 1, "stop-color": c, "stop-opacity": 0 }, lg);
      var gFace = stateGroup("phone_glow", "on", L.front.hs);
      if (RG) shape(gFace, circleD(0, RG.cy, RG.r), "none", "url(#" + gid + ")", RG.w + 1);
      else if (H.d) shape(gFace, H.d(), "url(#" + gid + ")", null, 0);
      mk("ellipse", { cx: 4, cy: CY + 24, rx: 20, ry: 8, fill: c, opacity: 0.4, filter: SOFT }, gFace);
      return "on";
    }, helmet_lamp: function(it, c) {
      var hc = it.helmet || mix(v.body, v.outline, 0.45);
      var gBase = stateGroup("helmet_lamp", ["on", "dark"], L.front.hs);
      outlined(gBase, "M-27 " + (CY - 4) + "C-28 " + (CY - 42) + " 26 " + (CY - 42) + " 27 " + (CY - 4) + "Z", hc);
      stroke(gBase, "M-8 " + (CY - 33) + "C0 " + (CY - 36) + " 8 " + (CY - 35) + " 14 " + (CY - 31), mix(hc, "#FFFFFF", 0.3), 2.2);
      line2(gBase, "M-31 " + (CY - 4) + "L31 " + (CY - 4), mix(hc, v.outline, 0.3), 4.5);
      outlined(gBase, rrectD(12, CY - 31, 13, 13, 3.5), mix(hc, v.outline, 0.35));
      var gOn = stateGroup("helmet_lamp", "on", L.front.hs);
      shape(gOn, circleD(19, CY - 24.5, 9), c, null, 0, { filter: HALO, opacity: 0.95 });
      shape(gOn, circleD(19, CY - 24.5, 4.8), mix(c, "#FFFFFF", 0.6));
      var gDark = stateGroup("helmet_lamp", "dark", L.front.hs);
      shape(gDark, circleD(19, CY - 24.5, 4.8), mix(c, v.outline, 0.6));
      var bid = id + "-beam";
      var bg = mk("linearGradient", { id: bid, gradientUnits: "userSpaceOnUse", x1: 22, y1: 0, x2: 210, y2: 0 }, defs);
      mk("stop", { offset: 0, "stop-color": c, "stop-opacity": 0.6 }, bg);
      mk("stop", { offset: 1, "stop-color": c, "stop-opacity": 0 }, bg);
      var gBeam = stateGroup("helmet_lamp", "on", L.back.hs);
      shape(gBeam, "M22 " + (CY - 28) + "L210 " + (CY - 92) + "L210 " + (CY + 46) + "L22 " + (CY - 21) + "Z", "url(#" + bid + ")", null, 0, { filter: SOFT });
      tops.push(CY - 36);
      return "on";
    }, pickaxe: function(it, c) {
      var g = stateGroup("pickaxe", "on", held("pickaxe", it, c, drawPickaxe));
      drawPickaxe(g, it, c);
      mk("circle", { cx: 0, cy: faN, r: LW / 2, fill: v.body }, g);
    }, barbell: function(it, c) {
      var g = stateGroup("barbell", "on", held("barbell", it, c, drawBarbell));
      drawBarbell(g, it, c);
      mk("circle", { cx: 0, cy: faN, r: LW / 2, fill: v.body }, g);
    }, hours_jar: function(it, c) {
      jarProp("hours_jar", it, c, true);
    }, jar: function(it, c) {
      jarProp("jar", it, c, false);
    }, coin: function(it, c) {
      var g = stateGroup("coin", "on", L.front.r_el), y = faN + 13;
      mk("circle", { cx: 0, cy: faN, r: LW / 2, fill: v.body }, g);
      outlined(g, circleD(1, y, 7.5), c);
      shape(g, circleD(1, y, 4.4), "none", mix(c, "#FFFFFF", 0.5), 1.4);
    }, long_arm: function() {
      stateGroup("long_arm", "on", L.front.r_el);
    }, screen: function() {
      if (!acc.screen) {
        warn('"screen" needs torso_shape "phone"');
        stateGroup("screen", "idle", L.front.breath);
      }
      return "idle";
    }, screen_torso: function() {
      if (!acc.screen_torso) stateGroup("screen_torso", "on", L.front.breath);
    }, ring_scar: function() {
      if (!acc.ring_scar) {
        warn("ring_scar needs a ring head");
        stateGroup("ring_scar", "notch", L.front.hs);
      }
      return "notch";
    } };
    function jarProp(nm, it, c, glowing) {
      var y = faN;
      var g = stateGroup(nm, "on", L.front.r_el);
      var body = rrectD(-15, y + 2, 30, 36, 8);
      if (glowing) shape(g, rrectD(-17, y, 34, 40, 9), c, null, 0, { filter: HALO, opacity: 0.55 });
      shape(g, body, v.outline, v.outline, 2 * OW);
      shape(g, body, mix(v.outline, c, 0.16));
      if (glowing) {
        [[-7, 31], [6, 32], [0, 24], [-6, 15], [7, 17]].forEach(function(p) {
          mk("circle", { cx: p[0], cy: y + p[1], r: 5.5, fill: c, opacity: 0.8, filter: SOFT }, g);
          mk("circle", { cx: p[0], cy: y + p[1], r: 3, fill: mix(c, "#FFFFFF", 0.6) }, g);
        });
      } else {
        var lv = clamp(it.fill === void 0 ? 4 : Number(it.fill) || 0, 0, 10), hh = 30 * lv / 10;
        if (hh > 0) {
          shape(g, rrectD(-11, y + 35 - hh, 22, hh, Math.min(4, hh / 2)), c);
          for (var k = 1; k * 5 < hh; k++) stroke(g, "M-10 " + (y + 35 - k * 5) + "L10 " + (y + 35 - k * 5), mix(c, v.outline, 0.35), 1.2, { opacity: 0.6 });
        }
      }
      stroke(g, "M-9 " + (y + 8) + "L-9 " + (y + 22), "#FFFFFF", 2, { opacity: 0.25 });
      outlined(g, rrectD(-12, y - 4, 24, 7, 2.5), glowing ? mix(c, v.outline, 0.3) : mix(c, v.outline, 0.15));
      if (glowing) {
        shape(g, rrectD(-16, y + 18, 32, 10, 2), c, v.outline, 1.5);
        var tg = mk("g", null, g);
        counterFlip.push({ el: tg, x: 0 });
        mk("text", { x: 0, y: y + 26, "text-anchor": "middle", "font-family": "Arial, Helvetica, sans-serif", "font-weight": 900, "font-size": 7.6, fill: v.outline }, tg).textContent = it.text || "HOURS";
      }
      mk("circle", { cx: 0, cy: y, r: LW / 2, fill: v.body }, g);
    }
    var HELD = {}, WR = null, DROP = null;
    function held(nm, it, c, draw) {
      if (!WR) {
        WR = { node: mk("g", { "class": "p3-wrist" }, L.front.r_el) };
        WR.node._p3j = "r_wr";
        WR.node._px = 0;
        WR.node._py = faN;
        L.front.r_wr = WR.node;
        WR.inner = mk("g", { transform: "translate(0 " + -faN + ")" }, WR.node);
      }
      var wrap = mk("g", { "class": "p3-held p3-held-" + nm }, WR.inner);
      if (!DROP) {
        DROP = { el: mk("g", { "class": "p3-drop" }) };
        el.insertBefore(DROP.el, flip);
        DROP.flip = mk("g", { "class": "p3-drop-flip" }, DROP.el);
        DROP.scale = mk("g", { transform: v.scale !== 1 ? "scale(" + v.scale + ")" : null }, DROP.flip);
      }
      var dg = mk("g", { "class": "p3-drop-" + nm, opacity: 0 }, DROP.scale);
      draw(mk("g", { transform: "translate(0 " + -faN + ")" }, dg), it, c);
      HELD[nm] = { wrap, drop: dg };
      return wrap;
    }
    function drawPencil(g, it, c) {
      var y = faN;
      var body = rrectD(-14, y - 5, 46, 10, 2);
      shape(g, body, v.outline, v.outline, 2 * OW);
      shape(g, "M32 " + (y - 5) + "L48 " + y + "L32 " + (y + 5) + "Z", v.outline, v.outline, 2 * OW);
      shape(g, body, mix(v.body, "#FFFFFF", 0.2));
      shape(g, "M32 " + (y - 5) + "L48 " + y + "L32 " + (y + 5) + "Z", "#E9D3B0");
      shape(g, "M43 " + (y - 1.8) + "L48 " + y + "L43 " + (y + 1.8) + "Z", "#2A2F3A");
      shape(g, rrectD(-14, y - 5, 9, 10, 2), c);
    }
    function drawCard(g, it, c) {
      var d = rrectD(-6, faN - 4, 28, 42, 5);
      halo(g, d, c, 12, true);
      outlined(g, d, mix(c, "#FFFFFF", 0.25));
      shape(g, rrectD(-1, faN + 2, 18, 12, 2), mix(c, "#000000", 0.25));
      shape(g, rrectD(-1, faN + 18, 18, 4, 2), mix(c, "#000000", 0.25));
      shape(g, rrectD(-1, faN + 26, 12, 4, 2), mix(c, "#000000", 0.25));
    }
    function drawPickaxe(g, it, c) {
      var y = faN;
      line2(g, "M-12 " + y + "L54 " + (y - 2), it.handle || "#8B6B47", 6);
      var hd2 = "M47 " + (y - 29) + "Q62 " + (y - 3) + " 49 " + (y + 25);
      stroke(g, hd2, v.outline, 7 + 2 * OW);
      stroke(g, hd2, c, 7);
      stroke(g, "M50 " + (y - 24) + "Q58 " + (y - 8) + " 55 " + (y + 4), mix(c, "#FFFFFF", 0.5), 1.6, { opacity: 0.8 });
      outlined(g, rrectD(48, y - 7, 10, 11, 2.5), mix(c, v.outline, 0.35));
    }
    function drawBarbell(g, it, c) {
      var y = faN, R = BARBELL_R;
      outlined(g, circleD(0, y, R), mix(c, v.outline, 0.25));
      shape(g, circleD(0, y, R - 7), "none", mix(c, "#FFFFFF", 0.25), 2, { opacity: 0.7 });
      shape(g, circleD(0, y, 9), mix(c, v.outline, 0.55), v.outline, 2);
    }
    var DEFAULT_COLORS = { barbell: "#59606E", shackles: "#8C8797", leash: "#D5DAE3", ponytail: null, button: "#FF3D7F", pickaxe: "#B9C2CF", helmet_lamp: "#FFF2D6" };
    v.accessories.forEach(function(it) {
      var b = BUILDERS[it.name];
      if (!b) {
        warn('unknown accessory "' + it.name + '"');
        return;
      }
      var c = it.color || DEFAULT_COLORS[it.name] || (it.name === "ponytail" ? v.body : v.accent);
      var def = b(it, c) || "on";
      var st = it.state || def;
      var A2 = acc[it.name];
      if (!A2) return;
      A2.current = st;
      A2.all.forEach(function(g) {
        g.setAttribute("opacity", 0);
      });
      if (st !== "off") (A2.states[st] || []).forEach(function(g) {
        g.setAttribute("opacity", 1);
      });
    });
    var rotEls = [], rootEls = [], breathEls = [], nodEls = [];
    LAYERS.forEach(function(n) {
      var T = L[n];
      ROT.forEach(function(j) {
        if (T[j]) rotEls.push(T[j]);
      });
      rootEls.push(T.root);
      breathEls.push(T.breath);
      nodEls.push(T.nod);
    });
    gsap.set(rotEls, { svgOrigin: "0 0", x: function(i, e) {
      return e._px;
    }, y: function(i, e) {
      return e._py;
    }, rotation: 0 });
    gsap.set(rootEls, { svgOrigin: "0 0", x: 0, y: 0 });
    gsap.set(breathEls, { svgOrigin: "0 0", x: 0, y: 0 });
    gsap.set(nodEls, { svgOrigin: "0 0", x: 0, y: SK.neckY, rotation: 0 });
    gsap.set(flip, { svgOrigin: "0 0", scaleX: 1 });
    if (DROP) {
      gsap.set(DROP.flip, { svgOrigin: "0 0", scaleX: 1 });
      for (var hn in HELD) gsap.set(HELD[hn].drop, { svgOrigin: "0 0", x: 0, y: 0, rotation: 0 });
    }
    counterFlip.forEach(function(c) {
      gsap.set(c.el, { svgOrigin: c.x + " 0", scaleX: 1 });
      c.el._cf = true;
    });
    var cfEls = counterFlip.map(function(c) {
      return c.el;
    });
    if (halos.length) gsap.set(halos, { opacity: clamp(v.glow, 0, 1) * 0.95 });
    if (RG) {
      var rOrigin = "0 0";
      gsap.set(RG.tilt, { svgOrigin: rOrigin, rotation: 0 });
      gsap.set(RG.pulse, { svgOrigin: rOrigin, scaleX: 1, scaleY: 1 });
      gsap.set(RG.spin, { svgOrigin: rOrigin, scaleX: 1 });
      gsap.set(RG.tipG, { svgOrigin: rOrigin, rotation: RG.fill * 3.6 });
      RG.tip.setAttribute("opacity", RG.fill > 0 && RG.fill < 100 ? 1 : 0);
    }
    function ringFill(tl, val, t, dur, opts) {
      opts = opts || {};
      var f = clamp(Number(val), 0, 100);
      if (isNaN(f)) {
        warn("ring_fill needs 0..100");
        return;
      }
      var prev = RG.fill;
      dur = dur === void 0 || dur === null ? 10 / 30 : dur;
      var ease = opts.ease || "power2.inOut", off = RG.C * (1 - f / 100);
      if (dur > 0) {
        tl.to(RG.arc, { attr: { "stroke-dashoffset": off }, duration: dur, ease }, t);
        tl.to(RG.tipG, { rotation: f * 3.6, duration: dur, ease }, t);
      } else {
        tl.set(RG.arc, { attr: { "stroke-dashoffset": off } }, t);
        tl.set(RG.tipG, { rotation: f * 3.6 }, t);
      }
      var tipOn = f > 0 && f < 100;
      if (tipOn) tl.set(RG.tip, { opacity: 1 }, t);
      else tl.set(RG.tip, { opacity: 0 }, t + Math.max(dur, 0));
      if (f > prev && opts.flash !== false && dur > 0) {
        tl.set(RG.flash, { opacity: 0.85 }, t + dur);
        tl.set(RG.flash, { opacity: 0 }, t + dur + 1 / 30);
      }
      if (f < prev && opts.flash !== false) {
        var segLen = RG.C * (prev - f) / 100;
        tl.set(RG.loss, { attr: { "stroke-dasharray": segLen.toFixed(3) + " " + (2 * RG.C).toFixed(3), "stroke-dashoffset": (-RG.C * f / 100).toFixed(3) }, opacity: 1 }, t);
        tl.to(RG.loss, { opacity: 0, duration: Math.max(dur - 4 / 30, 6 / 30), ease: "power1.in" }, t + 4 / 30);
      }
      RG.fill = f;
    }
    function ringStroke(tl, val, t, dur) {
      var w = ringWidth(val, RG.r);
      dur = dur === void 0 || dur === null ? 10 / 30 : dur;
      RG.widthSets.forEach(function(s) {
        if (dur > 0) tl.to(s[0], { attr: { "stroke-width": w + s[1] }, duration: dur, ease: "power2.inOut" }, t);
        else tl.set(s[0], { attr: { "stroke-width": w + s[1] } }, t);
      });
      RG.w = w;
    }
    var DIALS = { ring_fill: ringFill, ring_stroke: ringStroke };
    var headTopLocal = Math.min.apply(null, tops) * v.head_size;
    var headTop = Math.round((SK.hipY + SK.neckY + headTopLocal - OW - 2) * v.scale);
    function rotFn(P) {
      return function(i, e) {
        return P[e._p3j];
      };
    }
    var TRK = [], FACE = [];
    var SHX = v.sh_dx > 0 ? LAYERS.reduce(function(o, n) {
      return o.concat(L[n].l_sh || [], L[n].r_sh || []);
    }, []) : [];
    function track(tl, t0, t1, P, ease, rootEase) {
      if (SHX.length) {
        var tox = function(i, e) {
          return shoulderX(v, e._p3j, P);
        };
        if (t1 - t0 > 1e-6) tl.to(SHX, { x: tox, duration: t1 - t0, ease: ease || "none" }, t0);
        else tl.set(SHX, { x: tox }, t0);
      }
      TRK.push({ t0, t1, P, e: ease, er: rootEase || ease });
    }
    function easeFn(e) {
      var f = e && gsap.parseEase ? gsap.parseEase(e) : null;
      return typeof f === "function" ? f : function(p) {
        return p;
      };
    }
    function poseAt(t) {
      var cur = fullPose2({}), list = TRK.map(function(s, i2) {
        return { s, i: i2 };
      });
      list.sort(function(x, y) {
        return x.s.t0 - y.s.t0 || x.i - y.i;
      });
      for (var i = 0; i < list.length; i++) {
        var sg = list[i].s;
        if (sg.t0 > t + 1e-9) break;
        var p = sg.t1 > sg.t0 ? clamp((t - sg.t0) / (sg.t1 - sg.t0), 0, 1) : 1;
        var kr = p >= 1 ? 1 : easeFn(sg.e)(p), ko = p >= 1 ? 1 : easeFn(sg.er)(p);
        JOINTS.forEach(function(j) {
          var k = j === "root_x" || j === "root_y" ? ko : kr;
          cur[j] += (sg.P[j] - cur[j]) * k;
        });
      }
      return cur;
    }
    function faceAt(t) {
      var d = 1, best = -Infinity;
      FACE.forEach(function(f) {
        if (f.t <= t + 1e-9 && f.t >= best) {
          best = f.t;
          d = f.dir;
        }
      });
      return d;
    }
    function keyRun(tl, keys, t0, t1, ease0) {
      var prev = t0, T = t1 - t0;
      keys.forEach(function(kk, k) {
        var tk = k === keys.length - 1 ? t1 : t0 + (kk.at > 0 ? kk.at : (k + 1) / keys.length) * T;
        var P = fullPose2(kk), ease = kk.ease || ease0 || "sine.inOut";
        if (tk - prev > 1e-6) {
          tl.to(rotEls, { rotation: rotFn(P), duration: tk - prev, ease }, prev);
          tl.to(rootEls, { x: P.root_x, y: P.root_y, duration: tk - prev, ease }, prev);
          track(tl, prev, tk, P, ease);
          prev = tk;
        }
      });
    }
    var rig = { el, name, variant: v, headTop, id, bar: { x: 0, y: BAR_Y * v.scale }, digHit: { x: DIG_HIT[0] * v.scale, y: DIG_HIT[1] * v.scale }, dropEl: DROP ? DROP.el : null, joints: (function() {
      var o = {};
      ROT.forEach(function(j) {
        var a = LAYERS.map(function(n) {
          return L[n][j];
        }).filter(Boolean);
        if (a.length) o[j] = a;
      });
      return o;
    })(), layers: L, setPose: function(tl, poseName, t) {
      var P = fullPose2(poseName);
      t = t || 0;
      tl.set(rotEls, { x: function(i, e) {
        return e._px;
      }, y: function(i, e) {
        return e._py;
      }, rotation: rotFn(P) }, t);
      tl.set(rootEls, { x: P.root_x, y: P.root_y }, t);
      track(tl, t, t, P);
      return rig;
    }, poseTo: function(tl, poseName, t, dur, ease) {
      if (!(dur > 0)) return rig.setPose(tl, poseName, t);
      var P = fullPose2(poseName);
      ease = ease || "power2.inOut";
      tl.to(rotEls, { rotation: rotFn(P), duration: dur, ease }, t);
      tl.to(rootEls, { x: P.root_x, y: P.root_y, duration: dur, ease }, t);
      track(tl, t, t + dur, P, ease);
      return rig;
    }, landFall: function(tl, name2, t, opts) {
      opts = opts || {};
      var F = 1 / 30, end = opts.end == null ? Infinity : opts.end, hit = opts.contact, B = fullPose2(name2);
      var fwd = B.lean > 30, A2 = fullPose2((opts.from || "fall") === "fall" && fwd ? "fall_fwd" : opts.from || "fall");
      var h = opts.bounce == null ? 16 : opts.bounce, down = Math.min(5 * F, (hit - t) * 0.6), tip = Math.min(opts.tip || 4 * F, hit - down - t);
      function up(k2, px) {
        var P2 = {};
        JOINTS.forEach(function(j) {
          P2[j] = B[j] + (/^root/.test(j) ? 0 : (A2[j] - B[j]) * k2);
        });
        P2.root_y -= px;
        return P2;
      }
      function go(P2, a, b, e) {
        b = Math.min(b, end);
        if (b - a < F * 0.5) return;
        tl.to(rotEls, { rotation: rotFn(P2), duration: b - a, ease: e }, a);
        tl.to(rootEls, { x: P2.root_x, y: P2.root_y, duration: b - a, ease: e }, a);
        track(tl, a, b, P2, e);
      }
      go(A2, t, t + tip, "power2.out");
      var n = Math.max(1, Math.round(down / F)), mid = [], dips = false;
      for (var i = 1; i <= n; i++) {
        var k = Math.pow(i / n, 2), P = {}, low = 0;
        JOINTS.forEach(function(j) {
          P[j] = A2[j] + (B[j] - A2[j]) * k;
        });
        var o = fk(P);
        ["l_toe", "r_toe", "l_ankle", "r_ankle", "l_knee", "r_knee"].forEach(function(q) {
          low = Math.max(low, o[q][1] + 10.5);
        });
        if (low > 3) {
          dips = true;
          P.root_y -= low;
        }
        mid.push(P);
      }
      if (dips) mid.forEach(function(P2, i2) {
        go(i2 === n - 1 ? B : P2, hit - down + down * i2 / n, hit - down + down * (i2 + 1) / n, "none");
      });
      else go(B, hit - down, hit, "power2.in");
      if (h > 0) {
        go(up(0.08, h), hit, hit + 3 * F, "power2.out");
        go(B, hit + 3 * F, hit + 6 * F, "power2.in");
        go(up(0.02, h * 0.25), hit + 6 * F, hit + 8 * F, "power2.out");
        go(B, hit + 8 * F, hit + 10 * F, "power2.in");
      }
      return rig;
    }, gait: function(tl, gaitName, t0, t1, beatSec, opts) {
      if (!gaitName || gaitName === "none") return rig;
      var Gt = S.gaits[gaitName];
      var T = t1 - t0;
      if (!(T > 0)) return rig;
      if (Gt && Gt.rope) {
        rig.ropeClimb(tl, t0, t1, opts);
        return rig;
      }
      if (Gt && Gt.reps && Gt.keys && Gt.keys.length) {
        rig.reps(tl, gaitName, t0, t1, { every: (beatSec || 0.6667) / (Gt.cycles_per_beat || 1) });
        return rig;
      }
      if (Gt && Gt.sequence && Gt.keys && Gt.keys.length) {
        keyRun(tl, Gt.keys, t0, t1, Gt.ease);
        return rig;
      }
      if (!Gt || !Gt.keys || !Gt.keys.length) {
        if (S.poses[gaitName]) return rig.poseTo(tl, gaitName, t0, Math.min(0.2, T));
        warn('unknown gait "' + gaitName + '"');
        return rig;
      }
      var K = Gt.keys.length, keys = Gt.keys.map(fullPose2);
      var kd = (beatSec || 0.6667) / ((Gt.cycles_per_beat || 1) * K);
      var n = Math.max(1, Math.round(T / kd)), step = T / n;
      for (var j = 1; j <= n; j++) {
        var idx = ((j - n) % K + K) % K, P = keys[idx];
        var ease = Gt.keys[idx].ease || Gt.ease || "sine.inOut";
        var at = t0 + (j - 1) * step, d = j === n ? t1 - at : step;
        tl.to(rotEls, { rotation: rotFn(P), duration: d, ease }, at);
        tl.to(rootEls, { x: P.root_x, y: P.root_y, duration: d, ease }, at);
        track(tl, at, at + d, P, ease);
      }
      return rig;
    }, reps: function(tl, gaitName, t0, t1, opts) {
      opts = opts || {};
      var Gt = S.gaits[gaitName], out = [], T = t1 - t0, FPS = 30;
      if (!(T > 0)) return out;
      if (!Gt || !Gt.reps || !Gt.keys || !Gt.keys.length) {
        warn('reps: "' + gaitName + '" is not a rep gait');
        if (Gt || S.poses[gaitName]) rig.gait(tl, gaitName, t0, t1, opts.beat);
        return out;
      }
      var K = Gt.keys, ev = typeof Gt.event === "number" && K[Gt.event] ? Gt.event : K.length - 1;
      var fe = K[ev].at > 0 ? K[ev].at : 1, F = T * FPS, a, b;
      if (opts.every_frames !== void 0 && opts.every_frames !== null) {
        var ef = [].concat(opts.every_frames);
        a = Number(ef[0]);
        b = Number(ef[ef.length - 1]);
      } else {
        a = b = (opts.every > 0 ? opts.every : (opts.beat || 0.6667) / (Gt.cycles_per_beat || 1)) * FPS;
      }
      if (!(a > 0)) a = 10;
      if (!(b > 0)) b = a;
      a = Math.max(a, 3);
      b = Math.max(b, 3);
      var n = opts.n > 0 ? Math.floor(opts.n) : Math.max(1, Math.round(2 * F / (a + b)));
      n = Math.max(1, Math.min(n, Math.floor(F / 3)));
      var iv = [], sum = 0, i;
      for (i = 0; i < n; i++) {
        iv.push(n > 1 ? a + (b - a) * i / (n - 1) : F);
        sum += iv[i];
      }
      var B = [t0], c = 0;
      for (i = 1; i < n; i++) {
        c += iv[i - 1] * F / sum;
        B.push(Math.round((t0 + c / FPS) * FPS) / FPS);
      }
      B.push(t1);
      for (i = 0; i < n; i++) {
        var s0 = B[i], E = B[i + 1];
        var te = Math.round((s0 + fe * (E - s0)) * FPS) / FPS;
        if (te > E + 1e-9) te = Math.floor(E * FPS + 1e-6) / FPS;
        if (te <= s0 + 1e-9 && fe > 0) te = Math.min(Math.ceil(s0 * FPS + 1e-6) / FPS, E);
        var prev = s0;
        for (var k = 0; k < K.length; k++) {
          var fq = K[k].at > 0 ? K[k].at : (k + 1) / K.length;
          var tk = k === K.length - 1 ? E : k === ev ? te : fq <= fe ? s0 + fq / fe * (te - s0) : te + (fq - fe) / (1 - fe) * (E - te);
          var P = fullPose2(K[k]), ease = K[k].ease || Gt.ease || "sine.inOut";
          if (tk - prev > 1e-6) {
            tl.to(rotEls, { rotation: rotFn(P), duration: tk - prev, ease }, prev);
            tl.to(rootEls, { x: P.root_x, y: P.root_y, duration: tk - prev, ease }, prev);
          } else {
            tl.set(rotEls, { rotation: rotFn(P) }, tk);
            tl.set(rootEls, { x: P.root_x, y: P.root_y }, tk);
          }
          track(tl, prev, Math.max(tk, prev), P, ease);
          prev = Math.max(tk, prev);
        }
        out.push(te);
      }
      return out;
    }, letGo: function(tl, t, opts) {
      opts = opts || {};
      var F = 1 / 30, d1 = (opts.land > 0 ? opts.land : 6) * F, d2 = (opts.settle >= 0 ? opts.settle : 2) * F;
      var A2 = fullPose2(S.poses.drop_land ? "drop_land" : "idle"), Bp = fullPose2(S.poses.land ? "land" : "kneel");
      tl.to(rotEls, { rotation: rotFn(A2), duration: d1, ease: "power1.in" }, t);
      tl.to(rootEls, { x: A2.root_x, y: A2.root_y, duration: d1, ease: "power2.in" }, t);
      track(tl, t, t + d1, A2, "power1.in", "power2.in");
      if (d2 > 0) {
        tl.to(rotEls, { rotation: rotFn(Bp), duration: d2, ease: "power2.out" }, t + d1);
        tl.to(rootEls, { x: Bp.root_x, y: Bp.root_y, duration: d2, ease: "power2.out" }, t + d1);
        track(tl, t + d1, t + d1 + d2, Bp, "power2.out");
      }
    }, dropTool: function(tl, t, opts) {
      opts = opts || {};
      var nm = opts.tool ? ACC_ALIASES[opts.tool] || opts.tool : null;
      if (!nm) {
        for (var q = 0; q < HELD_TOOLS.length; q++) if (HELD[HELD_TOOLS[q]] && acc[HELD_TOOLS[q]] && acc[HELD_TOOLS[q]].current !== "off") {
          nm = HELD_TOOLS[q];
          break;
        }
      }
      var H2 = nm && HELD[nm];
      if (!H2) {
        warn(name + ": dropTool has no held tool" + (nm ? ' "' + nm + '"' : ""));
        return;
      }
      if (opts.parent) rig.detachDrop(opts.parent, opts.x, opts.y, opts.scale);
      var F = 1 / 30, P = poseAt(t), o = fk(P, { arms: v.arms, arm_near: v.arm_near });
      var hx = o.r_hand[0], hy = o.r_hand[1], ang = P.lean + P.torso + P.r_sh + P.r_el + (P.r_wr || 0);
      var R = TOOL_REST[nm], sd2 = opts.side === "back" || opts.side === -1 ? -1 : 1;
      var fx = sd2 * (opts.dx >= 0 ? opts.dx : R.dist) + R.ox, fy = R.oy;
      var fr = R.rot + 360 * Math.round((ang - R.rot) / 360);
      var fd = (opts.frames > 0 ? opts.frames : clamp(Math.round(4 + Math.max(0, fy - hy) / 40), 5, 12)) * F;
      var dir = opts.face !== void 0 ? opts.face < 0 ? -1 : 1 : faceAt(t);
      tl.set(DROP.flip, { scaleX: dir }, t);
      tl.set(H2.drop, { x: hx, y: hy, rotation: ang, opacity: 1 }, t);
      tl.set(H2.wrap, { opacity: 0 }, t);
      tl.to(H2.drop, { x: fx, duration: fd, ease: "power1.out" }, t);
      tl.to(H2.drop, { rotation: fr, duration: fd, ease: "power1.in" }, t);
      tl.to(H2.drop, { y: fy, duration: fd, ease: "power2.in" }, t);
      tl.to(H2.drop, { y: fy - 5, duration: 2 * F, ease: "power1.out" }, t + fd);
      tl.to(H2.drop, { y: fy, duration: 2 * F, ease: "power1.in" }, t + fd + 2 * F);
    }, detachDrop: function(parent, x, y, scale) {
      if (!DROP || !parent) return rig;
      parent.appendChild(DROP.el);
      DROP.el.setAttribute("transform", "translate(" + (x || 0) + " " + (y || 0) + ")" + (scale && scale !== 1 ? " scale(" + scale + ")" : ""));
      return rig;
    }, poseAt: function(t) {
      return poseAt(t);
    }, ropeClimb: function(tl, t0, t1, opts) {
      opts = opts || {};
      var F = 30, T = t1 - t0, span = opts.span > 0 ? opts.span : T, rise = Number(opts.rise) || 0, D = Math.abs(rise), ez = easeFn(opts.ease);
      if (D < 8) return rig.poseTo(tl, "rope_climb", t0, Math.min(0.2, T));
      var n = opts.grips > 0 ? Math.round(opts.grips) : clamp(Math.round(span * 3), Math.ceil(D / 120), Math.max(1, Math.floor(D / 45)));
      var St = D / Math.max(1, n), N = Math.max(1, Math.round(T * F)), sc2 = v.scale || 1;
      for (var i = 0; i < N; i++) {
        var a = t0 + i * T / N, b = i === N - 1 ? t1 : t0 + (i + 1) * T / N;
        var P = fullPose2(ropePose(rise * ez(clamp((b - t0) / span, 0, 1)) / sc2, St / sc2, v.arms, v.arm_near));
        tl.to(rotEls, { rotation: rotFn(P), duration: b - a, ease: "none" }, a);
        tl.to(rootEls, { x: P.root_x, y: P.root_y, duration: b - a, ease: "none" }, a);
        track(tl, a, b, P, "none");
      }
      return rig;
    }, breathe: function(tl, t0, t1, beatSec) {
      var T = t1 - t0;
      if (!(T > 0)) return rig;
      var per = 2 * (beatSec || 0.6667), n = Math.max(1, Math.round(T / per)), c = T / n;
      for (var i = 0; i < n; i++) {
        var s = t0 + i * c;
        tl.to(breathEls, { y: -2.6, duration: c / 2, ease: "sine.inOut" }, s);
        tl.to(breathEls, { y: 0, duration: c / 2, ease: "sine.inOut" }, s + c / 2);
        tl.to(nodEls, { rotation: -2.2, duration: c / 2, ease: "sine.inOut" }, s);
        tl.to(nodEls, { rotation: 0, duration: c / 2, ease: "sine.inOut" }, s + c / 2);
      }
      if (v.flicker) rig.flicker(tl, t0, t1);
      return rig;
    }, flicker: function(tl, t0, t1) {
      var rnd = mulberry(hash(name + ":" + Math.round(t0 * 30)));
      var step = 2 / 30;
      for (var t = t0; t < t1 - 1e-6; t += step) {
        var r = rnd();
        var o = r < 0.14 ? 0.25 + r * 2 : r < 0.3 ? 0.7 : 1;
        tl.set(flick, { opacity: o }, t);
      }
      tl.set(flick, { opacity: 1 }, t1);
      return rig;
    }, face: function(tl, dir, t, dur) {
      dir = dir < 0 ? -1 : 1;
      dur = dur === void 0 || dur === null ? 0.1 : dur;
      FACE.push({ t, dir });
      var targets = [flip].concat(cfEls);
      if (dur <= 0) tl.set(targets, { scaleX: dir }, t);
      else tl.to(targets, { scaleX: dir, duration: dur, ease: "power1.inOut" }, t);
      return rig;
    }, glow: function(tl, t, dur, level) {
      if (!halos.length) return rig;
      var o = clamp(level, 0, 1) * 0.95;
      if (!(dur > 0)) tl.set(halos, { opacity: o }, t);
      else tl.to(halos, { opacity: o, duration: dur, ease: "sine.inOut" }, t);
      return rig;
    }, accessory: function(tl, accName, state, t, dur, opts) {
      if (DIALS[accName]) {
        if (!RG) {
          warn(name + ': "' + accName + '" needs a ring head');
          return rig;
        }
        DIALS[accName](tl, state, t, dur, opts);
        return rig;
      }
      if (ACC_ALIASES[accName]) accName = ACC_ALIASES[accName];
      var A2 = acc[accName];
      if (!A2) {
        warn(name + ' has no accessory "' + accName + '"');
        return rig;
      }
      if (accName === "screen") {
        if (state === "on") state = "idle";
        if (state === "buzzing") state = "buzz";
        if (state === "buzz") {
          var bn = Math.max(4, Math.round((dur > 0 ? dur : 20 / 30) * 30));
          for (var bi = 0; bi < bn; bi++) tl.set(flick, { x: (bi % 2 ? -1 : 1) * (bi % 4 < 2 ? 5 : 3), rotation: bi % 2 ? -0.7 : 0.7, svgOrigin: "0 0" }, t + bi / 30);
          tl.set(flick, { x: 0, rotation: 0 }, t + bn / 30);
        }
        dur = 0;
      }
      dur = dur === void 0 || dur === null ? 0.1 : dur;
      var on = state && state !== "off" ? A2.states[state] || [] : [];
      if (state && state !== "off" && !on.length) {
        warn('accessory "' + accName + '" has no state "' + state + '"');
        return rig;
      }
      var off = A2.all.filter(function(g) {
        return on.indexOf(g) < 0;
      });
      if (dur > 0) {
        if (on.length) tl.to(on, { opacity: 1, duration: dur, ease: "none" }, t);
        if (off.length) tl.to(off, { opacity: 0, duration: dur, ease: "none" }, t);
      } else {
        if (on.length) tl.set(on, { opacity: 1 }, t);
        if (off.length) tl.set(off, { opacity: 0 }, t);
      }
      A2.current = state;
      return rig;
    }, accessories: function() {
      var o = {};
      for (var k in acc) o[k] = Object.keys(acc[k].states);
      if (RG) {
        o.ring_fill = ["0..100"];
        o.ring_stroke = Object.keys(RING_STAGES).concat(["<px>"]);
      }
      return o;
    }, ringState: function() {
      return RG ? { fill: RG.fill, width: RG.w } : null;
    }, ring: function(tl, expr, t, dur, amount) {
      if (!RG) {
        warn(name + ": rig.ring() needs a ring head");
        return rig;
      }
      var F = 1 / 30, d;
      switch (expr) {
        case "pulse":
          d = dur > 0 ? dur : 6 * F;
          var s = amount > 0 ? amount : 1.06;
          tl.to(RG.pulse, { scaleX: s, scaleY: s, duration: d / 2, ease: "sine.out" }, t);
          tl.to(RG.pulse, { scaleX: 1, scaleY: 1, duration: d / 2, ease: "sine.in" }, t + d / 2);
          break;
        case "flicker":
          d = dur > 0 ? dur : 6 * F;
          var lo = amount >= 0 && amount < 1 ? amount : 0.4, k = 0;
          for (var tt = t; tt < t + d - 1e-6; tt += 2 * F, k++) tl.set(RG.flick, { opacity: k % 2 ? 1 : lo }, tt);
          tl.set(RG.flick, { opacity: 1 }, t + d);
          break;
        case "spin":
          d = dur > 0 ? dur : 12 * F;
          tl.to(RG.spin, { scaleX: -1, duration: d / 2, ease: "sine.inOut" }, t);
          tl.to(RG.spin, { scaleX: 1, duration: d / 2, ease: "sine.inOut" }, t + d / 2);
          break;
        case "tilt":
          d = dur > 0 ? dur : 20 * F;
          var a = typeof amount === "number" ? amount : 15, io = Math.min(3 * F, d / 2);
          tl.to(RG.tilt, { rotation: a, duration: io, ease: "power2.out" }, t);
          tl.to(RG.tilt, { rotation: 0, duration: io, ease: "power2.inOut" }, t + d - io);
          break;
        case "dim":
        case "undim":
          d = dur > 0 ? dur : 6 * F;
          tl.to(RG.dim, { opacity: expr === "undim" ? 1 : amount >= 0 ? amount : 0.5, duration: d, ease: "sine.inOut" }, t);
          break;
        case "ping":
          tl.set(RG.flash, { opacity: amount > 0 ? amount : 0.6 }, t);
          tl.set(RG.flash, { opacity: 0 }, t + (dur > 0 ? dur : F));
          break;
        default:
          warn('unknown ring expression "' + expr + '"');
      }
      return rig;
    } };
    return rig;
  }
  var ACC_NAMES = ["hood", "headphones", "chain", "sunglasses", "glasses", "cap", "scarf", "backpack", "tie", "cape", "horns", "ponytail", "tail", "pencil", "button", "card", "leash", "shackles", "phone_glow", "helmet_lamp", "pickaxe", "hours_jar", "jar", "coin", "long_arm", "screen", "screen_torso", "ring_scar", "barbell"];
  var DIAL_NAMES = ["ring_fill", "ring_stroke"];
  var EYES = ["none", "dots", "visor", "glowing"], ROLES = ["hero", "rival", "villain", "ally", "extra", "crowd"];
  var KNOWN_FIELDS = Object.keys(DEFAULTS).concat(["extends", "torso", "note", "notes"]);
  function lint(name, overrides) {
    var out = [];
    if (!S.variants[name]) {
      out.push('unknown variant "' + name + '"');
      return out;
    }
    var cur = name, guard = 0, raw = [];
    while (cur && guard++ < 10) {
      var d = S.variants[cur];
      if (!d) {
        out.push(name + ': extends unknown variant "' + cur + '"');
        break;
      }
      raw.push(d);
      cur = d.extends;
    }
    if (overrides) raw.push(overrides);
    raw.forEach(function(d2) {
      for (var k in d2) {
        if (k.charAt(0) === "_") continue;
        if (KNOWN_FIELDS.indexOf(k) < 0 && ["accessories_add", "accessories_remove"].indexOf(k) < 0) out.push(name + ': unknown field "' + k + '"');
      }
    });
    var v = resolveVariant(name, overrides);
    if (v.creature && v.creature !== "leech") out.push(name + ': unknown creature "' + v.creature + '"');
    if (v.creature === "leech" && v.icon && v.icon !== "none" && !LICONS[v.icon]) out.push(name + ': unknown leech icon "' + v.icon + '" (' + Object.keys(LICONS).join(", ") + ")");
    if (!HEADS[v.head]) out.push(name + ': unknown head "' + v.head + '"');
    if (EYES.indexOf(v.eyes) < 0) out.push(name + ': unknown eyes "' + v.eyes + '"');
    if (["line", "slab", "phone"].indexOf(v.torso_shape) < 0) out.push(name + ': unknown torso_shape "' + v.torso_shape + '"');
    if (ROLES.indexOf(v.role) < 0) out.push(name + ': unknown role "' + v.role + '"');
    if (v.head !== "ring" && raw.some(function(d2) {
      return d2.ring_fill !== void 0;
    })) out.push(name + ": ring_fill set but head is not a ring");
    if (typeof v.ring === "string" && !RING_STAGES[v.ring.toLowerCase()]) out.push(name + ': unknown ring stage "' + v.ring + '"');
    var ST = { headphones: ["on", "neck", "off"], phone_glow: ["on", "dark", "off"], helmet_lamp: ["on", "dark", "off"], screen: ["idle", "buzz", "bright", "cracked", "off"], screen_torso: ["on", "off"], ring_scar: ["notch", "mended", "off"] };
    v.accessories.forEach(function(a) {
      if (ACC_NAMES.indexOf(a.name) < 0) out.push(name + ': unknown accessory "' + a.name + '"');
      else if (a.state && (ST[a.name] || ["on", "off"]).indexOf(a.state) < 0) out.push(name + ': accessory "' + a.name + '" has no state "' + a.state + '"');
      if (a.name === "ring_scar" && v.head !== "ring") out.push(name + ": ring_scar needs a ring head");
    });
    return out;
  }
  var P3Rig = { version: "1.3.1", SKELETON: SK, JOINTS, DEFAULTS, load, create, fk, leechPoses: Object.keys(LPOSES), leechIcons: Object.keys(LICONS), ropePose, ik2, resolveVariant: function(n, o) {
    return resolveVariant(n, o);
  }, lint, fullPose, poseNames: function() {
    return Object.keys(S.poses);
  }, gaitNames: function() {
    return Object.keys(S.gaits);
  }, variantNames: function() {
    return Object.keys(S.variants);
  }, headShapes: Object.keys(HEADS), headAliases: HEAD_ALIASES, eyeAliases: EYE_ALIASES, accessoryAliases: ACC_ALIASES, accessoryNames: ACC_NAMES, dialNames: DIAL_NAMES, ringStages: RING_STAGES, ringWidth, BAR_Y, DIG_HIT: { x: DIG_HIT[0], y: DIG_HIT[1] }, BARBELL_R, heldTools: HELD_TOOLS, repGaits: function() {
    return Object.keys(S.gaits).filter(function(k) {
      return S.gaits[k].reps;
    });
  } };
  G.P3Rig = P3Rig;
})();
