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
  S.registerProp("ch1_money/ff_table", function(s, k) {
    var q = kit(k.body), i, j;
    var w = +(s.w || 180), h = +(s.h || 92), c = s.color || "#A8703A";
    k.shadow(w);
    [-1, 1].forEach(function(d) {
      q.R(d * (w / 2 - 20) - 8, -h + 10, 16, h - 10, darken(c, 0.3), L);
    });
    q.R(-w / 2, -h, w, 20, c, { rx: 5, stroke: O, "stroke-width": 5 });
    q.R(-w / 2 + 6, -h + 3, w - 12, 5, mix(c, "#ffffff", 0.4));
    return { top: -h, outline: box(w, h) };
  });
})(typeof window !== "undefined" ? window : globalThis);
