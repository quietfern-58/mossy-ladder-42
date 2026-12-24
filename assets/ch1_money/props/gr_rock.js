(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var el = S.util.svgEl;
  S.registerProp("ch1_money/gr_rock", function(s, k) {
    var u = +(s.w || 150) / 150, g = el("g", { transform: "scale(" + u + ")" }, k.body);
    el("path", { d: "M-74,2 L-80,-58 L-42,-118 L20,-128 L68,-92 L80,-30 L70,2 Z", fill: "#7F8798", stroke: "#262B38", "stroke-width": 8, "stroke-linejoin": "round" }, g);
    el("path", { d: "M-42,-118 L20,-128 L6,-78 L-52,-66 Z", fill: "#A9B1C0" }, g);
    el("path", { d: "M20,-128 L68,-92 L42,-50 L6,-78 Z", fill: "#939BAC" }, g);
    el("path", { d: "M-52,-40 l24,16 20,-22 26,20 M20,-60 l14,20 26,-6", fill: "none", stroke: "#F2B33D", "stroke-width": 10, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    return { top: -128 * u, outline: [[-76 * u, 0], [-80 * u, -58 * u], [-42 * u, -118 * u], [20 * u, -128 * u], [68 * u, -92 * u], [78 * u, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
