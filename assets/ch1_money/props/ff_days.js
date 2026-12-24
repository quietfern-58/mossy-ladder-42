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
  S.registerProp("ch1_money/ff_days", function(s, k) {
    var q = kit(k.body), i, j;
    var w = 236, h = 176, c = s.hot ? "#C8323C" : "#1D2740";
    q.R(-w / 2, -h, w, h, "#F4EDE0", { rx: 14, stroke: O, "stroke-width": 6 });
    q.R(-w / 2 + 3, -h + 3, w - 6, 50, c, { rx: 11 });
    q.T(0, -h + 42, "DAYS", 40, "#FFF6E6", { "letter-spacing": 4 });
    q.T(0, -16, String(s.n), 114, c);
    [-60, 60].forEach(function(x) {
      q.R(x - 6, -h - 14, 12, 26, "#A9B4C6", { rx: 5, stroke: O, "stroke-width": 3 });
    });
    return { top: -h, noLabel: true, outline: box(w, h) };
  });
})(typeof window !== "undefined" ? window : globalThis);
