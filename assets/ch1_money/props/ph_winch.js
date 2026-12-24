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
  S.registerProp("ch1_money/ph_winch", function(s, k) {
    var t = T(k.body), R = t.R, P = t.P, C = t.C, st = { stroke: OL, "stroke-width": 7, "stroke-linejoin": "round" };
    P("M-52,0 L-20,-60 H20 L52,0 Z", "#5D6377", st);
    R(-15, -500, 30, 450, "#7A8096", st);
    P("M0,-400 L150,-478", "none", { stroke: OL, "stroke-width": 24 });
    P("M0,-400 L150,-478", "none", { stroke: "#7A8096", "stroke-width": 12 });
    R(-40, -506, 446, 26, "#7A8096", st);
    for (var i = 0; i < 9; i++) C(-20 + i * 48, -493, 4, OL);
    C(390, -470, 22, "#C9CED8", st);
    C(390, -470, 6, OL);
    R(-46, -262, 92, 96, "#E3B54A", st);
    R(-7, -246, 14, 46, OL, { rx: 6 });
    R(-32, -190, 64, 12, "#B0801E");
    return { top: -506, noLabel: true, outline: [[-52, 0], [-40, -506], [406, -506], [52, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
