(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken;
  S.registerProp("ch1_money/bag", function(s, k) {
    var w = s.w || 84, h = s.h || 100, c = s.color || "#C04FB8", o = darken(c, 0.65);
    el("path", { d: "M" + -w * 0.22 + "," + -h + " C" + -w * 0.22 + "," + -h * 1.34 + " " + w * 0.22 + "," + -h * 1.34 + " " + w * 0.22 + "," + -h, fill: "none", stroke: "#F2EEE4", "stroke-width": 6, "stroke-linecap": "round" }, k.body);
    el("path", { d: "M" + -w / 2 + "," + -h + " L" + w / 2 + "," + -h + " L" + w * 0.44 + ",0 L" + -w * 0.44 + ",0 Z", fill: c, stroke: o, "stroke-width": 5, "stroke-linejoin": "round" }, k.body);
    el("path", { d: "M" + w * 0.2 + "," + (-h + 3) + " L" + (w / 2 - 3) + "," + (-h + 3) + " L" + (w * 0.44 - 3) + ",-3 L" + w * 0.2 + ",-3 Z", fill: darken(c, 0.25) }, k.body);
    el("rect", { x: -w * 0.42, y: -h * 0.62, width: w * 0.6, height: h * 0.16, rx: 4, fill: s.stripe || "#F2EEE4", opacity: 0.9 }, k.body);
    return { top: -h * 1.3, outline: [[-w / 2, 0], [-w / 2, -h], [w / 2, -h], [w / 2, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
