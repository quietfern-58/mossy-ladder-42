(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, darken = U.darken, mix = U.mix;
  S.registerProp("ch1_money/banner", function(s, k) {
    var w = +(s.w || 360), h = +(s.h || 170), c = s.color || "#FF4FA3", B = k.body, O = "#12061A", t = String(s.text || "SALE"), i;
    [-w * 0.36, w * 0.36].forEach(function(x) {
      el("line", { x1: x, y1: -h, x2: x, y2: -h - 1500, stroke: O, "stroke-width": 18 }, B);
      el("line", { x1: x, y1: -h, x2: x, y2: -h - 1500, stroke: "#8C93B4", "stroke-width": 10, "stroke-dasharray": "22 9" }, B);
    });
    el("rect", { x: -w / 2, y: -h, width: w, height: h, rx: 14, fill: darken(c, 0.25), stroke: O, "stroke-width": 9 }, B);
    el("rect", { x: -w / 2 + 14, y: -h + 14, width: w - 28, height: h - 28, rx: 9, fill: c, stroke: mix(c, "#ffffff", 0.5), "stroke-width": 5 }, B);
    for (i = 0; i < 7; i++) {
      el("circle", { cx: -w / 2 + 26 + i * (w - 52) / 6, cy: -h + 24, r: 6, fill: "#FFF1C2" }, B);
      el("circle", { cx: -w / 2 + 26 + i * (w - 52) / 6, cy: -24, r: 6, fill: "#FFF1C2" }, B);
    }
    el("text", { x: 0, y: -h / 2 + h * 0.22, "text-anchor": "middle", "font-size": h * 0.62, "font-weight": 900, "letter-spacing": 4, "font-family": "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", fill: "#FFFFFF", stroke: O, "stroke-width": 5, "paint-order": "stroke" }, B).textContent = t;
    return { top: -h, outline: [[-w / 2, 0], [-w / 2, -h], [w / 2, -h], [w / 2, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
