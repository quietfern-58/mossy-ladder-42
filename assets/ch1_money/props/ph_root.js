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
  S.registerProp("ch1_money/ph_root", function(s, k) {
    var t = T(k.body), b = [0, 34, 74][+(s.bend || 0)], d = s.snapped ? "M-14,-18 Q30,-22 56,4 l-8,8 l10,8 Q24,22 -14,20 Z" : "M-14,-20 Q70,-32 190," + (24 + b) + " q10,8 -4,14 Q80," + (4 + b * 0.4) + " -14,20 Z", st = { stroke: OL, "stroke-width": 6, "stroke-linejoin": "round" };
    if (!s.snapped) {
      t.P("M70," + (-4 + b * 0.2) + " q20,40 6,66 M120," + (8 + b * 0.5) + " q26,24 20,52", "none", { stroke: OL, "stroke-width": 12, "stroke-linecap": "round" });
      t.P("M70," + (-4 + b * 0.2) + " q20,40 6,66 M120," + (8 + b * 0.5) + " q26,24 20,52", "none", { stroke: "#B98A5A", "stroke-width": 5, "stroke-linecap": "round" });
    }
    t.P(d, "#B98A5A", st);
    if (b > 40) t.P("M20,-16 l8,14 l-8,10", "none", { stroke: OL, "stroke-width": 5 });
    return box(200, 60);
  });
})(typeof window !== "undefined" ? window : globalThis);
