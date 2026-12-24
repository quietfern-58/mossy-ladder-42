(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var el = S.util.svgEl, FT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif";
  S.registerProp("ch1_money/tally", function(s, k) {
    var w = +(s.w || 300), h = 200, c = s.color || "#F2B33D", B = k.body;
    el("rect", { x: -w / 2, y: -h, width: w, height: h, rx: 24, fill: "#1B0822", stroke: c, "stroke-width": 9 }, B);
    el("text", { x: 0, y: -h + 104, "text-anchor": "middle", "font-size": 104, "font-weight": 900, "font-family": FT, fill: "#FFFFFF" }, B).textContent = s.text || "0";
    el("text", { x: 0, y: -30, "text-anchor": "middle", "font-size": 46, "font-weight": 900, "letter-spacing": 2, "font-family": FT, fill: c }, B).textContent = s.sub || "";
    return { top: -h, outline: [[-w / 2, 0], [-w / 2, -h], [w / 2, -h], [w / 2, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
