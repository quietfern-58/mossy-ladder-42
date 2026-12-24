(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#1C2A4A", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", PI = Math.PI;
  function T(G) {
    return { R: function(x, y, w, h, f, o) {
      return el("rect", Object.assign({ x, y, width: w, height: h, fill: f }, o || {}), G);
    }, P: function(d, f, o) {
      return el("path", Object.assign({ d, fill: f }, o || {}), G);
    }, C: function(x, y, r, f, o) {
      return el("circle", Object.assign({ cx: x, cy: y, r, fill: f }, o || {}), G);
    }, X: function(x, y, s, f, t, o) {
      el("text", Object.assign({ x, y, "text-anchor": "middle", "font-size": s, "font-weight": 900, "font-family": FONT, fill: f }, o || {}), G).textContent = t;
    } };
  }
  function box(w, h) {
    return { top: -h, w, h, noLabel: true, outline: [[-w / 2, 0], [-w / 2, -h], [w / 2, -h], [w / 2, 0]] };
  }
  function H(x) {
    var a = Math.max(0, Math.min(1, (Math.abs(x) - 120) / 520));
    return 520 * a * a * (3 - 2 * a);
  }
  S.registerProp("ch1_money/sb_house", function(s, k) {
    var t = T(k.body), R = t.R, P = t.P, C = t.C, f = s.who === "flex", st = { stroke: OL, "stroke-width": 7, "stroke-linejoin": "round" }, w = f ? 250 : 190, h = f ? 190 : 140, c = f ? "#A45BD0" : "#C98A4E", g = +(s.stage || 0);
    R(-w / 2, -h, w, h, c, st);
    for (var i = 1; i < 5; i++) R(-w / 2 + 4, -h + i * h / 5, w - 8, 4, darken(c, 0.2));
    if (g < 2) {
      R(w * 0.2, -h - 130, 34, 80, "#8A4A3E", st);
      P("M" + (-w / 2 - 26) + "," + -h + " L0," + (-h - 116) + " L" + (w / 2 + 26) + "," + -h + " Z", f ? "#6E2F96" : "#7A4A2C", st);
      P("M" + (-w / 2 - 30) + "," + (-h + 4) + " L0," + (-h - 124) + " L" + (w / 2 + 30) + "," + (-h + 4) + " q-26,20 -44,-8 q-26,18 -40,-14 L0," + (-h - 82) + " L" + (-w / 2 + 50) + "," + (-h - 14) + " q-30,24 -80,18 Z", "#FFFFFF", st);
    } else P("M" + -w / 2 + "," + -h + " l20,-24 l22,20 l26,-30 l18,28 l30,-18 l20,24 l26,-26 l24,22 l20,-14 L" + w / 2 + "," + -h + " Z", darken(c, 0.25), st);
    R(-w * 0.12, -92, 54, 92, f ? "#FFD25A" : "#F2B33D", st);
    C(-w * 0.12 + 42, -46, 5, OL);
    R(w * 0.18, -h * 0.66, 52, 46, "#FFE9A8", st);
    R(-w * 0.4, -h * 0.66, 44, 46, "#FFE9A8", st);
    if (f && g < 1) {
      R(-w / 2 - 92, -14, 100, 14, "#8A5A36", st);
      R(-w / 2 - 88, -96, 12, 84, "#8A5A36", st);
      P("M" + (-w / 2 - 104) + ",-92 L" + (-w / 2 + 4) + ",-122 v26 L" + (-w / 2 - 104) + ",-78 Z", "#FFFFFF", st);
    }
    return { top: -h - 130, noLabel: true, outline: [[-w / 2, 0], [-w / 2, -h - 120], [w / 2, -h - 120], [w / 2, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
