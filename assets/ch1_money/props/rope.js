(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken;
  function r1(v) {
    return Math.round(v * 10) / 10;
  }
  var AMBER = "#F2B33D", INK = "#0E1220";
  S.registerProp("ch1_money/rope", function(s, k) {
    var w = +(s.w || 360), h = 110, c = s.color || "#9E1F3A", brass = "#D9B25A";
    k.shadow(w);
    [-w / 2 + 12, w / 2 - 12].forEach(function(x) {
      el("rect", { x: r1(x - 7), y: -h, width: 14, height: h, rx: 6, fill: k.grad("l", [[0, mix(brass, "#fff", 0.3)], [1, darken(brass, 0.4)]]), stroke: INK, "stroke-width": 2 }, k.body);
      el("circle", { cx: r1(x), cy: -h - 8, r: 12, fill: brass, stroke: INK, "stroke-width": 2 }, k.body);
      el("ellipse", { cx: r1(x), cy: -4, rx: 22, ry: 7, fill: darken(brass, 0.3) }, k.body);
    });
    el("path", { d: "M" + r1(-w / 2 + 12) + "," + r1(-h + 10) + " Q0," + r1(-h * 0.35) + " " + r1(w / 2 - 12) + "," + r1(-h + 10), fill: "none", stroke: c, "stroke-width": 12, "stroke-linecap": "round" }, k.body);
    return { top: -h - 20, outline: [[-w / 2, 0], [-w / 2, -h - 20], [w / 2, -h - 20], [w / 2, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
