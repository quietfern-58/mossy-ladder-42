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
  S.registerProp("ch1_money/dw_dawn", function(s, k) {
    var t = T(k.body), R = t.R, P = t.P, C = t.C, i;
    R(0, -1700, 1600, 1700, k.vgrad("#F79A5B", "#FFE9A8"));
    C(620, -420, 330, "#FFF6D2", { opacity: 0.35 });
    C(620, -420, 220, "#FFF6D2", { opacity: 0.5 });
    C(620, -420, 130, "#FFFDF2");
    for (i = 0; i < 12; i++) {
      var a = Math.PI * (i + 0.5) / 12;
      P("M" + (620 - 250 * Math.cos(a)) + "," + (-420 - 250 * Math.sin(a)) + " L" + (620 - 900 * Math.cos(a - 0.05)) + "," + (-420 - 900 * Math.sin(a - 0.05)) + " L" + (620 - 900 * Math.cos(a + 0.05)) + "," + (-420 - 900 * Math.sin(a + 0.05)) + " Z", "#FFF6D2", { opacity: 0.3 });
    }
    P("M0,-250 Q240,-420 520,-250 T1050,-280 T1600,-240 V0 H0 Z", "#E9A35C");
    P("M0,-130 Q300,-250 640,-130 T1250,-150 T1600,-120 V0 H0 Z", "#C98A4E");
    R(0, -6, 1600, 720, k.vgrad("#FFF4D6", "#D9A066"));
    R(0, -6, 1600, 12, "#FFFFFF");
    for (i = 0; i < 12; i++) el("ellipse", { cx: 70 + i * 211 % 1500, cy: 46 + i * 67 % 420, rx: 60, ry: 9, fill: "#F0CE95", opacity: 0.8 }, k.body);
    return { top: -1700, noLabel: true, outline: [[0, 700], [0, -1700], [1600, -1700], [1600, 700]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
