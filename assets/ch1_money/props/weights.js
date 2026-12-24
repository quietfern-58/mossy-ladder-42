(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken;
  S.registerProp("ch1_money/weights", function(s, k) {
    var w = s.w || 260, h = s.h || 230, o = "#0D1016", st = "#8B94A6", y, i;
    k.shadow(w);
    [-1, 1].forEach(function(d) {
      el("path", { d: "M" + d * w * 0.46 + ",0 L" + d * w * 0.4 + "," + -h, stroke: o, "stroke-width": 22, "stroke-linecap": "round" }, k.body);
      el("path", { d: "M" + d * w * 0.46 + ",0 L" + d * w * 0.4 + "," + -h, stroke: "#4A5262", "stroke-width": 13, "stroke-linecap": "round" }, k.body);
    });
    [0.34, 0.82].forEach(function(f, r) {
      y = -h * f;
      el("rect", { x: -w / 2, y, width: w, height: 15, rx: 4, fill: "#5B6476", stroke: o, "stroke-width": 4 }, k.body);
      for (i = 0; i < 3; i++) {
        var x = (i - 1) * w * 0.31, q = w * 0.045, hh = r ? 46 : 58, c = r ? "#E0A92E" : "#30353F";
        el("rect", { x: x - w * 0.09, y: y - hh / 2 - 6, width: w * 0.18, height: 12, fill: st, stroke: o, "stroke-width": 3 }, k.body);
        [-1, 1].forEach(function(d) {
          el("rect", { x: x + d * w * 0.095 - q, y: y - hh, width: 2 * q, height: hh, rx: 6, fill: c, stroke: o, "stroke-width": 4 }, k.body);
        });
      }
    });
    return { top: -h, outline: [[-w / 2, 0], [-w / 2, -h * 1.05], [w / 2, -h * 1.05], [w / 2, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
