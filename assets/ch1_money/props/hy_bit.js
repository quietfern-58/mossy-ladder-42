(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#0B0D1C", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", PI = Math.PI;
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
  S.registerProp("ch1_money/hy_bit", function(s, k) {
    var G = el("g", {}, k.body), t = T(G), R = t.R, P = t.P, C = t.C, i, K = s.kind, st = { stroke: OL, "stroke-width": 5, "stroke-linejoin": "round" }, coin = function(t2, x, y, r2) {
      t2.C(x, y, r2, "#F2B33D", { stroke: OL, "stroke-width": 4 });
      t2.C(x, y, r2 * 0.55, "#FFE08A");
    };
    if (K === "crown") {
      P("M-28,0 L-34,-36 L-14,-18 L0,-42 L14,-18 L34,-36 L28,0 Z", "#F2B33D", st);
      return box(68, 42);
    }
    if (K === "heap") {
      var n = 0, r;
      for (r = 0; r < 4; r++) for (i = 0; i < 6 - r; i++) coin(t, (i - (5 - r) / 2) * 27, -13 - r * 19, 14);
      return box(166, 90);
    }
    if (K === "sack") {
      P("M-40,0 Q-62,-54 -14,-76 L-24,-98 H24 L14,-76 Q62,-54 40,0 Z", "#D9B27A", st);
      P("M-18,-76 H18", "none", { stroke: "#8A5A36", "stroke-width": 9 });
      coin(t, 0, -36, 15);
      return box(104, 98);
    }
    if (K === "flat") {
      P("M-62,0 L-54,-13 H54 L62,0 Z", "#CFE6F2", { stroke: "#F4FAFF", "stroke-width": 5, opacity: 0.9 });
      P("M-36,-13 l10,13 M4,-13 l-8,13 M34,-13 l6,13", "none", { stroke: OL, "stroke-width": 3 });
      return box(124, 14);
    }
    if (K === "chain") {
      P("M-26,-30 Q0,34 26,-30", "none", { stroke: OL, "stroke-width": 13, "stroke-linecap": "round" });
      P("M-26,-30 Q0,34 26,-30", "none", { stroke: "#F2B33D", "stroke-width": 7, "stroke-linecap": "round", "stroke-dasharray": "3 10" });
      C(0, 6, 11, "#F2B33D", st);
      return box(60, 50);
    }
    if (K === "shades") {
      R(-34, -22, 30, 22, "#1B1420", { rx: 6, stroke: "#E3B54A", "stroke-width": 5 });
      R(4, -22, 30, 22, "#1B1420", { rx: 6, stroke: "#E3B54A", "stroke-width": 5 });
      return box(74, 24);
    }
    if (K === "wire") {
      P("M0,0 q14,20 0,38 q-14,20 0,38 q14,20 0,38 V130", "none", { stroke: OL, "stroke-width": 11 });
      P("M0,0 q14,20 0,38 q-14,20 0,38 q14,20 0,38 V130", "none", { stroke: "#C9CED8", "stroke-width": 5 });
      coin(t, 0, 146, 17);
      later(function(tl) {
        for (var n2 = 0; n2 < 9; n2++) tl.fromTo(G, { rotation: (n2 % 2 ? 1 : -1) * 16 * Math.pow(0.86, n2), svgOrigin: "0 0" }, { rotation: (n2 % 2 ? -1 : 1) * 16 * Math.pow(0.86, n2 + 1), svgOrigin: "0 0", duration: 0.4, ease: "sine.inOut", immediateRender: false }, s.at + n2 * 0.4);
      });
      return { top: 0, w: 40, h: 165, noLabel: true, outline: [[-18, 165], [-18, 0], [18, 0], [18, 165]] };
    }
    var N = s.n || 10;
    for (i = 0; i < N; i++) (function(i2) {
      var g = el("g", {}, G);
      coin(T(g), 0, 0, 16);
      g.style.opacity = "0";
      var t0 = s.at + i2 * (s.gap || 0.045), x = s.dx * (0.45 + 0.75 * (i2 * 7 % N) / N), up = 120 + i2 * 67 % 170, f = 0.62 + i2 % 4 * 0.07, y1 = s.dy + 3 - i2 % 3 * 9;
      later(function(tl) {
        var O = { immediateRender: false };
        tl.set(g, { opacity: 0 }, 0);
        tl.set(g, { opacity: 1 }, t0);
        tl.fromTo(g, { x: 0 }, Object.assign({ x, duration: f, ease: "none" }, O), t0);
        tl.fromTo(g, { y: 0 }, Object.assign({ y: -up, duration: f * 0.45, ease: "power2.out" }, O), t0);
        tl.fromTo(g, { y: -up }, Object.assign({ y: y1, duration: f * 0.55, ease: "power2.in" }, O), t0 + f * 0.45);
        tl.set(g, { opacity: 0 }, s.end);
      });
    })(i);
    return { top: -40, w: 40, h: 40, noLabel: true, outline: [[-20, 0], [-20, -40], [20, -40], [20, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
