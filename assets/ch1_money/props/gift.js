(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken;
  S.registerProp("ch1_money/gift", function(s, k) {
    var w = s.w || 130, h = s.h || 110, c = s.color || "#3E8C88", o = darken(c, 0.65), r = s.ribbon || "#F2EEE4";
    k.shadow(w);
    el("rect", { x: -w / 2, y: -h, width: w, height: h, rx: 6, fill: c, stroke: o, "stroke-width": 5 }, k.body);
    el("rect", { x: -w * 0.09, y: -h, width: w * 0.18, height: h, fill: r, opacity: 0.92 }, k.body);
    var g = el("g", { transform: s.open ? "translate(" + -w * 0.5 + "," + -h * 0.35 + ") rotate(-32 0 " + -h + ")" : null }, k.body);
    el("rect", { x: -w * 0.56, y: -h * 1.24, width: w * 1.12, height: h * 0.26, rx: 6, fill: mix(c, "#ffffff", 0.18), stroke: o, "stroke-width": 5 }, g);
    el("rect", { x: -w * 0.09, y: -h * 1.24, width: w * 0.18, height: h * 0.26, fill: r }, g);
    el("ellipse", { cx: -w * 0.16, cy: -h * 1.38, rx: w * 0.16, ry: h * 0.12, fill: "none", stroke: r, "stroke-width": 8 }, g);
    el("ellipse", { cx: w * 0.16, cy: -h * 1.38, rx: w * 0.16, ry: h * 0.12, fill: "none", stroke: r, "stroke-width": 8 }, g);
    if (s.text) {
      var f = h * 0.3;
      el("rect", { x: -w * 0.42, y: -h * 0.72, width: w * 0.84, height: h * 0.42, rx: 6, fill: "#F2EEE4", stroke: o, "stroke-width": 4 }, k.body);
      el("text", { x: 0, y: -h * 0.51 + f * 0.36, "text-anchor": "middle", "font-size": f, "font-weight": 900, "font-family": "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", fill: "#14323A" }, k.body).textContent = String(s.text);
    }
    return { top: -h * 1.55, outline: [[-w / 2, 0], [-w / 2, -h], [w / 2, -h], [w / 2, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
