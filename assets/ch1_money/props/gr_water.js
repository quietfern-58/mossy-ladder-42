(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var el = S.util.svgEl, T = { spring: ["#3FA7B8", "#1B6680"], summer: ["#2FA2C4", "#14648C"], autumn: ["#4D8A98", "#23505F"], winter: ["#6F9CB8", "#33607E"] };
  S.registerProp("ch1_money/gr_water", function(s, k) {
    var c = T[s.tone] || T.spring, f = s.part !== "back", B = k.body, W = 2400, n = 16, st = W / n, d = "M" + -W / 2 + ",0", e, i, a = f ? 20 : 12;
    for (i = 0; i < n; i++) d += " q" + st / 4 + "," + -a * 1.6 + " " + st / 2 + ",0 t" + st / 2 + ",0";
    e = d;
    d += " V1200 H" + -W / 2 + " Z";
    el("path", { d, fill: k.vgrad(c[0], c[1]), opacity: f ? 0.72 : 1 }, B);
    el("path", { d: e, fill: "none", stroke: "#FFFFFF", "stroke-width": f ? 9 : 5, opacity: f ? 0.85 : 0.5, "stroke-linecap": "round" }, B);
    for (i = 0; i < 18; i++) el("path", { d: "M" + (-W / 2 + 40 + i * 331 % (W - 120)) + "," + (60 + i * 73 % 420) + " q22,-12 44,0 t44,0", fill: "none", stroke: "#FFFFFF", "stroke-width": 5, opacity: 0.28, "stroke-linecap": "round" }, B);
    return { top: -a, outline: [[-W / 2, 1200], [-W / 2, 0], [W / 2, 0], [W / 2, 1200]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
