(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#170A12", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", PI = Math.PI;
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
  S.registerProp("ch1_money/ph_slab", function(s, k) {
    var t = T(k.body), P = t.P, st = { stroke: OL, "stroke-width": 7, "stroke-linejoin": "round" }, w = s.kind === "edge" ? 130 : 150, c = +(s.crack || 0);
    P("M0,0 H" + w + " L" + (w - 12) + ",34 L" + w * 0.6 + ",54 L" + w * 0.3 + ",72 L0,86 Z", "#7A3B3A", st);
    if (s.kind === "edge") {
      P("M0,0 H" + w + " v20 H0 Z", "#6E7B4E", st);
      for (var i = 0; i < 4; i++) P("M" + (14 + i * 29) + ",-3 l6,-17 l7,17 Z", "#8A9A60", { stroke: OL, "stroke-width": 3 });
    }
    if (c > 0) P("M10,-4 l12,22 l-10,18 l14,20", "none", { stroke: OL, "stroke-width": 6, "stroke-linejoin": "round" });
    if (c > 1) P("M14,16 l30,10 l-6,18 M6,34 l-14,20 l8,24 M40,0 l8,18", "none", { stroke: OL, "stroke-width": 6, "stroke-linejoin": "round" });
    return { top: -20, w, h: 90, noLabel: true, outline: [[0, 86], [0, 0], [w, 0], [w, 40]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
