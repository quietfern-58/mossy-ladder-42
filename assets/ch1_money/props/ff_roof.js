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
  S.registerProp("ch1_money/ff_roof", function(s, k) {
    var q = kit(k.body), i, j;
    q.R(1462, 262, 74, 150, "#A8503A", L);
    q.R(1450, 246, 98, 26, "#5E2A20", L);
    q.P("M618,566 L1180,268 L1742,566 Z", "#7A3A4A", L);
    for (i = 0; i < 6; i++) {
      var y = 340 + i * 38, hw = (y - 268) / 298 * 562 - 26;
      q.R(1180 - hw, y, hw * 2, 4, "#4E2230");
      for (j = -hw + 20 + i % 2 * 24; j < hw - 10; j += 48) q.R(1180 + j, y, 4, Math.min(36, 560 - y), "#4E2230", { opacity: 0.8 });
    }
    q.P("M590,574 L1180,256 L1770,574 L1740,584 L1180,286 L620,584 Z", "#C7624A", L);
    q.R(612, 556, 1136, 16, "#E9DCC4", L);
    [850, 1510].forEach(function(x) {
      q.C(x, 510, 27, "#FFD27A", L);
      q.R(x - 3, 483, 6, 54, O);
      q.R(x - 27, 507, 54, 6, O);
    });
    q.P("M1036,566 h108 l-16,34 h-76 Z", "#D9A23A", L);
    q.R(1030, 556, 120, 14, "#F2C860", L);
    return { top: 0, noLabel: true, outline: [[618, 566], [1180, 268], [1742, 566]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
