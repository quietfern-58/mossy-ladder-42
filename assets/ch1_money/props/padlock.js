(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken;
  function r1(v) {
    return Math.round(v * 10) / 10;
  }
  var AMBER = "#F2B33D", INK = "#0E1220";
  S.registerProp("ch1_money/padlock", function(s, k) {
    var w = +(s.w || 70), h = w * 0.8, c = s.color || "#8C8797";
    el("path", { d: "M" + r1(-w * 0.28) + "," + r1(-h) + " L" + r1(-w * 0.28) + "," + r1(-h - w * 0.28) + " A" + r1(w * 0.28) + "," + r1(w * 0.28) + " 0 0 1 " + r1(w * 0.28) + "," + r1(-h - w * 0.28) + " L" + r1(w * 0.28) + "," + r1(-h), fill: "none", stroke: darken(c, 0.2), "stroke-width": r1(w * 0.12), "stroke-linecap": "round" }, k.body);
    el("rect", { x: r1(-w / 2), y: r1(-h), width: r1(w), height: r1(h), rx: r1(w * 0.12), fill: k.grad("l", [[0, mix(c, "#ffffff", 0.25)], [1, darken(c, 0.35)]]), stroke: INK, "stroke-width": 3 }, k.body);
    el("rect", { x: r1(-w * 0.22), y: r1(-h * 0.62), width: r1(w * 0.44), height: r1(w * 0.09), rx: 3, fill: AMBER, opacity: 0.9 }, k.body);
    return { top: -h - w * 0.56, outline: [[-w / 2, 0], [-w / 2, -h], [w / 2, -h], [w / 2, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
