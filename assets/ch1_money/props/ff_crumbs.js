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
  S.registerProp("ch1_money/ff_crumbs", function(s, k) {
    var q = kit(k.body), i, j;
    for (i = 0; i < 16; i++) {
      var x = -65 + i * 47 % 130, y = -(i * 71 % 130), z = (s.big ? 7 : 3) + i % 4 * (s.big ? 3 : 1.5);
      q.P("M" + (x - z) + "," + y + " l" + z + "," + -z + " " + z + "," + z * 0.8 + " " + -z * 0.7 + "," + z + " Z", i % 3 ? "#C9B8A4" : "#8A6A54", { stroke: O, "stroke-width": 1.5 });
    }
    return { top: -130, outline: box(130, 130) };
  });
})(typeof window !== "undefined" ? window : globalThis);
