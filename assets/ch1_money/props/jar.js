(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken;
  function r1(v) {
    return Math.round(v * 10) / 10;
  }
  var AMBER = "#F2B33D", INK = "#0E1220";
  S.registerProp("ch1_money/jar", function(s, k) {
    var w = +(s.w || 120), h = w * 1.35, fill = Math.max(0, Math.min(10, Math.round(+(s.fill || 0))));
    var neck = w * 0.62, lidH = w * 0.16;
    k.shadow(w * 1.1);
    var glass = "M" + r1(-w / 2) + "," + r1(-h * 0.12) + " Q" + r1(-w / 2) + ",0 " + r1(-w * 0.32) + ",0 L" + r1(w * 0.32) + ",0 Q" + r1(w / 2) + ",0 " + r1(w / 2) + "," + r1(-h * 0.12) + " L" + r1(w / 2) + "," + r1(-h * 0.78) + " Q" + r1(w / 2) + "," + r1(-h * 0.86) + " " + r1(neck / 2) + "," + r1(-h * 0.88) + " L" + r1(-neck / 2) + "," + r1(-h * 0.88) + " Q" + r1(-w / 2) + "," + r1(-h * 0.86) + " " + r1(-w / 2) + "," + r1(-h * 0.78) + " Z";
    el("path", { d: glass, fill: "rgba(170,190,220,0.10)", stroke: "#C9D6EA", "stroke-width": 4, "stroke-linejoin": "round" }, k.body);
    var innerW = w * 0.78, tickH = h * 0.7 / 10, ticks = [];
    for (var i = 0; i < 10; i++) {
      var y = -h * 0.06 - (i + 1) * tickH;
      var t = el("rect", { x: r1(-innerW / 2), y: r1(y + 1), width: r1(innerW), height: r1(tickH - 2), rx: 3, fill: i < fill ? AMBER : "rgba(242,179,61,0.0)", stroke: i < fill ? darken(AMBER, 0.35) : "rgba(201,214,234,0.18)", "stroke-width": 1.5 }, k.body);
      ticks.push(t);
    }
    el("path", { d: "M" + r1(-w * 0.36) + "," + r1(-h * 0.2) + " L" + r1(-w * 0.36) + "," + r1(-h * 0.7), stroke: "#FFFFFF", "stroke-width": 4, opacity: 0.25, "stroke-linecap": "round" }, k.body);
    if (s.open) el("rect", { x: r1(-neck / 2 - 5), y: r1(-h * 0.88 - 9), width: r1(neck + 10), height: 11, rx: 5, fill: "#DCE6F5", stroke: INK, "stroke-width": 3 }, k.body);
    else el("rect", { x: r1(-neck / 2 - 6), y: r1(-h * 0.88 - lidH), width: r1(neck + 12), height: r1(lidH), rx: 5, fill: "#5A4A2A", stroke: INK, "stroke-width": 3 }, k.body);
    var glow = el("ellipse", { cx: 0, cy: r1(-h * 0.45), rx: r1(w * 0.9), ry: r1(h * 0.6), fill: "rgba(242,179,61,0.18)" }, k.body);
    glow.style.opacity = s.glow ? "1" : "0";
    var top = -h * 0.88 - lidH;
    return { top, outline: [[-w / 2, 0], [-w / 2, -h * 0.8], [-neck / 2, top], [neck / 2, top], [w / 2, -h * 0.8], [w / 2, 0]], pieces: { ticks, glow } };
  });
})(typeof window !== "undefined" ? window : globalThis);
