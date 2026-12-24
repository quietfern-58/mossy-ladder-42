(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken;
  S.registerProp("ch1_money/popcorn", function(s, k) {
    var w = s.w || 130, h = s.h || 150, i;
    k.shadow(w * 0.8);
    var pts = [[-0.44, 0.98], [-0.26, 1.1], [-0.08, 1.02], [0.1, 1.12], [0.28, 1.04], [0.44, 0.98], [-0.18, 1.2], [0.02, 1.24], [0.2, 1.2]];
    pts.forEach(function(p) {
      el("circle", { cx: p[0] * w, cy: -p[1] * h, r: w * 0.13, fill: "#F6E3A6", stroke: "#8A6A24", "stroke-width": 3 }, k.body);
    });
    for (i = 0; i < 6; i++) {
      var a = i / 6 - 0.5, b = (i + 1) / 6 - 0.5;
      el("path", { d: "M" + a * w + "," + -h + " L" + b * w + "," + -h + " L" + b * w * 0.72 + ",0 L" + a * w * 0.72 + ",0 Z", fill: i % 2 ? "#F2EEE4" : "#C8323C" }, k.body);
    }
    el("path", { d: "M" + -w / 2 + "," + -h + " L" + w / 2 + "," + -h + " L" + w * 0.36 + ",0 L" + -w * 0.36 + ",0 Z", fill: "none", stroke: "#2A0B0E", "stroke-width": 5, "stroke-linejoin": "round" }, k.body);
    if (s.text) {
      el("rect", { x: -w * 0.4, y: -h * 0.68, width: w * 0.8, height: h * 0.3, rx: 6, fill: "#F2EEE4", stroke: "#2A0B0E", "stroke-width": 4 }, k.body);
      el("text", { x: 0, y: -h * 0.46, "text-anchor": "middle", "font-size": h * 0.2, "font-weight": 900, "font-family": "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", fill: "#2A0B0E" }, k.body).textContent = String(s.text);
    }
    return { top: -h * 1.3, outline: [[-w * 0.36, 0], [-w / 2, -h], [-w * 0.3, -h * 1.25], [w * 0.3, -h * 1.25], [w / 2, -h], [w * 0.36, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
