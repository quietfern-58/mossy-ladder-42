(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#141E33", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", PI = Math.PI;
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
  S.registerProp("ch1_money/db_lobby", function(s, k) {
    var t = T(k.body), R = t.R, P = t.P, C = t.C, i, j, x, y, a = s.hole[0], b = s.hole[1];
    R(-900, -3e3, 1800, 1900, k.vgrad("#5C86B8", "#BFD8EE"));
    [[-620, -1420], [-250, -1560], [160, -1440], [520, -1590]].forEach(function(q) {
      P("M" + q[0] + "," + q[1] + " q18,-52 84,-40 q36,-50 98,-10 q70,-18 86,42 q36,4 36,12 Z", "#FFFFFF", { opacity: 0.75 });
    });
    R(-900, -1186, 1800, 1190, k.vgrad("#2B3C5E", "#3A5078"));
    for (i = -8; i < 9; i++) for (j = 0; j < 6; j++) {
      x = i * 106 - 48;
      y = -(j + 1) * 150 + 6;
      R(x, y, 98, 140, (i + j) % 2 ? "#4A6087" : "#506890", { rx: 7, stroke: "#1E2B47", "stroke-width": 4 });
      R(x + 20, y + 24, 58, 13, "#16213A", { rx: 5, stroke: "#C9A45A", "stroke-width": 3 });
      C(x + 49, y + 100, 6, "#C9A45A");
      R(x + 32, y + 54, 34, 14, "#C9A45A", { rx: 3, opacity: 0.75 });
    }
    R(-900, -924, 1800, 22, "#1E2B47");
    R(-900, -930, 1800, 9, "#C9A45A", { opacity: 0.8 });
    [[-900, a], [b, 900]].forEach(function(q) {
      R(q[0], -1222, q[1] - q[0], 40, "#1E2B47");
      R(q[0], -1240, q[1] - q[0], 22, "#F4F9FF", { rx: 10 });
    });
    R(a - 8, -1244, 10, 64, "#C98A4B", { stroke: OL, "stroke-width": 3 });
    R(b - 2, -1244, 10, 64, "#C98A4B", { stroke: OL, "stroke-width": 3 });
    R(-900, 0, 1800, 900, k.vgrad("#8C97AE", "#566079"));
    for (i = 0; i < 6; i++) R(-900, 26 + i * i * 14 + i * 28, 1800, 4, "#6C7791");
    for (i = -9; i < 10; i++) P("M" + i * 100 + ",0 L" + i * 240 + ",900", "none", { stroke: "#6C7791", "stroke-width": 4 });
    R(-900, -8, 1800, 10, OL);
    return { top: -1300, noLabel: true, outline: [[-900, 900], [-900, -1300], [900, -1300], [900, 900]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
