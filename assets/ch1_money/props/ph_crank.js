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
  S.registerProp("ch1_money/ph_crank", function(s, k) {
    var G = el("g", {}, k.body), t = T(G), st = { stroke: OL, "stroke-width": 6, "stroke-linejoin": "round" }, keys = s.keys || [[0, 0]];
    t.C(0, 0, 46, "#B98A5A", st);
    for (var i = 0; i < 5; i++) t.C(0, 0, 38 - i * 7, "none", { stroke: "#8A5A36", "stroke-width": 3 });
    t.R(-8, -78, 16, 84, "#C9CED8", st);
    t.C(0, -78, 13, "#E2413B", st);
    t.C(0, 0, 9, OL);
    G.setAttribute("transform", "rotate(" + keys[0][1] + ")");
    later(function(tl) {
      steps(tl, G, keys, function(q) {
        return { rotation: q[1], svgOrigin: "0 0" };
      });
    });
    return { top: -90, w: 180, h: 180, noLabel: true, outline: [[-46, 46], [-46, -46], [46, -46], [46, 46]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
