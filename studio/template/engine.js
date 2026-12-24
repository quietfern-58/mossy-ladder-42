(function() {
  "use strict";
  var D = window.P3_DATA;
  var S = D.sheet;
  var T = D.timing;
  var FPS = 30, W = 1080, H = 1920;
  var NS = "http://www.w3.org/2000/svg";
  var EPS = 0.02 / FPS;
  var tl = gsap.timeline({ paused: true });
  var warnings = [];
  window.P3_WARNINGS = warnings;
  function frameExact(bar, at) {
    return T.offset + (bar - 1) * T.barFrames + ((at == null ? 1 : at) - 1) * T.beatFrames;
  }
  function frameOf(bar, at) {
    return Math.round(frameExact(bar, at));
  }
  function tf(frame) {
    return Math.max(0, frame / FPS - EPS);
  }
  function tOf(bar, at) {
    return tf(frameOf(bar, at));
  }
  var beatSec = T.beatFrames / FPS;
  var TOTAL = T.totalFrames / FPS;
  var LAST = tf(T.totalFrames - 1);
  var rng = window.P3Set && P3Set.rng ? P3Set.rng(1234567) : mulberry(1234567);
  function mulberry(a2) {
    return function() {
      a2 |= 0;
      a2 = a2 + 1831565813 | 0;
      var t = Math.imul(a2 ^ a2 >>> 15, 1 | a2);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function div(cls, parent, style) {
    var d = document.createElement("div");
    if (cls) d.className = cls;
    if (style) d.setAttribute("style", style);
    if (parent) parent.appendChild(d);
    return d;
  }
  function seedOf(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function clamp(v, a2, b) {
    return Math.max(a2, Math.min(b, v));
  }
  var set = S.set || {};
  var world = set.world || D.catalog && D.catalog.presets && D.catalog.presets[set.preset] && D.catalog.presets[set.preset].world || [W, H];
  var worldSvg = document.getElementById("world");
  worldSvg.setAttribute("width", world[0]);
  worldSvg.setAttribute("height", world[1]);
  worldSvg.setAttribute("viewBox", "0 0 " + world[0] + " " + world[1]);
  var L = { propsBack: document.getElementById("props-back"), chars: document.getElementById("chars"), propsFront: document.getElementById("props-front"), fx: document.getElementById("fx-layer"), labels: document.getElementById("labels") };
  var cam0 = set.camera || {};
  var cam = { x: cam0.x != null ? cam0.x : world[0] / 2, y: cam0.y != null ? cam0.y : world[1] / 2, zoom: cam0.zoom || 1 };
  var CAM0 = { x: cam.x, y: cam.y, zoom: cam.zoom };
  var camPan = document.getElementById("cam-pan");
  var camZoom = document.getElementById("cam-zoom");
  var camPush = document.getElementById("cam-push");
  var camDrift = document.getElementById("cam-drift");
  var camShake = document.getElementById("cam-shake");
  tl.set(camPush, { transformOrigin: "540px 960px", scale: 1 }, 0);
  tl.set(camDrift, { transformOrigin: "540px 960px", scale: 1, x: 0, y: 0 }, 0);
  tl.set(camShake, { x: 0, y: 0 }, 0);
  var setHandles = {}, parallax = null, lightHandles = null;
  try {
    if (window.P3Set) {
      if (P3Set.load) P3Set.load(D.catalog || {});
      P3Set.buildBackground(document.getElementById("bg"), set);
      parallax = P3Set.buildParallax(document.getElementById("far"), document.getElementById("mid"), set);
      lightHandles = P3Set.buildLights(document.getElementById("lights"), set);
      if (P3Set.setLightsCamera) P3Set.setLightsCamera(lightHandles, cam.x, cam.y, cam.zoom);
      if (P3Set.ambient) P3Set.ambient(tl, lightHandles, 0, TOTAL, "ambient-" + (S.id || ""));
    }
  } catch (e) {
    warnings.push("set kit: " + e.message);
  }
  var parallaxLayers = [];
  function pxPos(p, cx, cy) {
    if (P3Set.parallaxPos) {
      var r = P3Set.parallaxPos(p, cx, cy);
      if (r) return r;
    }
    var f = p.factor == null ? 0.5 : p.factor;
    return { x: -(cx - 540) * f, y: -(cy - 960) * f };
  }
  if (parallax) ["far", "mid"].forEach(function(k) {
    if (parallax[k] && parallax[k].el) {
      parallaxLayers.push(parallax[k]);
      var q = pxPos(parallax[k], cam.x, cam.y);
      tl.set(parallax[k].el, { x: q.x, y: q.y }, 0);
    }
  });
  function parallaxTo(cx, cy, t, dur2, ease2) {
    parallaxLayers.forEach(function(p) {
      var q = pxPos(p, cx, cy);
      if (dur2 <= 0) tl.set(p.el, { x: q.x, y: q.y }, t);
      else tl.to(p.el, { x: q.x, y: q.y, ease: ease2, duration: dur2 }, t);
    });
  }
  var panEls = [camPan], zoomEls = [camZoom];
  if (lightHandles && lightHandles.camPan) panEls.push(lightHandles.camPan);
  if (lightHandles && lightHandles.camZoom) zoomEls.push(lightHandles.camZoom);
  tl.set(panEls, { x: 540 - cam.x, y: 960 - cam.y }, 0);
  tl.set(zoomEls, { transformOrigin: "540px 960px", scale: cam.zoom }, 0);
  var HUD = S.hud || {};
  var lanes = (set.lanes || []).map(function(ln, i, arr) {
    var laneH = (set.lane_h || (arr.length > 2 ? 0.17 : 0.3)) * H, top = (set.top != null ? set.top : 0.15) * H;
    var y = ln.y != null ? ln.y : Math.round(top + (i + 1) * laneH);
    return Object.assign({}, ln, { y, h: laneH, i });
  });
  var hudLabelled = {};
  (HUD.scoreboard && HUD.scoreboard.columns || []).forEach(function(c) {
    if (c.who) hudLabelled[c.who] = true;
  });
  lanes.forEach(function(ln) {
    if (ln.who && ln.tag) hudLabelled[ln.who] = true;
  });
  S.props = (S.props || []).slice();
  lanes.forEach(function(ln) {
    S.props.push({ id: "_lane_" + ln.id, type: "path", x: world[0] / 2, y: ln.y, w: world[0] + 200 });
    if (ln.goal) {
      var rw = { crystals: "orb", diamonds: "orb", orb: "orb", coins: "coin_stack", coin: "coin_stack", door: "door", exit: "door", key: "orb" }[ln.goal.reward] || ln.goal.type || "orb";
      S.props.push({ id: "_goal_" + ln.id, type: rw, x: ln.goal.x, y: ln.y, w: ln.goal.w || 90, glow: true, color: ln.goal.color, hidden: !!ln.goal.visible_from, _visibleFrom: ln.goal.visible_from });
    }
  });
  function parseBB(v) {
    if (v == null) return null;
    var m = String(v).split(":");
    return { bar: +m[0], at: m.length > 1 ? +m[1] : 1 };
  }
  try {
    if (window.P3Rig && P3Rig.load) P3Rig.load({ poses: D.poses, gaits: D.gaits, variants: D.variants });
  } catch (e) {
    warnings.push("rig load: " + e.message);
  }
  var ents = {};
  function trackPos(ent, t) {
    var x = ent.x0, y = ent.y0;
    for (var i = 0; i < ent.moves.length; i++) {
      var m = ent.moves[i];
      if (t >= m.t1) {
        x = m.x1;
        y = m.y1;
      } else if (t > m.t0) {
        var p = (t - m.t0) / (m.t1 - m.t0);
        x = m.xs + (m.x1 - m.xs) * p;
        y = m.ys + (m.y1 - m.ys) * p;
      }
    }
    return { x, y };
  }
  L.fxBack = el("g", { id: "fx-back" });
  L.chars.parentNode.insertBefore(L.fxBack, L.chars);
  (S.cast || []).forEach(function(c) {
    var g = el("g", { "class": "char", id: "char-" + c.id }, L.chars);
    var flip = el("g", { "class": "flip" }, g);
    var sc = el("g", { "class": "scale" }, flip);
    var rig = null;
    try {
      rig = P3Rig.create(c.variant, c.style || {});
      sc.appendChild(rig.el);
    } catch (e) {
      warnings.push("rig " + c.id + ": " + e.message);
      el("circle", { cx: 0, cy: -150, r: 40, fill: "#fff" }, sc);
    }
    var s = c.scale || 1;
    var ent = { kind: "char", id: c.id, el: g, flip, rig, x0: c.x, y0: c.y, scale: s, moves: [], facing: c.facing || 1, headTop: rig && rig.headTop || -320, segments: [], hidden: !!c.hidden, pose: c.pose || "idle" };
    tl.set(g, { x: c.x, y: c.y, opacity: c.hidden ? 0 : 1 }, 0);
    tl.set(flip, { svgOrigin: "0 0", scaleX: ent.facing }, 0);
    tl.set(sc, { svgOrigin: "0 0", scale: s }, 0);
    if (rig && rig.noMirror && rig.noMirror.length) tl.set(rig.noMirror, { scaleX: ent.facing }, 0);
    if (rig) {
      try {
        rig.setPose(tl, ent.pose, 0);
      } catch (e) {
        warnings.push("pose " + c.id + ": " + e.message);
      }
    }
    ent.labelRoot = div("p3-label", L.labels);
    ent.labelInner = div("p3-label-inner", ent.labelRoot);
    ent.labelInner.style.top = "-60px";
    tl.set(ent.labelRoot, { x: c.x, y: c.y, opacity: c.hidden ? 0 : 1 }, 0);
    ent.labelEls = [];
    if (c.label && !hudLabelled[c.id]) {
      var lt = div("p3-label-text", ent.labelInner);
      lt.textContent = c.label;
      lt.style.position = "absolute";
      lt.style.bottom = "0";
      tl.set(lt, { opacity: 1 }, 0);
      ent.labelEls.push(lt);
      ent.label = lt;
    }
    ents[c.id] = ent;
  });
  (S.props || []).forEach(function(p) {
    var made = null;
    if (D.channelProps && D.channelProps[p.type]) made = svgProp(D.channelProps[p.type], p);
    else {
      try {
        made = P3Set.createProp(p);
      } catch (e) {
        warnings.push("prop " + p.id + ": " + e.message);
      }
    }
    var layer = p.z && p.z > 0 ? L.propsFront : L.propsBack;
    var g = el("g", { "class": "prop", id: "prop-" + p.id }, layer);
    var inner = el("g", { "class": "prop-inner" }, g);
    if (made && made.el) inner.appendChild(made.el);
    else el("rect", { x: -(p.w || 100) / 2, y: -(p.h || 100), width: p.w || 100, height: p.h || 100, fill: "#2a3240" }, inner);
    var ent = { kind: "prop", id: p.id, el: g, inner, made, x0: p.x, y0: p.y, moves: [], scale: p.scale || 1, top: made && made.top != null ? made.top : -(p.h || 100), h: made && made.h || p.h || 100, hidden: !!p.hidden, spec: p };
    tl.set(g, { x: p.x, y: p.y, opacity: p.hidden ? 0 : 1 }, 0);
    tl.set(inner, { y: 0, scale: ent.scale, rotation: 0, transformOrigin: "50% 100%" }, 0);
    ents[p.id] = ent;
  });
  function svgProp(svgText, p) {
    var doc = new DOMParser().parseFromString(svgText, "image/svg+xml");
    var src = doc.documentElement;
    var vb = (src.getAttribute("viewBox") || "").split(/[\s,]+/).map(Number);
    var vw = vb.length === 4 ? vb[2] : parseFloat(src.getAttribute("width")) || 100;
    var vh = vb.length === 4 ? vb[3] : parseFloat(src.getAttribute("height")) || 100;
    var vx = vb.length === 4 ? vb[0] : 0, vy = vb.length === 4 ? vb[1] : 0;
    var k = p.w ? p.w / vw : p.h ? p.h / vh : 1;
    var g = el("g", {});
    el("defs", {}, g);
    var bodyG = el("g", {}, g), fragG = el("g", { style: "opacity:0" }, g), hw = vw * k / 2, hh = vh * k;
    var inner = el("g", { transform: "translate(" + -vw * k / 2 + "," + -vh * k + ") scale(" + k + ") translate(" + -vx + "," + -vy + ")" }, bodyG);
    for (var i = 0; i < src.childNodes.length; i++) inner.appendChild(document.importNode(src.childNodes[i], true));
    var pc = p.color || "#5A6478", U = window.P3Set && P3Set.util;
    return { el: g, top: -vh * k, w: vw * k, h: vh * k, id: p.id, type: p.type, spec: p, scale: 1, outline: [[-hw, 0], [-hw, -hh], [hw, -hh], [hw, 0]], colors: { top: pc, rim: "#C9D3E6", side: U ? U.darken(pc, 0.4) : pc, line: "#0B1020" }, pieces: { body: bodyG, frags: fragG } };
  }
  function anchorOf(where, t, part) {
    if (Array.isArray(where)) return { x: where[0], y: where[1] };
    var e = ents[where];
    if (!e) {
      return { x: cam.x, y: cam.y };
    }
    var p = trackPos(e, t);
    if (e.kind === "char") return { x: p.x, y: p.y + (part === "head" ? e.headTop * e.scale : -150 * e.scale) };
    return { x: p.x, y: p.y + e.top * 0.5 };
  }
  var acts = [];
  var sec = T.sections;
  (S.bars || []).forEach(function(b) {
    if (b.hit) {
      var h = Object.assign({ act: "hit", at: 1 }, b.hit);
      h._bar = b.bar;
      acts.push(h);
    }
    (b.do || []).forEach(function(a2) {
      var c = Object.assign({}, a2);
      c._bar = b.bar;
      acts.push(c);
    });
  });
  function blowDir(a2, id) {
    if (a2.dir != null) return a2.dir < 0 ? -1 : 1;
    var s = Array.isArray(a2.from) ? a2.from[0] : ents[a2.from] ? trackPos(ents[a2.from], a2._t || tf(frameOf(a2._bar, a2.at == null ? 1 : a2.at))).x : null;
    var e = ents[id];
    if (s == null || !e) return 1;
    return trackPos(e, a2._t || tf(frameOf(a2._bar, a2.at == null ? 1 : a2.at))).x < s ? -1 : 1;
  }
  acts.slice().forEach(function(a2) {
    if (a2.act !== "hit" || a2.kind !== "knock" || !ents[a2.target]) return;
    var at = a2.at == null ? 1 : a2.at, m = { act: "move", who: a2.target, at, _bar: a2._bar, beats: a2.beats || 0.5, ease: "power3.out", _knock: a2 };
    if (a2.to) m.to = a2.to;
    else m.by = null;
    acts.push(m);
    if (ents[a2.target].kind === "char" && a2.pose !== null) acts.push({ act: "pose", who: a2.target, pose: a2.pose || (a2.land ? "fall" : "shoved"), land: a2.land, bounce: a2.bounce, dust: false, at, beats: 0.12, _bar: a2._bar });
  });
  var extra = [], elimAt = {}, slips = [];
  acts.forEach(function(a2) {
    var bf = function(at) {
      return { _bar: a2._bar, at };
    };
    if (a2.act === "eliminate") {
      var st2 = a2.style || "drop_walk_off", at0 = a2.at == null ? 1 : a2.at;
      var exitBeats = (a2.exit_frames || 40) / T.beatFrames;
      elimAt[a2.who] = Math.min(elimAt[a2.who] == null ? Infinity : elimAt[a2.who], frameExact(a2._bar, at0));
      if (st2 === "drop_walk_off") {
        extra.push(Object.assign(bf(at0), { act: "_letgo", who: a2.who, leave: a2.leave }));
        var dir = a2.exit_dir || 1;
        extra.push(Object.assign(bf(at0 + 0.5), { act: "face", who: a2.who, dir }));
        extra.push(Object.assign(bf(at0 + 0.6), { act: "move", who: a2.who, by: [dir * (a2.exit_dx || 900), 0], beats: exitBeats, gait: D.gaits && D.gaits.walk_slumped ? "walk_slumped" : "walk" }));
      } else if (st2 === "collapse" || st2 === "bury") {
        extra.push(Object.assign(bf(at0), { act: "pose", who: a2.who, pose: "fall", beats: 0.3 }));
        extra.push(Object.assign(bf(at0 + 0.5), { act: "pose", who: a2.who, pose: "lie", beats: 0.4 }));
        if (st2 === "bury") {
          extra.push(Object.assign(bf(at0 + 0.6), { act: "fx", kind: "dust", where: a2.who }));
          extra.push(Object.assign(bf(at0 + 0.8), { act: "move", who: a2.who, by: [0, 60], beats: exitBeats }));
        }
      } else if (st2 === "drown") {
        extra.push(Object.assign(bf(at0), { act: "pose", who: a2.who, pose: "slump", beats: 0.3 }));
        extra.push(Object.assign(bf(at0 + 0.3), { act: "move", who: a2.who, by: [0, 220], beats: exitBeats }));
        extra.push(Object.assign(bf(at0 + 0.3), { act: "_fadeout", who: a2.who, beats: exitBeats }));
      }
    } else if (a2.act === "slip") {
      var sb = a2.beats || 4, sa = a2.at == null ? 1 : a2.at;
      slips.push({ who: a2.who, f0: frameExact(a2._bar, sa), f1: frameExact(a2._bar, sa) + sb * T.beatFrames });
      extra.push(Object.assign(bf(sa), { act: "_letgo", who: a2.who }));
      extra.push(Object.assign(bf(sa + 0.3), { act: "pose", who: a2.who, pose: "fall", beats: 0.3 }));
      extra.push(Object.assign(bf(sa + Math.max(1, sb - 1.5)), { act: "pose", who: a2.who, pose: D.poses && D.poses.climb_back ? "climb_back" : "kneel", beats: 0.5 }));
      extra.push(Object.assign(bf(sa + Math.max(1.5, sb - 0.5)), { act: "pose", who: a2.who, pose: "idle", beats: 0.4 }));
    }
  });
  lanes.forEach(function(ln) {
    if (ln.goal && ln.goal.visible_from) {
      var bb = parseBB(ln.goal.visible_from);
      extra.push({ _bar: bb.bar, at: bb.at, act: "spawn", id: "_goal_" + ln.id, fx: "materialize" });
    }
  });
  acts = acts.concat(extra);
  acts.forEach(function(a2, i) {
    a2._i = i;
    a2._frame = frameOf(a2._bar, a2.at == null ? 1 : a2.at);
    a2._t = tf(a2._frame);
    a2._dur = (a2.beats != null ? a2.beats : 0) * beatSec;
  });
  acts.sort(function(a2, b) {
    return a2._t - b._t || a2._i - b._i;
  });
  var moveActs = acts.filter(function(a2) {
    return a2.act === "move" && ents[a2.who];
  });
  var byWho = {};
  moveActs.forEach(function(a2) {
    (byWho[a2.who] = byWho[a2.who] || []).push(a2);
  });
  var latches = {};
  acts.forEach(function(a2) {
    if (a2.act === "latch" && ents[a2.who] && ents[a2.on]) (latches[a2.who] = latches[a2.who] || []).push(a2);
  });
  Object.keys(byWho).sort(function(p, q) {
    return (latches[p] ? 1 : 0) - (latches[q] ? 1 : 0);
  }).forEach(function(id) {
    var list = byWho[id], ent = ents[id];
    for (var i = 0; i < list.length; i++) {
      var a2 = list[i], n2 = list[i + 1];
      while (latches[id] && latches[id].length && latches[id][0]._t < a2._t) doLatch(latches[id].shift());
      var t0 = a2._t, t1 = a2._t + Math.max(a2._dur, 1 / FPS);
      if (n2 && n2._t < t1) t1 = n2._t;
      var from = trackPos(ent, t0);
      if (a2._knock && !a2.to) a2.by = [blowDir(a2._knock, id) * (a2._knock.dist || 140), 0];
      if (!a2.to && a2.by) a2.to = [from.x + a2.by[0], from.y + a2.by[1]];
      if (!a2.to) continue;
      var gait = a2.gait || "none";
      if (gait !== "none" && D.gaits && !D.gaits[gait] && !(ent.rig && ent.rig.creature) && !/^(walk|run|climb|push)$/.test(gait)) {
        warnings.push("unknown gait " + gait + ", using walk");
        gait = "walk";
      }
      var ease2 = a2.ease || (gait === "none" ? a2.land ? "power2.in" : "power2.inOut" : "none");
      ent.moves.push({ t0, t1, xs: from.x, ys: from.y, x1: a2.to[0], y1: a2.to[1], ease: ease2 });
      var targets = [ent.el];
      if (ent.labelRoot) targets.push(ent.labelRoot);
      targets.forEach(function(tg) {
        tl.fromTo(tg, { x: from.x, y: from.y }, { x: a2.to[0], y: a2.to[1], duration: t1 - t0, ease: ease2, immediateRender: false }, t0);
      });
      if (ent.kind === "char" && gait !== "none") ent.segments.push({ type: "gait", name: gait, t0, t1, opts: { rise: (from.y - a2.to[1]) / ent.scale, ease: ease2, span: t1 - t0, grips: a2.grips } });
      if (ent.kind === "char" && gait === "none" && (a2.pose || a2.land)) ent.segments.push(a2.land ? landSeg(ent, a2, t0, t1) : { type: "pose", name: a2.pose, t0, t1: t0 + 0.2 });
    }
  });
  function doLatch(a2) {
    var e = ents[a2.who], h = ents[a2.on], t0 = a2._t, d = Math.max(a2._dur || 0.5 * beatSec, 3 / FPS), t1 = t0 + d, from = trackPos(e, t0), at = trackPos(h, t1);
    var side = a2.side === "left" ? -1 : a2.side === "right" ? 1 : from.x > at.x ? 1 : -1, PART = { head: -292, chest: -205, back: -190, waist: -150, leg: -70 };
    var ox = a2.offset ? a2.offset[0] : side * 9 * h.scale, oy = a2.offset ? a2.offset[1] : (PART[a2.part] || PART.chest) * h.scale;
    var stop = LAST;
    acts.forEach(function(b) {
      if (((b.act === "move" || b.act === "latch") && b.who === a2.who || b.act === "remove" && b.id === a2.who) && b._t > t0 + 1e-6 && b._t < stop) stop = b._t;
    });
    var tgs = [e.el];
    if (e.labelRoot) tgs.push(e.labelRoot);
    var seg = function(m) {
      e.moves.push(m);
      tgs.forEach(function(g) {
        tl.fromTo(g, { x: m.xs, y: m.ys }, { x: m.x1, y: m.y1, duration: m.t1 - m.t0, ease: m.ease, immediateRender: false }, m.t0);
      });
    };
    var top = Math.min(from.y, at.y + oy) - 70, mx = (from.x + at.x + ox) / 2, tm = t0 + d * 0.5;
    seg({ t0, t1: tm, xs: from.x, ys: from.y, x1: mx, y1: top, ease: "sine.out" });
    seg({ t0: tm, t1, xs: mx, ys: top, x1: at.x + ox, y1: at.y + oy, ease: "power1.in" });
    h.moves.slice().sort(function(p, q) {
      return p.t0 - q.t0;
    }).forEach(function(m) {
      if (m.t1 <= t1 + 1e-6 || m.t0 >= stop - 1e-6) return;
      if (m.t0 >= t1 - 1e-6 && m.t1 <= stop + 1e-6) seg({ t0: m.t0, t1: m.t1, xs: m.xs + ox, ys: m.ys + oy, x1: m.x1 + ox, y1: m.y1 + oy, ease: m.ease || "none" });
      else {
        var ez = gsap.parseEase(m.ease || "none") || function(p) {
          return p;
        }, s0 = Math.max(m.t0, t1), s1 = Math.min(m.t1, stop), n2 = Math.max(1, Math.round((s1 - s0) * FPS));
        var q = function(t) {
          var k = ez((t - m.t0) / (m.t1 - m.t0));
          return [m.xs + (m.x1 - m.xs) * k + ox, m.ys + (m.y1 - m.ys) * k + oy];
        };
        for (var i = 0; i < n2; i++) {
          var u = s0 + (s1 - s0) * i / n2, w2 = s0 + (s1 - s0) * (i + 1) / n2, A = q(u), B = q(w2);
          seg({ t0: u, t1: w2, xs: A[0], ys: A[1], x1: B[0], y1: B[1], ease: "none" });
        }
      }
    });
    e.segments.push({ type: "pose", name: "leap", t0, t1: t0 + d * 0.4 }, { type: "pose", name: "latch", t0: tm, t1 });
    if (a2.feed) e.segments.push({ type: "gait", name: "feed", t0: t1, t1: Math.min(stop, t1 + a2.feed * beatSec) });
    acts.push({ act: "face", who: a2.who, dir: -side, _t: t0, _frame: a2._frame, _bar: a2._bar, _i: a2._i });
  }
  Object.keys(latches).forEach(function(id) {
    latches[id].forEach(doLatch);
  });
  function landSeg(e, a2, t0, tEnd) {
    return { type: "land", name: a2.land === true ? "lie" : a2.land, from: a2.pose || "fall", t0, t1: tEnd || t0, atEnd: tEnd, tip: a2.act === "pose" && a2._dur ? Math.min(a2._dur, 0.3) : 4 / FPS, bounce: a2.bounce, dust: a2.dust, src: a2 };
  }
  function planLanding(e, s) {
    var c = s.atEnd || s.t0 + s.tip + 5 / FPS, y02 = trackPos(e, s.t0).y;
    if (!s.atEnd) e.moves.slice().sort(function(p, q) {
      return p.t0 - q.t0;
    }).forEach(function(m) {
      if (Math.abs(m.y1 - m.ys) > 20 && m.t0 <= c + 1 / FPS && m.t1 > s.t0 + 1e-6) c = Math.max(m.t1, s.t0 + 4 / FPS);
    });
    s.contact = c;
    s.t1 = c + 10 / FPS;
    var h = Math.max(0, trackPos(e, c).y - y02) / e.scale;
    s.px = 16 * Math.min(1.8, 1 + h / 600) * (s.bounce == null ? 1 : Math.max(0, +s.bounce || 0));
  }
  acts.forEach(function(a2) {
    var e = ents[a2.who];
    if (a2.act === "pose" && a2.land && e && e.kind === "char") e.segments.push(landSeg(e, a2, a2._t));
    else if (a2.act === "pose" && e && e.kind === "char") e.segments.push({ type: "pose", name: a2.pose, t0: a2._t, t1: a2._t + Math.max(a2._dur || 0.25 * beatSec, 2 / FPS) });
    if (a2.act === "_letgo" && e && e.kind === "char") e.segments.push({ type: "letgo", name: "letgo", t0: a2._t, t1: a2._t + 8 / FPS });
    if (a2.act === "count" && a2.rep && e && e.kind === "char") {
      var sp = countSpan(a2);
      e.segments.push({ type: "reps", name: a2.rep, t0: sp.t0, t1: sp.t1, act: a2 });
    }
  });
  function countSpan(a2) {
    var f0 = a2.from ? parseBB(a2.from) : { bar: a2._bar, at: a2.at == null ? 1 : a2.at };
    var t0 = tOf(f0.bar, f0.at), t1;
    if (a2.to && typeof a2.to === "string") {
      var f1 = parseBB(a2.to);
      t1 = tOf(f1.bar, f1.at);
    } else t1 = t0 + Math.max(a2._dur || 4 * beatSec, 1 / FPS);
    return { t0, t1: Math.min(t1, LAST) };
  }
  Object.keys(ents).forEach(function(id) {
    var e = ents[id];
    if (e.kind !== "char" || !e.rig) return;
    if (e.rig.plan) e.rig.plan(acts.filter(function(a2) {
      return a2.act === "accessory" && a2.who === id && a2.name === "swell";
    }).map(function(a2) {
      return { t: a2._t, k: Math.min(1, Math.max(0, Number(a2.state) / 100 || 0)) };
    }));
    e.segments.forEach(function(g) {
      if (g.type === "land") planLanding(e, g);
    });
    var others = e.segments.filter(function(g) {
      return g.type !== "reps";
    });
    var split = [];
    e.segments.filter(function(g) {
      return g.type === "reps";
    }).forEach(function(g) {
      var cuts = others.filter(function(o) {
        return o.t1 > g.t0 && o.t0 < g.t1;
      }).sort(function(a2, b) {
        return a2.t0 - b.t0;
      });
      var cur = g.t0;
      cuts.forEach(function(o) {
        if (o.t0 - cur >= 0.5) split.push({ type: "reps", name: g.name, t0: cur, t1: o.t0, act: g.act });
        cur = Math.max(cur, o.t1 + 0.1);
      });
      if (g.t1 - cur >= 0.5) split.push({ type: "reps", name: g.name, t0: cur, t1: g.t1, act: g.act });
    });
    e.segments = others.concat(split);
    var segs = e.segments.sort(function(a2, b) {
      return a2.t0 - b.t0 || (a2.type === "pose" ? 0 : 1) - (b.type === "pose" ? 0 : 1);
    });
    var out = [];
    for (var i = 0; i < segs.length; i++) {
      var s = segs[i], n2 = segs[i + 1];
      if (n2 && n2.t0 < s.t1) {
        if (s.type === "pose" && n2.type !== "pose" && n2.t0 - s.t0 < 2 / FPS) continue;
        s.t1 = n2.t0;
        if (s.t1 - s.t0 < 1 / FPS) continue;
      }
      out.push(s);
    }
    var final = [];
    for (var j = 0; j < out.length; j++) {
      var s2 = out[j], n22 = out[j + 1];
      final.push(s2);
      if (s2.type === "gait") {
        var gap = n22 ? n22.t0 - s2.t1 : Infinity;
        if (gap > 0.5 * beatSec) final.push({ type: "pose", name: s2.name === "rope_climb" ? "rope_climb" : s2.name === "feed" ? "latch" : "idle", t0: s2.t1, t1: s2.t1 + Math.min(0.25, gap) });
      }
    }
    var lastPose = e.pose, lastEnd = 0;
    final.forEach(function(s3) {
      try {
        if (s3.type === "reps") {
          var ef = s3.act.every_frames || [10, 10];
          if (e.rig.reps) s3.act._repTimes = (s3.act._repTimes || []).concat(e.rig.reps(tl, s3.name, s3.t0, s3.t1, { every_frames: ef }) || []);
          else {
            e.rig.gait(tl, D.gaits && D.gaits[s3.name] ? s3.name : "push", s3.t0, s3.t1, beatSec);
          }
          lastPose = s3.name;
        } else if (s3.type === "letgo") {
          if (e.rig.letGo) e.rig.letGo(tl, s3.t0);
          else e.rig.poseTo(tl, "slump", s3.t0, s3.t1 - s3.t0);
          lastPose = "idle";
        } else if (s3.type === "gait") {
          var room = s3.t0 - lastEnd;
          if (lastPose !== s3.name && room >= 2 / FPS) e.rig.poseTo(tl, s3.name, s3.t0 - Math.min(4 / FPS, room), Math.min(4 / FPS, room));
          e.rig.gait(tl, s3.name, s3.t0, s3.t1, beatSec, s3.opts);
          lastPose = s3.name;
        } else if (s3.type === "land") {
          if (e.rig.landFall) e.rig.landFall(tl, s3.name, s3.t0, { from: s3.from, tip: s3.tip, contact: s3.contact, end: s3.t1, bounce: s3.px });
          else e.rig.poseTo(tl, s3.name, s3.t0, Math.max(s3.t1 - s3.t0, 1 / FPS));
          if (s3.dust !== false && s3.contact < s3.t1) {
            var lp = trackPos(e, s3.contact);
            setFx("dust", [lp.x, lp.y], s3.contact, 0.6, "land" + id + s3.src._i, { strength: 0.35 });
          }
          lastPose = s3.name;
        } else {
          e.rig.poseTo(tl, s3.name, s3.t0, Math.max(s3.t1 - s3.t0, 1 / FPS));
          lastPose = s3.name;
        }
        lastEnd = s3.t1;
      } catch (err) {
        warnings.push("anim " + id + " " + s3.name + ": " + err.message);
      }
    });
    try {
      e.rig.breathe(tl, 0, TOTAL, beatSec);
    } catch (err) {
      warnings.push("breathe " + id + ": " + err.message);
    }
  });
  acts.filter(function(a2) {
    return a2.act === "face" && ents[a2.who];
  }).forEach(function(a2) {
    var e = ents[a2.who];
    tl.to(e.flip, { svgOrigin: "0 0", scaleX: a2.dir >= 0 ? 1 : -1, duration: 3 / FPS, ease: "power1.inOut" }, a2._t);
    if (e.rig && e.rig.noMirror && e.rig.noMirror.length) tl.to(e.rig.noMirror, { scaleX: a2.dir >= 0 ? 1 : -1, duration: 3 / FPS, ease: "power1.inOut" }, a2._t);
  });
  var payoff = S.payoff || {};
  var payT = tOf(sec.outro, payoff.start_at || 2);
  if (set.camera == null || set.camera.drift !== false) {
    tl.fromTo(camDrift, { scale: 1 }, { scale: 1.03, duration: 36 / FPS, ease: "power3.out", immediateRender: false }, 0);
    tl.fromTo(camDrift, { scale: 1.03 }, { scale: 1.045, duration: Math.max(0.1, payT - 37 / FPS), ease: "none", immediateRender: false }, 37 / FPS);
    var swayN = Math.max(1, Math.floor(TOTAL / (4 * beatSec)));
    for (var si = 0; si < swayN; si++) {
      var st = si * 4 * beatSec + 1 / FPS;
      var sx = (si % 2 ? -1 : 1) * 6, sy = (si % 2 ? 1 : -1) * 4;
      tl.to(camDrift, { x: sx, y: sy, duration: 4 * beatSec, ease: "sine.inOut" }, st);
    }
  }
  var camActs = acts.filter(function(a2) {
    return a2.act === "camera" || a2.act === "cut";
  });
  for (var ci = 0; ci < camActs.length; ci++) {
    var a = camActs[ci], n = camActs[ci + 1];
    var to = a.to || {};
    var nx = to.x != null ? to.x : cam.x, ny = to.y != null ? to.y : cam.y, nz = to.zoom != null ? to.zoom : cam.zoom;
    if (a.act === "camera") {
      var dur = Math.max(a._dur, 1 / FPS);
      if (n && n._t < a._t + dur) dur = Math.max(1 / FPS, n._t - a._t);
      var ease = a.ease || "sine.inOut";
      tl.fromTo(panEls, { x: 540 - cam.x, y: 960 - cam.y }, { x: 540 - nx, y: 960 - ny, duration: dur, ease, immediateRender: false }, a._t);
      if (nz !== cam.zoom) tl.fromTo(zoomEls, { scale: cam.zoom }, { scale: nz, duration: dur, ease, immediateRender: false }, a._t);
      parallaxTo(nx, ny, a._t, dur, ease);
    } else {
      var fx = a.fx || "dip";
      var tc = a._t;
      if (fx === "dip") {
        tl.fromTo("#cutblack", { opacity: 0 }, { opacity: 1, duration: 6 / FPS, ease: "power1.in", immediateRender: false }, tc - 6 / FPS);
        tl.fromTo("#cutblack", { opacity: 1 }, { opacity: 0, duration: 7 / FPS, ease: "power1.out", immediateRender: false }, tc + 1 / FPS);
      } else if (fx === "whip") {
        tl.fromTo(camShake, { x: 0 }, { x: -260, duration: 6 / FPS, ease: "power2.in", immediateRender: false }, tc - 8 / FPS);
        tl.fromTo("#cutblack", { opacity: 0 }, { opacity: 1, duration: 3 / FPS, immediateRender: false }, tc - 4 / FPS);
        tl.set(camShake, { x: 260 }, tc - 2 / FPS);
        tl.fromTo("#cutblack", { opacity: 1 }, { opacity: 0, duration: 4 / FPS, immediateRender: false }, tc + 2 / FPS);
        tl.fromTo(camShake, { x: 260 }, { x: 0, duration: 7 / FPS, ease: "power2.out", immediateRender: false }, tc + 1 / FPS);
      }
      tl.set(panEls, { x: 540 - nx, y: 960 - ny }, tc);
      tl.set(zoomEls, { scale: nz }, tc);
      parallaxTo(nx, ny, tc, 0);
    }
    cam = { x: nx, y: ny, zoom: nz };
  }
  var flashRoot = document.getElementById("flashes");
  var flashPool = [];
  for (var fi = 0; fi < 4; fi++) {
    var fd = div("overlay", flashRoot, "background:#ffffff;opacity:0;mix-blend-mode:screen");
    flashPool.push(fd);
    tl.set(fd, { opacity: 0 }, 0);
  }
  var flashBusy = [0, 0, 0, 0];
  function flash(t, strength, color, decayFrames) {
    var k = 0, best = Infinity;
    for (var i = 0; i < flashPool.length; i++) {
      if (flashBusy[i] <= t) {
        k = i;
        best = -1;
        break;
      }
      if (flashBusy[i] < best) {
        best = flashBusy[i];
        k = i;
      }
    }
    var d = decayFrames || Math.round(8 + 6 * clamp(strength, 0, 1));
    var peak = clamp(0.05 + 0.25 * strength, 0, 0.4);
    var f = flashPool[k];
    tl.set(f, { backgroundColor: color || "#ffffff" }, t);
    tl.fromTo(f, { opacity: peak }, { opacity: 0, duration: d / FPS, ease: "none", immediateRender: false }, t);
    flashBusy[k] = t + d / FPS;
  }
  function shake(t, strength) {
    var r = mulberry(seedOf("shake" + t));
    var n2 = 8, amp = 10 + 26 * strength;
    for (var i = 0; i < n2; i++) {
      var k = 1 - i / n2;
      tl.to(camShake, { x: (r() * 2 - 1) * amp * k, y: (r() * 2 - 1) * amp * k, duration: 1 / FPS, ease: "none" }, t + i / FPS);
    }
    tl.to(camShake, { x: 0, y: 0, duration: 2 / FPS }, t + n2 / FPS);
  }
  function setFx(kind, where, t, dur2, seedStr, opts) {
    if (!window.P3Set || !P3Set.fx) return;
    var p = anchorOf(where, t);
    try {
      P3Set.fx(tl, opts && opts.behind ? L.fxBack : L.fx, kind, p.x, p.y, t, dur2, seedOf(seedStr || kind + t), opts || {});
    } catch (e) {
      warnings.push("fx " + kind + ": " + e.message);
    }
  }
  function lightPreset(preset, t, dur2, opts) {
    if (!window.P3Set || !P3Set.lightPreset || !lightHandles) return;
    opts = opts || {};
    if (opts.flicker_at == null) opts.flicker_at = beatSec;
    try {
      P3Set.lightPreset(tl, lightHandles, preset, t, dur2, opts);
    } catch (e) {
      warnings.push("light " + preset + ": " + e.message);
    }
  }
  function screenOf(wx, wy, t) {
    var c = camAt(t);
    return { x: 540 + (wx - c.x) * c.zoom, y: 960 + (wy - c.y) * c.zoom };
  }
  var camKeys = [];
  (function() {
    var c = { x: CAM0.x, y: CAM0.y, zoom: CAM0.zoom, t: 0 };
    camKeys.push(c);
    camActs.forEach(function(a2) {
      var to2 = a2.to || {};
      var k = { t0: a2._t, t: a2._t + (a2.act === "camera" ? a2._dur : 0), x: to2.x != null ? to2.x : c.x, y: to2.y != null ? to2.y : c.y, zoom: to2.zoom != null ? to2.zoom : c.zoom, px: c.x, py: c.y, pz: c.zoom };
      camKeys.push(k);
      c = k;
    });
  })();
  function camAt(t) {
    var c = camKeys[0];
    for (var i = 1; i < camKeys.length; i++) {
      var k = camKeys[i];
      if (t >= k.t) c = k;
      else if (t > k.t0) {
        var p = (t - k.t0) / Math.max(1e-6, k.t - k.t0);
        return { x: k.px + (k.x - k.px) * p, y: k.py + (k.y - k.py) * p, zoom: k.pz + (k.zoom - k.pz) * p };
      }
    }
    return c;
  }
  function labelIn(ent, text, t, color) {
    var lt = div("p3-label-text", ent.labelInner);
    lt.textContent = text;
    lt.style.position = "absolute";
    lt.style.bottom = "0";
    if (color) lt.style.color = color;
    tl.set(lt, { opacity: 0 }, 0);
    tl.fromTo(lt, { opacity: 0 }, { opacity: 1, duration: 5 / FPS, ease: "none", immediateRender: false }, t);
    return lt;
  }
  function labelOut(lt, t, frames) {
    tl.fromTo(lt, { opacity: 1 }, { opacity: 0, duration: (frames || 3) / FPS, ease: "none", immediateRender: false }, t);
  }
  function labelHostFor(id) {
    var e = ents[id];
    if (!e) return null;
    if (!e.labelInner) {
      e.labelRoot = div("p3-label", L.labels);
      e.labelInner = div("p3-label-inner", e.labelRoot);
      e.labelInner.style.top = e.top * e.scale - 64 + "px";
      tl.set(e.labelRoot, { x: e.x0, y: e.y0, opacity: e.hidden ? 0 : 1 }, 0);
      e.labelEls = [];
    }
    return e;
  }
  Object.keys(ents).forEach(function(id) {
    var e = ents[id];
    if (e.kind !== "prop") return;
    var mn = e.el.querySelector(".hand-min"), hr = e.el.querySelector(".hand-hr");
    if (!mn || !hr) return;
    var times = acts.filter(function(a2) {
      return a2.who === id && (a2.act === "label" || a2.act === "relabel") && /^\d{1,2}:\d\d$/.test(a2.text || "");
    });
    var last = null;
    function at(txt) {
      var q = txt.split(":"), v = +q[0] % 12 * 60 + +q[1];
      while (last != null && v < last) v += 720;
      return v;
    }
    if (!times.length) return;
    last = at(times[0].text);
    tl.set(mn, { svgOrigin: "0 -90", rotation: last * 6 }, 0);
    tl.set(hr, { svgOrigin: "0 -90", rotation: last / 2 }, 0);
    times.slice(1).forEach(function(a2) {
      var v = at(a2.text);
      if (v === last) return;
      tl.fromTo(mn, { rotation: last * 6 }, { rotation: v * 6, duration: 10 / FPS, ease: "power2.out", immediateRender: false }, a2._t);
      tl.fromTo(hr, { rotation: last / 2 }, { rotation: v / 2, duration: 10 / FPS, ease: "power2.out", immediateRender: false }, a2._t);
      last = v;
    });
  });
  var staggerAt = {};
  acts.forEach(function(a2) {
    if (a2.act === "label") {
      var e = labelHostFor(a2.who);
      if (!e) return;
      var key = a2._frame;
      staggerAt[key] = staggerAt[key] || 0;
      var t = tf(a2._frame + 3 * staggerAt[key]);
      staggerAt[key]++;
      if (e.label) labelOut(e.label, t, 3);
      e.label = labelIn(e, a2.text, t, a2.color);
    } else if (a2.act === "label_off") {
      var e2 = ents[a2.who];
      if (e2 && e2.label) {
        labelOut(e2.label, a2._t, 3);
        e2.label = null;
      }
    } else if (a2.act === "relabel") {
      var e3 = labelHostFor(a2.who);
      if (!e3) return;
      if (e3.label) labelOut(e3.label, a2._t, 2);
      e3.label = labelIn(e3, a2.text, a2._t + 2 / FPS, a2.color);
      var p = anchorOf(a2.who, a2._t, "head");
      setFx("sparkle", [p.x, p.y - 40], a2._t, 0.5, "relabel" + a2._t);
    }
  });
  acts.forEach(function(a2) {
    var e = ents[a2.id];
    if (!e) return;
    var t = a2._t;
    var targets = [e.el];
    if (e.labelRoot) targets.push(e.labelRoot);
    if (a2.act === "spawn") {
      var fx2 = a2.fx || "fade";
      if (fx2 === "materialize") {
        setFx("materialize", a2.id, t, 0.6, "mat" + a2.id);
        targets.forEach(function(g) {
          tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 10 / FPS, ease: "none", immediateRender: false }, t + 3 / FPS);
        });
      } else targets.forEach(function(g) {
        tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: (fx2 === "pop" ? 3 : 5) / FPS, ease: "none", immediateRender: false }, t);
      });
      var inner = e.inner || e.flip;
      if (fx2 === "pop" && e.inner) tl.fromTo(e.inner, { scale: 0.6 * e.scale }, { scale: e.scale, duration: 8 / FPS, ease: "back.out(2)", immediateRender: false }, t);
      if (fx2 === "rise" && e.inner) {
        tl.fromTo(e.inner, { y: Math.abs(e.h) }, { y: 0, duration: 10 / FPS, ease: "power3.out", immediateRender: false }, t);
        setFx("dust", a2.id, t, 0.5, "rise" + a2.id);
      }
    } else if (a2.act === "remove") {
      var rfx = a2.fx || "fade";
      if (rfx === "shatter" && e.kind === "prop" && window.P3Set && P3Set.shatter && e.made) {
        try {
          P3Set.shatter(tl, e.made, t, seedOf("sh" + a2.id));
        } catch (err) {
          warnings.push("shatter " + a2.id + ": " + err.message);
        }
        if (e.labelRoot) tl.to(e.labelRoot, { opacity: 0, duration: 2 / FPS }, t);
      } else if (rfx === "dissolve") {
        setFx("smoke", a2.id, t, 0.8, "dis" + a2.id);
        targets.forEach(function(g) {
          tl.to(g, { opacity: 0, duration: 10 / FPS, ease: "none" }, t);
        });
      } else if (rfx === "fall" && e.inner) {
        tl.to(e.inner, { rotation: 80, y: 40, duration: 12 / FPS, ease: "power2.in" }, t);
        targets.forEach(function(g) {
          tl.to(g, { opacity: 0, duration: 6 / FPS }, t + 10 / FPS);
        });
      } else {
        targets.forEach(function(g) {
          tl.to(g, { opacity: 0, duration: 5 / FPS, ease: "none" }, t);
        });
      }
    }
  });
  function objectHit(a2, kind, t, s) {
    var e = ents[a2.target];
    if (!e) {
      warnings.push("hit " + kind + ": no target " + a2.target);
      return;
    }
    var dir = blowDir(a2, a2.target), p = trackPos(e, t), seed = seedOf(kind + a2.target + a2._i);
    if (a2.flash !== false) flash(t, s * 0.22, a2.color);
    if (a2.shake !== false) shake(t, s * 0.45);
    var dust = function(x, y, tt, k) {
      setFx("dust", [x, y], tt, 0.7, "od" + a2._i + k, { dir: k === "t" ? dir : 0, strength: s, behind: k === "b" });
    };
    if (kind === "knock") {
      var d = Math.max((a2.beats || 0.5) * beatSec, 0.2);
      dust(p.x, p.y, t, "t");
      for (var i = 1; i <= 3; i++) {
        var q = trackPos(e, t + d * i / 4);
        setFx("dust", [q.x, q.y], t + d * i / 5, 0.55, "ok" + a2._i + i, { dir, strength: s * 0.6, behind: i % 2 === 0 });
      }
      if (e.inner) {
        tl.fromTo(e.inner, { rotation: 0 }, { rotation: dir * 11 * s, duration: d * 0.35, ease: "power2.out", immediateRender: false }, t);
        tl.fromTo(e.inner, { rotation: dir * 11 * s }, { rotation: 0, duration: d * 0.5, ease: "bounce.out", immediateRender: false }, t + d * 0.35);
      }
      return;
    }
    if (e.kind !== "prop" || !e.made || !e.made.outline) {
      warnings.push("hit " + kind + " needs a prop target (" + a2.target + ")");
      return;
    }
    var o = { dir, strength: s, y: a2.y, x: a2.x, at: a2.cut, hang: a2.hang };
    try {
      if (kind === "shatter") {
        P3Set.shatter(tl, e.made, t, seed, { strength: 0.5 + s * 0.6, pieces: a2.pieces });
        dust(p.x, p.y, t + 0.12, "a");
      } else if (kind === "dent") P3Set.dent(tl, e.made, t, seed, o);
      else {
        var l = P3Set.snap(tl, e.made, t, seed, o);
        if (l) dust(p.x + l.x, p.y + l.y, l.t, "a");
      }
    } catch (err) {
      warnings.push("hit " + kind + " " + a2.target + ": " + err.message);
    }
  }
  var lightTimes = {};
  acts.forEach(function(a2) {
    if (a2.act === "light") lightTimes[a2._frame] = true;
  });
  acts.forEach(function(a2) {
    var t = a2._t, s = a2.strength == null ? 0.6 : a2.strength;
    if (a2.act === "hit") {
      var kind = a2.kind || "flash";
      if (kind === "flash") {
        flash(t, s, a2.color);
        if (a2.where) setFx("burst", a2.where, t, 0.4, "b" + a2._i, { color: a2.color, strength: s, behind: a2.behind });
      } else if (kind === "burst") {
        flash(t, s * 0.45, a2.color);
        setFx("burst", a2.where || [cam.x, cam.y], t, 0.4, "b" + a2._i, { color: a2.color, strength: s, behind: a2.behind });
      } else if (a2.target && /^(shatter|dent|snap|knock)$/.test(kind)) objectHit(a2, kind, t, s);
      else if (kind === "shake") {
        flash(t, s * 0.3, a2.color);
        shake(t, s);
      } else if (kind === "relight") {
        flash(t, Math.max(s, 0.8), a2.color || "#dfe8ff", 14);
        shake(t, s * 0.6);
        if (!lightTimes[a2._frame]) lightPreset("storm", t, 4 * beatSec);
      } else if (kind === "shatter") {
        flash(t, s * 0.5, a2.color);
        if (a2.where && ents[a2.where]) setFx("burst", a2.where, t, 0.4, "sb" + a2._i, { strength: s });
      }
    } else if (a2.act === "fx") {
      if (a2.kind === "rain" && lightHandles && lightHandles.screenFx && window.P3Set) {
        try {
          P3Set.fx(tl, lightHandles.screenFx, "rain", 540, 0, t, Math.max(a2._dur, 0.4), seedOf("rain" + a2._i), { camera: camAt(t) });
        } catch (e) {
          warnings.push("fx rain: " + e.message);
        }
      } else setFx(a2.kind, a2.where || [cam.x, cam.y], t, Math.max(a2._dur, 0.4), "fx" + a2._i, { color: a2.color, camera: camAt(t), behind: a2.behind, dir: a2.dir, strength: a2.strength });
    } else if (a2.act === "light") {
      var opts = { camera: camAt(t) };
      var tgt = a2.who || a2.where;
      if (Array.isArray(tgt)) {
        opts.x = tgt[0];
        opts.y = tgt[1];
      } else if (tgt && ents[tgt]) {
        var p = trackPos(ents[tgt], t);
        opts.x = p.x;
        opts.y = p.y;
        opts.screen = screenOf(p.x, p.y - 150, t);
      }
      lightPreset(a2.preset, t, Math.max(a2._dur, 2 / FPS), opts);
    } else if (a2.act === "beam") {
      var pa = anchorOf(a2.from, t), pb = anchorOf(a2.to, t);
      var col = a2.color || "#B26CFF";
      var path = el("path", { d: "M" + pa.x + " " + pa.y + " Q " + (pa.x + pb.x) / 2 + " " + (Math.min(pa.y, pb.y) - 80) + " " + pb.x + " " + pb.y, fill: "none", stroke: col, "stroke-width": 10, "stroke-linecap": "round", opacity: 0, style: "filter:drop-shadow(0 0 10px " + col + ")" }, L.fx);
      var len = Math.hypot(pb.x - pa.x, pb.y - pa.y) * 1.3 + 100;
      tl.set(path, { attr: { "stroke-dasharray": len, "stroke-dashoffset": len }, opacity: 0 }, 0);
      tl.to(path, { opacity: 0.95, duration: 3 / FPS }, t);
      tl.to(path, { attr: { "stroke-dashoffset": 0 }, duration: 8 / FPS, ease: "power2.out" }, t);
      var bd = Math.max(a2._dur, 0.5);
      tl.to(path, { opacity: 0, duration: 4 / FPS }, t + bd - 4 / FPS);
    } else if (a2.act === "bubble") {
      var host = ents[a2.who];
      if (!host) return;
      var pos = trackPos(host, t);
      var b = div("p3-bubble", L.labels);
      var box = div("p3-bubble-box", b);
      if (a2.icon && window.P3Icons && P3Icons[a2.icon]) {
        var ic = div("", box);
        ic.innerHTML = P3Icons[a2.icon];
      }
      if (a2.text) {
        var sp = document.createElement("span");
        sp.textContent = a2.text;
        box.appendChild(sp);
      }
      var by = pos.y + host.headTop * host.scale - 90;
      tl.set(b, { x: pos.x + 40, y: by, opacity: 0 }, 0);
      var bdur = Math.max(a2._dur, 0.6);
      tl.to(b, { opacity: 1, duration: 2 / FPS, ease: "none" }, t);
      tl.to(b, { opacity: 0, duration: 2 / FPS, ease: "none" }, t + bdur - 2 / FPS);
    }
  });
  acts.forEach(function(a2) {
    var e = ents[a2.who];
    if (!e || !e.rig) return;
    var d = a2.beats != null ? a2._dur : void 0;
    try {
      if (a2.act === "accessory" && e.rig.accessory) e.rig.accessory(tl, a2.name, a2.state, a2._t, d);
      else if (a2.act === "ring" && e.rig.ring) e.rig.ring(tl, a2.kind, a2._t, d, a2.amount);
      else if (a2.act === "glow" && e.rig.glow) e.rig.glow(tl, a2._t, d == null ? 0.3 : d, a2.level == null ? 1 : a2.level);
    } catch (err) {
      warnings.push(a2.act + " " + a2.who + ": " + err.message);
    }
  });
  var stage = document.getElementById("stage");
  var accentOf = function(c) {
    return !c ? null : c === "accent" ? set.accent || "#F2B544" : c;
  };
  var hudEl = div("overlay", stage, "pointer-events:none");
  hudEl.id = "hud";
  var cardBlack = div("overlay", stage, "background:#000;opacity:0;pointer-events:none");
  var cardText = div("overlay", stage, "pointer-events:none");
  stage.appendChild(document.getElementById("black"));
  var HUDFONT = 'font-family:"P3Label",sans-serif;font-weight:700;text-transform:uppercase;color:#fff;white-space:nowrap;text-shadow:0 2px 8px rgba(0,0,0,.8);';
  function fitSize(text, size, maxW) {
    var est = String(text).length * 0.66 * size;
    try {
      if (window.__hyperframes && __hyperframes.fitTextFontSize) {
        var r = __hyperframes.fitTextFontSize(String(text), { maxWidth: maxW, fontFamily: "P3Label", fontWeight: 700, maxFontSize: size });
        var v = r && (r.fontSize || r);
        if (+v > 0) return Math.min(size, +v);
      }
    } catch (e) {
    }
    return est > maxW ? Math.floor(size * maxW / est) : size;
  }
  function headerEl(text, hl, y, size) {
    size = fitSize(text, size, 980);
    var d = div("", hudEl, "position:absolute;left:0;width:1080px;top:" + y + "px;text-align:center;font-size:" + size + "px;letter-spacing:0.02em;line-height:1;" + HUDFONT);
    String(text).split(/(\s+)/).forEach(function(w2) {
      var sp = document.createElement("span");
      sp.textContent = w2;
      if (hl && hl.word && w2.replace(/[^\w]/g, "").toUpperCase() === String(hl.word).toUpperCase()) sp.style.color = accentOf(hl.color || "accent");
      d.appendChild(sp);
    });
    return d;
  }
  var headerNow = null, hdr = HUD.header || null;
  if (hdr && hdr.text) {
    headerNow = headerEl(hdr.text, hdr.highlight, hdr.y || 160, hdr.size || 92);
    tl.set(headerNow, { opacity: 1 }, 0);
  }
  function swapHeader(text, t) {
    if (!hdr) return;
    var n2 = headerEl(text, hdr.highlight, hdr.y || 160, hdr.size || 92);
    tl.set(n2, { opacity: 0 }, 0);
    tl.set(n2, { opacity: 1 }, t);
    if (headerNow) tl.set(headerNow, { opacity: 0 }, t);
    headerNow = n2;
  }
  lanes.forEach(function(ln) {
    if (!ln.tag) return;
    var sy2 = screenOf(0, ln.y - ln.h + 30, 0).y;
    var d = div("", hudEl, "position:absolute;left:70px;top:" + Math.round(sy2) + "px;font-size:34px;letter-spacing:0.08em;display:flex;align-items:center;gap:14px;" + HUDFONT);
    var b = div("", d, "width:18px;height:18px;border-radius:50%;background:" + (accentOf(ln.tag_color) || "#fff"));
    var tx = document.createElement("span");
    tx.textContent = ln.tag;
    d.appendChild(tx);
    ln.tagEl = d;
  });
  var SB = HUD.scoreboard || null, cols = {};
  function fmtN(v) {
    return SB && SB.format === "plain" ? String(v) : String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }
  if (SB && SB.columns) {
    var n = SB.columns.length, y0 = SB.y || 420;
    SB.columns.forEach(function(c, i) {
      var cx = Math.round((i + 0.5) * 1080 / n);
      var lab = div("", hudEl, "position:absolute;left:" + (cx - 260) + "px;width:520px;top:" + (y0 - 44) + "px;text-align:center;font-size:32px;letter-spacing:0.08em;" + HUDFONT);
      lab.textContent = c.label || (c.who || "").toUpperCase();
      if (c.color) lab.style.color = accentOf(c.color);
      cols[c.who] = { x: cx, y: y0, color: accentOf(c.color) || "#fff", events: [{ t: 0, v: SB.start || 0, kind: "set" }] };
    });
  }
  function freezeTime(who) {
    var f = elimAt[who];
    return f == null ? Infinity : tf(Math.round(f));
  }
  function inSlip(who, t) {
    return slips.some(function(sl) {
      return sl.who === who && t >= tf(Math.round(sl.f0)) && t < tf(Math.round(sl.f1));
    });
  }
  var frozenBy = {};
  acts.forEach(function(a2) {
    if (a2.act === "count_freeze" && a2.who) frozenBy[a2.who] = Math.min(frozenBy[a2.who] || Infinity, a2._t);
  });
  function isFrozen(who, t) {
    return t >= freezeTime(who) || t >= (frozenBy[who] || Infinity) || inSlip(who, t);
  }
  function countSetValues(cs, t, dayHint) {
    if (!cs) return;
    var vals = cs.values || {};
    if (cs.per_day) {
      var day = cs.day || dayHint || 1;
      Object.keys(cols).forEach(function(w2) {
        var r = typeof cs.per_day === "object" ? cs.per_day[w2] : cs.per_day === true ? (SB.columns.filter(function(c) {
          return c.who === w2;
        })[0] || {}).per_day : cs.per_day;
        if (r != null) vals[w2] = Math.round(r * day);
      });
    }
    Object.keys(vals).forEach(function(w2) {
      if (cols[w2] && !isFrozen(w2, t)) cols[w2].events.push({ t, v: vals[w2], kind: "set" });
    });
  }
  acts.forEach(function(a2) {
    if (a2.act === "count" && cols[a2.who]) {
      var times = a2._repTimes;
      if (!times) {
        var sp = countSpan(a2), ef = a2.every_frames || [10, 10], f = Math.round(sp.t0 * FPS) + ef[0], fEnd = Math.round(sp.t1 * FPS), k = 0;
        times = [];
        var nApprox = Math.max(1, (fEnd - f) / ((ef[0] + ef[ef.length - 1]) / 2));
        while (f <= fEnd) {
          times.push(tf(f));
          k++;
          f += Math.round(ef[0] + (ef[ef.length - 1] - ef[0]) * Math.min(1, k / nApprox));
        }
      }
      times.forEach(function(t) {
        if (!isFrozen(a2.who, t)) cols[a2.who].events.push({ t, kind: "tick", step: a2.step || 1 });
      });
    } else if (a2.act === "count_set") {
      countSetValues(a2, a2._t, a2.day);
    }
  });
  var cardWindows = [];
  acts.filter(function(a2) {
    return a2.act === "chapter_card";
  }).forEach(function(a2) {
    var hold = (a2.hold_beats != null ? a2.hold_beats : 2) * beatSec;
    var tOn = a2._t;
    if (a2.release_on === "drop") tOn = tOf(sec.drop, 1) - hold;
    var tin = (a2.text_in || 6) / FPS, out = (a2.out_frames || 8) / FPS, inn = (a2.in_frames || 12) / FPS, lin = (a2.linger_frames || 20) / FPS;
    var tTextStart = tOn - tin, tBlack = tTextStart - out, tRel = tOn + hold;
    tl.fromTo(cardBlack, { opacity: 0 }, { opacity: 1, duration: out, ease: "power1.in", immediateRender: false }, tBlack);
    tl.fromTo(cardBlack, { opacity: 1 }, { opacity: 0, duration: inn, ease: "power1.out", immediateRender: false }, tRel);
    var ct = div("", cardText, "position:absolute;left:0;width:1080px;top:930px;text-align:center;font-size:46px;letter-spacing:0.22em;opacity:0;" + HUDFONT);
    ct.textContent = a2.text || "";
    tl.set(ct, { opacity: 0 }, 0);
    tl.fromTo(ct, { opacity: 0 }, { opacity: 1, duration: tin, ease: "none", immediateRender: false }, tTextStart);
    tl.fromTo(ct, { opacity: 1 }, { opacity: 0, duration: lin, ease: "none", immediateRender: false }, tRel + inn * 0.5);
    var dayHint = +(String(a2.header || a2.text || "").match(/\d+/) || [0])[0] || null;
    if (a2.header) swapHeader(a2.header, tOn);
    if (a2.count_set) countSetValues(Object.assign({}, a2.count_set), tOn, a2.count_set.day || dayHint);
    cardWindows.push({ f0: Math.round(tBlack * FPS), f1: Math.round((tRel + inn) * FPS), holdF0: Math.round(tOn * FPS), holdF1: Math.round(tRel * FPS) });
  });
  window.P3_CARDS = cardWindows;
  Object.keys(cols).forEach(function(w2) {
    var c = cols[w2], v = 0, cur = null;
    c.events.sort(function(a2, b) {
      return a2.t - b.t || (a2.kind === "set" ? -1 : 1);
    });
    c.events.forEach(function(ev) {
      v = ev.kind === "set" ? ev.v : v + (ev.step || 1);
      var d = div("", hudEl, "position:absolute;left:" + (c.x - 270) + "px;width:540px;top:" + c.y + "px;text-align:center;font-size:84px;letter-spacing:0.02em;line-height:1;" + HUDFONT + "color:" + c.color);
      d.textContent = fmtN(v);
      tl.set(d, { opacity: 0 }, 0);
      tl.set(d, { opacity: 1 }, ev.t);
      if (cur) tl.set(cur, { opacity: 0 }, ev.t);
      if (ev.kind === "tick") tl.fromTo(d, { filter: "brightness(1.4) drop-shadow(0 0 10px rgba(255,255,255,0.6))" }, { filter: "brightness(1) drop-shadow(0 0 0px rgba(255,255,255,0))", duration: 4 / FPS, ease: "none", immediateRender: false }, ev.t);
      cur = d;
    });
  });
  acts.filter(function(a2) {
    return a2.act === "thought" && ents[a2.who];
  }).forEach(function(a2) {
    var e = ents[a2.who], p = trackPos(e, a2._t);
    var mood = a2.mood || "calm", col = mood === "strain" ? "#E0524A" : "#ffffff";
    var d = div("", L.labels, "position:absolute;left:0;top:0;font-size:36px;letter-spacing:0.05em;" + HUDFONT + "color:" + col);
    tl.set(d, { x: p.x + 60, y: p.y + e.headTop * e.scale - 10 }, 0);
    var cps = a2.cps || 1.2, txt = String(a2.text || ""), hl = a2.highlight || (mood === "win" ? { word: txt.split(/\s+/).pop() } : null);
    var spans = [];
    txt.split("").forEach(function(ch) {
      var sp = document.createElement("span");
      sp.textContent = ch;
      sp.style.opacity = "0";
      d.appendChild(sp);
      spans.push(sp);
    });
    if (hl && hl.word) {
      var idx = txt.toUpperCase().lastIndexOf(String(hl.word).toUpperCase());
      if (idx >= 0) for (var q = idx; q < idx + hl.word.length; q++) spans[q].style.color = accentOf(hl.color || "accent");
    }
    var tIn = a2._t, holdT = (a2.hold_beats != null ? a2.hold_beats : 6) * beatSec;
    var reveal = function(i) {
      return tf(Math.round(tIn * FPS) + Math.floor(i / cps));
    };
    spans.forEach(function(sp, i) {
      tl.set(sp, { opacity: 0 }, 0);
      tl.set(sp, { opacity: 1 }, reveal(i));
    });
    var tOut = reveal(spans.length - 1) + holdT;
    if ((a2.out || "untype") === "untype") spans.forEach(function(sp, i) {
      tl.set(sp, { opacity: 0 }, tf(Math.round(tOut * FPS) + Math.floor((spans.length - 1 - i) / (cps * 1.5))));
    });
    else tl.to(spans, { opacity: 0, duration: 6 / FPS, ease: "none" }, tOut);
  });
  var laneById = {};
  lanes.forEach(function(ln) {
    laneById[ln.id] = ln;
  });
  var laneFx = div("", camPan, "position:absolute;left:0;top:0;width:0;height:0;pointer-events:none");
  camPan.insertBefore(laneFx, L.labels);
  function laneBox(ln, color, blend) {
    return div("", laneFx, "position:absolute;left:-400px;width:" + (world[0] + 800) + "px;top:" + (ln.y - ln.h + 6) + "px;height:" + (ln.h - 6) + "px;background:" + color + ";opacity:0;" + (blend ? "mix-blend-mode:" + blend + ";" : ""));
  }
  var invertEl = div("overlay", stage, "background:#fff;mix-blend-mode:difference;opacity:0;pointer-events:none");
  stage.appendChild(document.getElementById("black"));
  acts.forEach(function(a2) {
    if (a2.act === "hit" && a2.kind === "lane_flash" && laneById[a2.where]) {
      var lf = laneBox(laneById[a2.where], "#fff", "screen");
      tl.set(lf, { opacity: 0.55 }, a2._t);
      tl.fromTo(lf, { opacity: 0.55 }, { opacity: 0, duration: 10 / FPS, ease: "none", immediateRender: false }, a2._t + 4 / FPS);
    } else if (a2.act === "hit" && a2.kind === "invert") {
      tl.set(invertEl, { opacity: 1 }, a2._t);
      tl.set(invertEl, { opacity: 0 }, a2._t + 1 / FPS);
    } else if (a2.act === "dim_lane" && laneById[a2.where || a2.lane]) {
      var dl = laneBox(laneById[a2.where || a2.lane], "#000");
      tl.fromTo(dl, { opacity: 0 }, { opacity: 0.55, duration: 10 / FPS, ease: "none", immediateRender: false }, a2._t);
    } else if (a2.act === "_letgo" && a2.leave && ents[a2.who] && ents[a2.who].rig && ents[a2.who].rig.dropTool) {
      try {
        var de = ents[a2.who], dt = a2._t + 2 / FPS, dp = trackPos(de, dt), dface = de.facing;
        acts.forEach(function(f) {
          if (f.act === "face" && f.who === a2.who && f._t <= dt) dface = f.dir >= 0 ? 1 : -1;
        });
        de.rig.dropTool(tl, dt, { tool: a2.leave, parent: de.el.parentNode, x: dp.x, y: dp.y, scale: de.scale, face: dface });
      } catch (e) {
        warnings.push("dropTool: " + e.message);
      }
    } else if (a2.act === "_fadeout" && ents[a2.who]) {
      var fe = ents[a2.who];
      [fe.el, fe.labelRoot].forEach(function(g) {
        if (g) tl.to(g, { opacity: 0, duration: Math.max(a2._dur, 0.3), ease: "none" }, a2._t);
      });
    }
  });
  var OPEN = S.open || { kind: "lit" };
  if (OPEN.kind === "fade_black") {
    var ob = div("overlay", stage, "background:#000;pointer-events:none");
    stage.insertBefore(ob, hudEl);
    var litHud = (OPEN.lit || []).indexOf("header") >= 0 || (OPEN.lit || []).indexOf("hud") >= 0 || (OPEN.lit || []).indexOf("scoreboard") >= 0;
    if (!litHud) stage.insertBefore(ob, cardBlack);
    tl.set(ob, { opacity: 1 }, 0);
    tl.fromTo(ob, { opacity: 1 }, { opacity: 0, duration: clamp(OPEN.frames || 6, 2, 12) / FPS, ease: "power1.out", immediateRender: false }, 1 / FPS - EPS);
  }
  if (payoff.dim_losers) {
    Object.keys(ents).forEach(function(id) {
      var e = ents[id];
      if (e.kind !== "char" || id === payoff.winner || id === payoff.loser) return;
      tl.fromTo(e.el, { filter: "brightness(1)" }, { filter: "brightness(0.45)", duration: 10 / FPS, ease: "none", immediateRender: false }, payT);
    });
    lanes.forEach(function(ln) {
      if (ln.who && ln.who !== payoff.winner) {
        var dl2 = laneBox(ln, "#000");
        tl.fromTo(dl2, { opacity: 0 }, { opacity: 0.55, duration: 10 / FPS, ease: "none", immediateRender: false }, payT);
      }
    });
  }
  var fadeF = clamp(payoff.fade_frames || 10, 4, 14);
  if (payoff.winner && ents[payoff.winner]) {
    var w = ents[payoff.winner];
    var wp = trackPos(w, payT + 0.5);
    var lightKind = payoff.light || "god_rays";
    if (lightKind !== "none") lightPreset(lightKind === "god_rays" ? "god_rays_on" : lightKind === "spot" ? "spot_on" : lightKind, payT, 0.6, lightKind === "god_rays" ? { camera: camAt(payT), x: wp.x } : { camera: camAt(payT), screen: screenOf(wp.x, wp.y - 150, payT + 0.5), x: wp.x, y: wp.y });
    if (w.rig && w.rig.glow) {
      try {
        w.rig.glow(tl, payT, 0.5, 1);
      } catch (e) {
        warnings.push("glow: " + e.message);
      }
    }
  }
  if (payoff.loser && ents[payoff.loser]) {
    var lo = ents[payoff.loser];
    tl.fromTo(lo.el, { filter: "brightness(1)" }, { filter: "brightness(0.45)", duration: 0.6, ease: "power1.inOut", immediateRender: false }, payT);
  }
  var pushTo = payoff.push_in || 1.06;
  tl.fromTo(camPush, { scale: 1 }, { scale: pushTo, duration: Math.max(0.2, LAST - payT), ease: "sine.inOut", immediateRender: false }, payT);
  var endKind = payoff.end || "black";
  if (endKind === "iris" || endKind === "ring_iris") {
    var irisF = Math.max(fadeF, 8);
    var ip = payoff.winner && ents[payoff.winner] ? (function() {
      var e = ents[payoff.winner];
      var q = trackPos(e, LAST);
      return screenOf(q.x, q.y + (e.headTop + 40) * e.scale, LAST);
    })() : { x: 540, y: 860 };
    var R0 = 1500;
    var iris = div("overlay", document.getElementById("fit"), "pointer-events:none");
    var hole = div("", iris, "position:absolute;left:" + (ip.x - R0) + "px;top:" + (ip.y - R0) + "px;width:" + 2 * R0 + "px;height:" + 2 * R0 + "px;border-radius:50%;box-shadow:0 0 0 3000px #000;" + (endKind === "ring_iris" ? "border:14px solid " + (set.accent || "#F2B33D") + ";box-sizing:border-box;" : ""));
    tl.set(iris, { opacity: 0 }, 0);
    tl.set(iris, { opacity: 1 }, (T.totalFrames - irisF - 1) / FPS);
    tl.fromTo(hole, { width: 2 * R0, height: 2 * R0, left: ip.x - R0, top: ip.y - R0 }, { width: 0, height: 0, left: ip.x, top: ip.y, duration: irisF / FPS, ease: "power2.in", immediateRender: false }, (T.totalFrames - irisF - 1) / FPS);
    tl.set("#black", { opacity: 1 }, tf(T.totalFrames - 1));
  } else if (endKind === "black") {
    tl.fromTo("#black", { opacity: 0 }, { opacity: 1, duration: fadeF / FPS, ease: "none", immediateRender: false }, (T.totalFrames - fadeF - 1) / FPS);
  }
  if (endKind === "question_card") {
    var Q = payoff.question || {};
    var qText = Q.text || "WHO WINS?";
    if (/WHICH ONE ARE YOU/i.test(qText)) {
      warnings.push('question "WHICH ONE ARE YOU?" is not allowed; using WHO WINS?');
      qText = "WHO WINS?";
    }
    var qT = tf(Math.round((Q.at_pct || 0.93) * T.totalFrames));
    var qy = hdr && hdr.y || 160, qs = hdr && hdr.size || 92;
    if (headerNow) tl.to(headerNow, { opacity: 0, duration: 4 / FPS, ease: "none" }, qT - 4 / FPS);
    var qEl = headerEl(qText, Q.highlight || null, qy, qs);
    var qSpans = [];
    Array.prototype.forEach.call(qEl.childNodes, function(sp) {
      var col = sp.style.color;
      sp.textContent.split("").forEach(function(ch) {
        var l = document.createElement("span");
        l.textContent = ch;
        if (col) l.style.color = col;
        qSpans.push(l);
      });
    });
    qEl.textContent = "";
    qSpans.forEach(function(l) {
      qEl.appendChild(l);
    });
    if ((Q.reveal || "type") === "type") qSpans.forEach(function(l, i) {
      tl.set(l, { opacity: 0 }, 0);
      tl.set(l, { opacity: 1 }, tf(Math.round(qT * FPS) + Math.floor(i / 1.3)));
    });
    else {
      tl.set(qEl, { opacity: 0 }, 0);
      tl.fromTo(qEl, { opacity: 0 }, { opacity: 1, duration: 6 / FPS, ease: "none", immediateRender: false }, qT);
    }
    if ((payoff.then || "hold") === "black") tl.fromTo("#black", { opacity: 0 }, { opacity: 1, duration: fadeF / FPS, ease: "none", immediateRender: false }, (T.totalFrames - fadeF - 1) / FPS);
  }
  (function() {
    var STEP = 3, N = Math.ceil(T.totalFrames / STEP) + 1, FY = 1300, GAP = 8, LH = 42;
    function joint(e, name) {
      var g = e.rig && e.rig.el.querySelectorAll("g");
      for (var i2 = 0; g && i2 < g.length; i2++) if (g[i2]._p3j === name) return g[i2];
      return null;
    }
    function pt(node, x, y) {
      var m = node.getCTM();
      return m ? { x: m.a * x + m.c * y + m.e, y: m.b * x + m.d * y + m.f, s: Math.sqrt(m.a * m.a + m.b * m.b) } : null;
    }
    function num(t2, k) {
      return +gsap.getProperty(t2, k) || 0;
    }
    function shown(el0) {
      var o = gsap.getProperty(el0, "opacity");
      return o == null || o === "" ? 1 : +o;
    }
    var chars = [], fixed = [];
    Object.keys(ents).forEach(function(id) {
      var e = ents[id];
      if (e.kind === "char") {
        if (e.rig) chars.push({ e, head: joint(e, "head"), hands: [joint(e, "r_el"), joint(e, "l_el")], off: [], w: [] });
      } else fixed.push(e);
    });
    function labelW(e) {
      var w2 = 0;
      (e.labelInner ? e.labelInner.children : []).length && Array.prototype.forEach.call(e.labelInner.children, function(c) {
        if (shown(c) > 0.05) w2 = Math.max(w2, c.textContent.length * 25 + 6);
      });
      return w2;
    }
    function hit(a2, b) {
      return a2.x0 < b.x1 + GAP && b.x0 < a2.x1 + GAP && a2.y0 < b.y1 + GAP && b.y0 < a2.y1 + GAP;
    }
    var fits = [], i, t;
    for (i = 0; i < N; i++) {
      t = Math.min(i * STEP / FPS, LAST);
      tl.time(i ? t : 2e-3, true);
      var px = num(camPan, "x"), py = num(camPan, "y"), z = num(camZoom, "scale") || 1;
      var placed = [], bounds = [];
      var sx2 = function(x) {
        return 540 + (x + px - 540) * z;
      }, sy2 = function(y) {
        return 960 + (y + py - 960) * z;
      };
      fixed.forEach(function(e) {
        if (shown(e.el) < 0.3) return;
        var x = num(e.el, "x"), y = num(e.el, "y"), sign = /sign|scoreboard/.test(e.spec.type), lw = labelW(e);
        if (sign) {
          var hw = (e.spec.w || e.made && e.made.w || 150) / 2 * e.scale;
          placed.push({ x0: x - hw, x1: x + hw, y0: y + e.top * e.scale, y1: y + e.top * e.scale + 70 });
        }
        if (lw && shown(e.labelRoot) > 0.3) placed.push({ x0: x - lw / 2, x1: x + lw / 2, y0: y + e.top * e.scale - 64 + 60 - LH, y1: y + e.top * e.scale - 4 });
        if (sign || lw) bounds.push({ x0: x - 90, x1: x + 90, y0: y + e.top * e.scale - 50 });
      });
      chars.forEach(function(c) {
        var rx = num(c.e.el, "x"), ry = num(c.e.el, "y"), h = c.head && pt(c.head, 0, -29), vis = shown(c.e.el) > 0.3;
        if (!h) {
          c.off.push([0, c.e.headTop * c.e.scale - 14]);
          return;
        }
        var top = h.y - Math.max(28 * h.s, -c.e.headTop * c.e.scale - 267 * h.s) - 12, w2 = labelW(c.e), x = h.x;
        c.hands.forEach(function(n2) {
          var bb = n2 && n2.getBBox(), q = bb && pt(n2, 0, bb.y + bb.height);
          if (q && q.y < h.y && Math.abs(q.x - h.x) < w2 / 2 + 16) top = Math.max(top - 110 * h.s, Math.min(top, q.y - 20));
        });
        if (vis) bounds.push({ x0: h.x - 60 * h.s, x1: h.x + 60 * h.s, y0: top - LH });
        if (w2 && vis && shown(c.e.labelRoot) > 0.05) {
          var lo2 = 540 - px + (30 - 540) / z / 1.05 + w2 / 2, hi = 540 - px + (1050 - 540) / z / 1.05 - w2 / 2, hx = sx2(h.x);
          if (hx > -20 && hx < 1100 && lo2 < hi) x = clamp(x, lo2, hi);
          var r = { x0: x - w2 / 2, x1: x + w2 / 2, y0: top - LH, y1: top }, k;
          for (var it = 0; it < 8; it++) {
            for (k = 0; k < placed.length && !hit(r, placed[k]); k++) ;
            if (k === placed.length) break;
            r.y1 = placed[k].y0 - GAP - 1;
            r.y0 = r.y1 - LH;
          }
          placed.push(r);
          c.off.push([x - rx, r.y1 - ry, top - ry]);
        } else c.off.push([x - rx, top - ry, top - ry]);
      });
      var f = 1.4;
      bounds.forEach(function(b) {
        var l = sx2(b.x0), r2 = sx2(b.x1), y2 = sy2(b.y0), mid = (l + r2) / 2;
        if (mid < 40 || mid > 1040 || y2 < 0) return;
        f = Math.min(f, 510 / Math.max(1, 540 - l, r2 - 540), (FY - 120) / Math.max(1, FY - y2));
      });
      if (bounds.length) fits.push(f);
    }
    chars.forEach(function(c) {
      if (!c.e.labelInner.children.length) return;
      var o = c.off, lift = o.map(function(_, j2) {
        var m = 0;
        for (var k = Math.max(0, j2 - 4); k <= Math.min(N - 1, j2 + 4); k++) m = Math.min(m, o[k][1] - (o[k][2] == null ? o[k][1] : o[k][2]));
        return m;
      });
      function avg(fn, j2, r) {
        var s0 = 0, n0 = 0;
        for (var k = Math.max(0, j2 - r); k <= Math.min(N - 1, j2 + r); k++) {
          s0 += fn(k);
          n0++;
        }
        return s0 / n0;
      }
      var P = o.map(function(_, j2) {
        return { x: avg(function(k) {
          return o[k][0];
        }, j2, 1), y: avg(function(k) {
          return o[k][2] == null ? o[k][1] : o[k][2];
        }, j2, 1) + avg(function(k) {
          return lift[k];
        }, j2, 3) };
      });
      tl.set(c.e.labelInner, { x: P[0].x, y: P[0].y }, 0);
      for (var j = 1; j < N; j++) {
        if (Math.abs(P[j].x - P[j - 1].x) + Math.abs(P[j].y - P[j - 1].y) < 0.05) {
          P[j] = P[j - 1];
          continue;
        }
        tl.fromTo(c.e.labelInner, { x: P[j - 1].x, y: P[j - 1].y }, { x: P[j].x, y: P[j].y, duration: STEP / FPS, ease: "none", immediateRender: false }, (j - 1) * STEP / FPS);
      }
    });
    fits.sort(function(a2, b) {
      return a2 - b;
    });
    var auto = fits.length ? clamp(fits[Math.floor(fits.length * 0.08)], 1, 1.35) : 1;
    if (lanes.length || S.hud) auto = 1;
    var fit = set.fit === false ? 1 : +set.fit || auto;
    window.P3_FIT = fit;
    tl.set("#fit", { transformOrigin: "540px " + FY + "px", scale: fit }, 0);
    tl.time(0, true);
  })();
  var stills = acts.filter(function(a2) {
    return a2.act === "still" && a2._dur > 0;
  }).map(function(a2) {
    return { t0: a2._t, t1: Math.min(a2._t + a2._dur, LAST) };
  });
  if (stills.length) {
    var master = gsap.timeline({ paused: true }), cursor = 0;
    stills.sort(function(a2, b) {
      return a2.t0 - b.t0;
    }).forEach(function(st2) {
      if (st2.t0 > cursor) master.add(tl.tweenFromTo(cursor, st2.t0, { ease: "none", duration: st2.t0 - cursor }), cursor);
      master.add(tl.tweenFromTo(st2.t0, st2.t0 + 1e-4, { ease: "none", duration: st2.t1 - st2.t0 }), st2.t0);
      cursor = st2.t1;
    });
    master.add(tl.tweenFromTo(cursor, TOTAL, { ease: "none", duration: TOTAL - cursor }), cursor);
    window.P3_STILLS = stills;
    tl = master;
  }
  window.__timelines["main"] = tl;
  if (warnings.length && window.console) console.warn("[P3] " + warnings.join("\n[P3] "));
})();
