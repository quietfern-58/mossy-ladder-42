(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken;
  S.registerProp("ch1_money/slide", function(s, k) {
    var tx = s.tx || 320, ty = s.ty || 500, c = s.color || "#F2C94C", cy = Math.min(0, ty) - 80;
    var d = "M0,0 Q" + tx / 2 + "," + cy + " " + tx + "," + ty;
    el("path", { d, fill: "none", stroke: c, "stroke-width": 46, "stroke-linecap": "round", opacity: 0.16 }, k.body);
    el("path", { d, fill: "none", stroke: darken(c, 0.55), "stroke-width": 26, "stroke-linecap": "round" }, k.body);
    el("path", { d, fill: "none", stroke: c, "stroke-width": 14, "stroke-linecap": "round" }, k.body);
    for (var i = 0; i <= 8; i++) {
      var t = i / 8, x = tx * t, y = 2 * t * (1 - t) * cy + t * t * ty;
      el("circle", { cx: x, cy: y, r: 9, fill: "#FFF3C4" }, k.body);
    }
    return { top: -60, outline: [[0, 0], [tx, ty], [tx, ty + 20], [0, 20]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
