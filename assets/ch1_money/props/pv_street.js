(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#1B1730", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", PI = Math.PI;
  function T(G) {
    return { R: function(x, y, w, h, f, o) {
      return el("rect", Object.assign({ x, y, width: w, height: h, fill: f }, o || {}), G);
    }, P: function(d, f, o) {
      return el("path", Object.assign({ d, fill: f }, o || {}), G);
    }, C: function(x, y, r, f, o) {
      return el("circle", Object.assign({ cx: x, cy: y, r, fill: f }, o || {}), G);
    }, X: function(x, y, s, f, t, o) {
      el("text", Object.assign({ x, y, "text-anchor": "middle", "font-size": s, "font-weight": 900, "font-family": FONT, fill: f }, o || {}), G).textContent = t;
    } };
  }
  function box(w, h) {
    return { top: -h, w, h, noLabel: true, outline: [[-w / 2, 0], [-w / 2, -h], [w / 2, -h], [w / 2, 0]] };
  }
  function later(f) {
    Promise.resolve().then(function() {
      var tl = root.__timelines && root.__timelines.main;
      if (tl) f(tl);
    });
  }
  function steps(tl, e, keys, f) {
    tl.set(e, f(keys[0]), 0);
    for (var n = 1; n < keys.length; n++) {
      var a = keys[n - 1], b = keys[n];
      if (b[0] - a[0] > 0) tl.fromTo(e, f(a), Object.assign({ duration: b[0] - a[0], ease: "none", immediateRender: false }, f(b)), a[0]);
    }
  }
  function show(e, t0, t1) {
    e.style.opacity = t0 > 0 ? "0" : "1";
    later(function(tl) {
      tl.set(e, { opacity: t0 > 0 ? 0 : 1 }, 0);
      if (t0 > 0) tl.set(e, { opacity: 1 }, t0);
      if (t1) tl.set(e, { opacity: 0 }, t1);
    });
  }
  function rnd(i, k) {
    var v = Math.sin(i * 127.1 + (k || 1) * 311.7) * 43758.5453;
    return v - Math.floor(v);
  }
  function ss(u) {
    u = Math.max(0, Math.min(1, u));
    return u * u * (3 - 2 * u);
  }
  function env(G, w, h, tone, stamp) {
    var t = T(G), a = tone === "paid" ? "#E8FBEF" : "#FBF7EE", c = tone === "paid" ? "#1F9D57" : "#E0322F";
    t.R(-w / 2, -h / 2, w, h, a, { rx: 4, stroke: OL, "stroke-width": 3.5 });
    t.P("M" + (-w / 2 + 3) + "," + (-h / 2 + 3) + " L0," + h * 0.08 + " L" + (w / 2 - 3) + "," + (-h / 2 + 3), "none", { stroke: "#AEB6C6", "stroke-width": 3, "stroke-linejoin": "round" });
    if (stamp) {
      var g = el("g", { transform: "translate(0," + h * 0.17 + ") rotate(-7)" }, G), q = T(g), f = h * 0.4;
      q.R(-w * 0.36, -f * 0.62, w * 0.72, f * 1.2, c, { rx: 4 });
      q.X(0, f * 0.3, f * 0.92, "#FFFFFF", stamp);
      return g;
    }
  }
  var ST = { stroke: OL, "stroke-width": 5, "stroke-linejoin": "round" };
  function so(o) {
    return Object.assign({}, ST, o || {});
  }
  function coin(G, x, y, r) {
    var g = el("g", {}, G), t = T(g);
    t.C(x, y, r, "#F2B33D", { stroke: "#8E5F14", "stroke-width": 2.4 });
    t.C(x, y, r * 0.62, "none", { stroke: "#FFE08A", "stroke-width": 2.6 });
    return g;
  }
  function wheel(G, x, y, r, c) {
    var g = el("g", {}, G), t = T(g), i;
    for (i = 0; i < 6; i++) t.P("M" + x + "," + y + " L" + (x + Math.cos(i * 1.047) * r * 1.22) + "," + (y + Math.sin(i * 1.047) * r * 1.22), "none", { stroke: OL, "stroke-width": r * 0.3, "stroke-linecap": "round" });
    for (i = 0; i < 6; i++) t.P("M" + x + "," + y + " L" + (x + Math.cos(i * 1.047) * r * 1.22) + "," + (y + Math.sin(i * 1.047) * r * 1.22), "none", { stroke: c, "stroke-width": r * 0.16, "stroke-linecap": "round" });
    t.C(x, y, r * 0.78, "none", { stroke: OL, "stroke-width": r * 0.32 });
    t.C(x, y, r * 0.78, "none", { stroke: c, "stroke-width": r * 0.18 });
    t.C(x, y, r * 0.28, c, so({ "stroke-width": r * 0.08 }));
    return g;
  }
  S.registerProp("ch1_money/pv_street", function(s, k) {
    var t = T(k.body), R = t.R, P = t.P, C = t.C, i, j, x, e = s.edge, a = s.wall[0], b = s.wall[1], p = s.p;
    R(-900, -1900, 3600, 1900, k.vgrad("#17204A", "#4A4F86"));
    for (i = 0; i < 12; i++) {
      var bh = 190 + rnd(i, 4) * 260;
      x = -60 + i * 128;
      R(x, -bh, 122, bh, i % 2 ? "#232B57" : "#2A3364");
      P("M" + (x - 8) + "," + -bh + " L" + (x + 61) + "," + (-bh - 62) + " L" + (x + 130) + "," + -bh + " Z", "#1C2349");
      for (j = 0; j < 4; j++) if (rnd(i * 5 + j, 2) > 0.4) R(x + 22 + j % 2 * 46, -bh + 34 + Math.floor(j / 2) * 62, 28, 34, "#FFD98A", { opacity: 0.85 });
    }
    var rg = el("g", {}, k.body), rt = T(rg);
    for (i = 0; i < 80; i++) {
      x = -100 + rnd(i, 7) * 1500;
      var y = -1700 + rnd(i, 8) * 1200;
      rt.P("M" + x + "," + y + " l-9," + (34 + rnd(i, 9) * 30), "none", { stroke: "#B9CCF5", "stroke-width": 3, opacity: 0.45, "stroke-linecap": "round" });
    }
    later(function(tl) {
      for (var n = 0; n < 60; n++) tl.fromTo(rg, { y: 0, x: 0 }, { y: 480, x: -96, duration: 0.65, ease: "none", immediateRender: false }, n * 0.65);
    });
    R(-900, 0, 3600, 1300, k.vgrad("#3A4170", "#262B52"));
    for (i = 0; i < 16; i++) {
      x = -120 + i * 92;
      R(x, 40 + i % 4 * 46, 60, 7, "#FFC98A", { opacity: 0.28, rx: 4 });
    }
    P("M60,60 H380 L330,300 H20 Z", "#FFB765", { opacity: 0.16 });
    P("M560,60 H980 L1040,320 H520 Z", "#FFD98A", { opacity: 0.16 });
    R(-900, -760, 900 + e - 66, 760 - p, "#2F7F86", ST);
    for (i = 0; i < 11; i++) P("M-900," + (-p - 60 - i * 62) + " H" + (e - 66), "none", { stroke: "#256970", "stroke-width": 5 });
    R(60, -p - 330, 128, 330, "#8E4A2A", so({ rx: 5 }));
    R(80, -p - 300, 88, 108, "#FFD98A", so({ rx: 4, "stroke-width": 4 }));
    C(174, -p - 150, 8, "#F2B33D", so({ "stroke-width": 3 }));
    P("M-900,-760 H" + (e + 8) + " L" + (e - 34) + ",-830 H-900 Z", "#7A3B4A", ST);
    R(e - 20, -758, 17, 758 - p, "#F4E4CF", so({ "stroke-width": 4 }));
    R(-900, -p, 900 + e, p + 2, "#B9774A", ST);
    R(-900, -p, 900 + e, 15, "#D9975F", { stroke: OL, "stroke-width": 4 });
    for (i = 0; i < 9; i++) P("M" + (e - 60 - i * 96) + "," + (-p + 17) + " V0", "none", { stroke: "#8E5432", "stroke-width": 4 });
    R(a, -780, b - a, 780, "#E9B65E", ST);
    for (i = 0; i < 9; i++) P("M" + a + "," + (-90 - i * 78) + " H" + b, "none", { stroke: "#D39C44", "stroke-width": 5 });
    P("M" + (a - 34) + ",-776 H" + (b + 44) + " L" + (b - 10) + ",-860 H" + (a + 20) + " Z", "#5A2F6B", ST);
    [[214, -p - 372], [s.light, -p - 585]].forEach(function(q) {
      P("M" + (q[0] - 12) + "," + (q[1] - 32) + " h24", "none", { stroke: OL, "stroke-width": 8 });
      R(q[0] - 19, q[1] - 28, 38, 46, "#FFE2A0", so({ rx: 9, "stroke-width": 4 }));
      C(q[0], q[1], 120, "#FFB765", { opacity: 0.16 });
      C(q[0], q[1], 62, "#FFD98A", { opacity: 0.24 });
    });
    var g0 = e + 4, g1 = a - 14;
    R(g0, -4, g1 - g0, 44, "#141833", so({ "stroke-width": 4 }));
    R(g0 + 4, 16, g1 - g0 - 8, 22, "#5B7FC7", { opacity: 0.9 });
    var w = el("g", {}, k.body), wt = T(w);
    for (i = 0; i < 3; i++) wt.R(g0 + 6 + i * 18, 21 + i % 2 * 7, 12, 4, "#DCE8FF", { rx: 2 });
    later(function(tl) {
      for (var n = 0; n < 90; n++) tl.fromTo(w, { x: 0 }, { x: 10, duration: 0.4, ease: "none", immediateRender: false }, n * 0.4);
    });
    return { top: -1900, noLabel: true, outline: [[-900, 1200], [-900, -1900], [2700, -1900], [2700, 1200]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
