(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken;
  S.registerProp("ch1_money/coin", function(s, k) {
    var r = (s.w || 46) / 2;
    el("circle", { cx: 0, cy: -r, r, fill: "#F2B33D", stroke: "#5A3A0C", "stroke-width": 4 }, k.body);
    el("circle", { cx: 0, cy: -r, r: r * 0.66, fill: "none", stroke: "#A8741C", "stroke-width": 3 }, k.body);
    el("rect", { x: -r * 0.12, y: -r * 1.4, width: r * 0.24, height: r * 0.8, rx: 2, fill: "#A8741C" }, k.body);
    el("path", { d: "M" + -r * 0.6 + "," + -r * 1.45 + " A" + r * 0.75 + "," + r * 0.75 + " 0 0 1 0," + -r * 1.76, fill: "none", stroke: "#FFE9A8", "stroke-width": 4, "stroke-linecap": "round" }, k.body);
    return { top: -2 * r, outline: [[-r, 0], [-r, -2 * r], [r, -2 * r], [r, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
