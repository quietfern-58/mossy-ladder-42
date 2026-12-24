(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken;
  S.registerProp("ch1_money/sofa", function(s, k) {
    var w = s.w || 460, h = s.h || 230, c = s.color || "#8A4B2A", o = darken(c, 0.7), hi = mix(c, "#ffffff", 0.14), lo = darken(c, 0.3);
    function R(x, y, ww, hh, rx, f) {
      el("rect", { x, y, width: ww, height: hh, rx, fill: f, stroke: o, "stroke-width": 5 }, k.body);
    }
    k.shadow(w);
    R(-w * 0.42, -14, 26, 16, 3, "#2A1A10");
    R(w * 0.42 - 26, -14, 26, 16, 3, "#2A1A10");
    R(-w * 0.44, -h, w * 0.43, h * 0.7, 26, c);
    R(w * 0.01, -h, w * 0.43, h * 0.7, 26, c);
    R(-w * 0.44, -h * 0.3, w * 0.88, h * 0.24, 8, lo);
    R(-w * 0.41, -h * 0.46, w * 0.41, h * 0.2, 14, hi);
    R(0, -h * 0.46, w * 0.41, h * 0.2, 14, hi);
    R(-w / 2, -h * 0.66, w * 0.12, h * 0.6, 22, c);
    R(w * 0.38, -h * 0.66, w * 0.12, h * 0.6, 22, c);
    return { top: -h * 0.46, outline: [[-w / 2, 0], [-w / 2, -h * 0.66], [-w * 0.42, -h], [w * 0.42, -h], [w / 2, -h * 0.66], [w / 2, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
