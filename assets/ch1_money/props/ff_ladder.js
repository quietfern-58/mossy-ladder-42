(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, O = "#150B12";
  function A(o, d) {
    return Object.assign(d, o || {});
  }
  function kit(B) {
    return { R: function(x, y, w, h, f, o) {
      return el("rect", A(o, { x, y, width: w, height: h, fill: f }), B);
    }, P: function(d, f, o) {
      return el("path", A(o, { d, fill: f }), B);
    }, C: function(x, y, r, f, o) {
      return el("circle", A(o, { cx: x, cy: y, r, fill: f }), B);
    }, E: function(x, y, rx, ry, f, o) {
      return el("ellipse", A(o, { cx: x, cy: y, rx, ry, fill: f }), B);
    }, G: function(t) {
      return kit(el("g", { transform: t }, B));
    }, T: function(x, y, t, z, f, o) {
      el("text", A(o, { x, y, "text-anchor": "middle", "font-size": z, "font-weight": 900, "font-family": "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", fill: f }), B).textContent = t;
    } };
  }
  function box(w, h) {
    return [[-w / 2, 0], [-w / 2, -h], [w / 2, -h], [w / 2, 0]];
  }
  var L = { stroke: O, "stroke-width": 5, "stroke-linejoin": "round" };
  S.registerProp("ch1_money/ff_ladder", function(s, k) {
    var q = kit(k.body), i, j;
    var w = 62, h = +(s.h || 470), c = "#D9B27A";
    if (s.heap) {
      k.shadow(150);
      ["M-74,-6 q30,-36 74,-20 t74,12", "M-66,-18 q50,-30 70,-6 t60,-16"].forEach(function(p) {
        q.P(p, "none", { stroke: O, "stroke-width": 15 });
        q.P(p, "none", { stroke: c, "stroke-width": 8 });
      });
      for (i = 0; i < 5; i++) q.G("translate(" + (-52 + i * 26) + "," + (-16 - i % 2 * 12) + ") rotate(" + (i * 37 % 60 - 30) + ")").R(-32, -6, 64, 12, "#A8703A", { rx: 5, stroke: O, "stroke-width": 4 });
      return { top: -40, outline: box(150, 40) };
    }
    [-w / 2 + 5, w / 2 - 5].forEach(function(x) {
      q.R(x - 5, -h, 10, h, c, { stroke: O, "stroke-width": 4 });
    });
    for (j = -18; j > -h + 6; j -= 44) q.R(-w / 2 - 6, j - 6, w + 12, 13, "#A8703A", { rx: 5, stroke: O, "stroke-width": 4 });
    return { top: -h, outline: box(w + 12, h) };
  });
})(typeof window !== "undefined" ? window : globalThis);
