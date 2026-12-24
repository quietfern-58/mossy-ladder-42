(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var el = S.util.svgEl;
  S.registerProp("ch1_money/gr_pile", function(s, k) {
    var w = +(s.w || 360), h = +(s.h || 120), B = k.body, r, i, n, y, ww;
    for (y = s.ground ? 0 : 240; y > -h + 10; y -= 26) {
      ww = w * (0.72 + 0.5 * (y + h) / (h + (s.ground ? 0 : 260)));
      n = Math.round(ww / 58);
      r = Math.round((240 - y) / 26);
      for (i = 0; i < n; i++) {
        var x = -ww / 2 + (i + 0.5) * ww / n + (r % 2 ? 13 : -13);
        el("rect", { x: x - 34, y: y - 26, width: 68, height: 27, rx: 9, fill: (i * 3 + r) % 4 ? "#F2B33D" : "#FFD25A", stroke: "#8A5A12", "stroke-width": 4 }, B);
        el("line", { x1: x - 20, y1: y - 18, x2: x + 12, y2: y - 18, stroke: "#FFF1C2", "stroke-width": 4, opacity: 0.7, "stroke-linecap": "round" }, B);
      }
    }
    return { top: -h, outline: [[-w / 2, 0], [-w * 0.36, -h], [w * 0.36, -h], [w / 2, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
