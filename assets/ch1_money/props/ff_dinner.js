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
  S.registerProp("ch1_money/ff_dinner", function(s, k) {
    var q = kit(k.body), i, j;
    if (s.splat) {
      q.P("M-56,0 q10,-10 30,-6 q14,-14 34,-4 q24,-8 48,10 Z", "#6FA84E", L);
      q.P("M-50,-4 l30,-16 6,14 Z M10,-6 l34,-10 4,14 Z", "#EAF0F2", L);
      return { top: -22, outline: box(110, 22) };
    }
    q.E(0, -6, 46, 9, "#EAF0F2", L);
    q.P("M-24,-10 q0,-26 24,-26 q24,0 24,26 Z", "#C9883E", L);
    [[26, -13], [32, -10], [-32, -11]].forEach(function(p) {
      q.C(p[0], p[1], 5, "#6FA84E", { stroke: O, "stroke-width": 2 });
    });
    return { top: -36, outline: box(92, 36) };
  });
})(typeof window !== "undefined" ? window : globalThis);
