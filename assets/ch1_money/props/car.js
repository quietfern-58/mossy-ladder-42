(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken;
  S.registerProp("ch1_money/car", function(s, k) {
    var w = s.w || 460, c = s.color || "#D6409F", o = "#140A1C", h = w * 0.3;
    k.shadow(w);
    el("path", { d: "M" + -w * 0.5 + "," + -h * 0.35 + " L" + -w * 0.47 + "," + -h * 0.85 + " L" + -w * 0.2 + "," + -h * 0.8 + " L" + -w * 0.14 + "," + -h * 0.62 + " L" + w * 0.08 + "," + -h * 0.62 + " L" + w * 0.2 + "," + -h * 0.78 + " L" + w * 0.44 + "," + -h * 0.6 + " L" + w * 0.5 + "," + -h * 0.35 + " L" + w * 0.48 + "," + -h * 0.18 + " L" + -w * 0.48 + "," + -h * 0.18 + " Z", fill: c, stroke: o, "stroke-width": 7, "stroke-linejoin": "round" }, k.body);
    el("line", { x1: w * 0.1, y1: -h * 0.66, x2: w * 0.03, y2: -h * 1.12, stroke: "#BFE3FF", "stroke-width": 7, "stroke-linecap": "round", opacity: 0.85 }, k.body);
    el("line", { x1: -w * 0.46, y1: -h * 0.48, x2: w * 0.47, y2: -h * 0.4, stroke: mix(c, "#ffffff", 0.5), "stroke-width": 5, opacity: 0.8 }, k.body);
    el("circle", { cx: w * 0.46, cy: -h * 0.42, r: w * 0.022, fill: "#FFF3C4" }, k.body);
    [-0.3, 0.3].forEach(function(f) {
      el("circle", { cx: w * f, cy: -h * 0.2, r: w * 0.075, fill: "#15131C", stroke: o, "stroke-width": 5 }, k.body);
      el("circle", { cx: w * f, cy: -h * 0.2, r: w * 0.036, fill: "#F2B33D" }, k.body);
    });
    return { top: -h * 1.15, outline: [[-w / 2, 0], [-w / 2, -h], [w / 2, -h], [w / 2, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
