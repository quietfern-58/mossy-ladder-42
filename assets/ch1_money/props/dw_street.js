(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#0B0F24", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif";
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
  S.registerProp("ch1_money/dw_street", function(s, k) {
    var t = T(k.body), R = t.R, P = t.P, C = t.C, i, q;
    R(-900, -1700, 1800, 1700, k.vgrad("#0A1030", "#3A3F8C"));
    for (i = 0; i < 40; i++) C(-880 + i * 233 % 1760, -1660 + i * 149 % 900, 2 + i % 3, "#DDE6FF", { opacity: 0.35 + i % 4 * 0.15 });
    C(-330, -1330, 74, "#F4F0DC");
    C(-300, -1350, 66, "#171D49");
    for (i = 0; i < 9; i++) {
      var x = -900 + i * 205, h = 520 + i * 53 % 5 * 70, c = ["#1B2258", "#232A68", "#1F2560"][i % 3];
      R(x, -h, 200, h, c);
      P("M" + (x - 12) + "," + -h + " L" + (x + 100) + "," + (-h - 110) + " L" + (x + 212) + "," + -h + " Z", "#E9EEFF", { stroke: c, "stroke-width": 10 });
      P("M" + (x + 4) + "," + (-h + 4) + " L" + (x + 100) + "," + (-h - 88) + " L" + (x + 196) + "," + (-h + 4) + " Z", c);
      for (q = 0; q < 6; q++) if ((q + i) % 3) R(x + 30 + q % 2 * 86, -h + 50 + Math.floor(q / 2) * 130, 54, 70, "#FFD98A", { opacity: 0.8, rx: 4 });
    }
    P("M-900,-560 Q-760,-470 -620,-560 T-340,-560 T-60,-560 T220,-560", "none", { stroke: OL, "stroke-width": 5 });
    for (i = 0; i < 15; i++) {
      var bx = -890 + i * 76, ph = (bx + 900) % 280 / 280;
      C(bx, -560 + 44 * Math.sin(ph * Math.PI) + 10, 11, ["#FFD35A", "#FF6A8A", "#7FE3FF"][i % 3], { stroke: OL, "stroke-width": 3 });
    }
    R(-900, -6, 1800, 720, k.vgrad("#C9D3F2", "#5A66A8"));
    R(-900, -6, 1800, 12, "#F6F9FF");
    for (i = 0; i < 16; i++) el("ellipse", { cx: -860 + i * 211 % 1720, cy: 46 + i * 67 % 420, rx: 60, ry: 9, fill: "#A7B4E2", opacity: 0.7 }, k.body);
    return { top: -1700, noLabel: true, outline: [[-900, 700], [-900, -1700], [900, -1700], [900, 700]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
