(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var el = S.util.svgEl;
  var FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif";
  function r1(v) {
    return Math.round(v * 10) / 10;
  }
  S.registerProp("ch1_money/scoreboard", function(s, k) {
    var w = +(s.w || 520), h = s.sub ? w * 0.42 : w * 0.32, acc = s.color || "#F2B33D";
    el("rect", { x: r1(-w / 2), y: r1(-h), width: r1(w), height: r1(h), rx: 22, fill: "rgba(10,13,24,0.82)", stroke: acc, "stroke-width": 5 }, k.body);
    el("rect", { x: r1(-w / 2 + 10), y: r1(-h + 10), width: r1(w - 20), height: r1(h - 20), rx: 16, fill: "none", stroke: "rgba(255,255,255,0.10)", "stroke-width": 2 }, k.body);
    var big = el("text", { x: 0, y: r1(s.sub ? -h * 0.42 : -h * 0.28), "text-anchor": "middle", "font-family": FONT, "font-weight": 900, "font-size": r1(w * 0.19), "letter-spacing": 4, fill: "#FFFFFF" }, k.body);
    big.textContent = String(s.text || "DAY 1").toUpperCase();
    if (s.sub) {
      var sub = el("text", { x: 0, y: r1(-h * 0.14), "text-anchor": "middle", "font-family": FONT, "font-weight": 800, "font-size": r1(w * 0.065), "letter-spacing": 3, fill: acc }, k.body);
      sub.textContent = String(s.sub).toUpperCase();
    }
    return { top: -h, outline: [[-w / 2, 0], [-w / 2, -h], [w / 2, -h], [w / 2, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
