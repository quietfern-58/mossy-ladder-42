(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#24121C", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif";
  function T(G) {
    return { R: function(x, y, w, h, f, o) {
      return el("rect", Object.assign({ x, y, width: w, height: h, fill: f }, o || {}), G);
    }, P: function(d, f, o) {
      return el("path", Object.assign({ d, fill: f }, o || {}), G);
    }, C: function(x, y, r, f, o) {
      return el("circle", Object.assign({ cx: x, cy: y, r, fill: f }, o || {}), G);
    }, X: function(x, y, s, f, t) {
      el("text", { x, y, "text-anchor": "middle", "font-size": s, "font-weight": 900, "font-family": FONT, fill: f }, G).textContent = t;
    } };
  }
  function box(w, h) {
    return { top: -h, w, h, outline: [[-w / 2, 0], [-w / 2, -h], [w / 2, -h], [w / 2, 0]] };
  }
  function wheel(t, x, y, r, ph) {
    t.C(x, y, r, "none", { stroke: "#1B1420", "stroke-width": r * 0.2 });
    t.C(x, y, r * 0.86, "none", { stroke: "#C9CED8", "stroke-width": r * 0.09 });
    for (var i = 0; i < 4; i++) {
      var a = (i * 45 + (ph ? 22.5 : 0)) * Math.PI / 180, c = Math.cos(a) * r * 0.86, s = Math.sin(a) * r * 0.86;
      t.P("M" + (x - c) + "," + (y - s) + " L" + (x + c) + "," + (y + s), "none", { stroke: "#E6E9F0", "stroke-width": Math.max(2, r * 0.06) });
    }
    t.C(x, y, r * 0.14, "#E0A93B", { stroke: "#1B1420", "stroke-width": 2 });
  }
  S.registerProp("ch1_money/rh_sky", function(s, k) {
    var t = T(k.body), R = t.R, C = t.C, P = t.P, i;
    R(-900, -2600, 1800, 2600, k.vgrad("#7C4A7E", "#FFC46B"));
    R(-900, -1900, 1800, 1500, k.vgrad("#E8745A", "#FFCF7A"), { opacity: 0.55 });
    C(300, -1490, 330, "#FFE9A8", { opacity: 0.22 });
    C(300, -1490, 230, "#FFE9A8", { opacity: 0.35 });
    C(300, -1490, 150, "#FFF3CC");
    [[-330, -1620, 1], [70, -1760, 0.7], [430, -1250, 0.8], [-460, -1130, 0.9]].forEach(function(c) {
      var s2 = c[2];
      P("M" + (c[0] - 150 * s2) + "," + c[1] + " q20," + -50 * s2 + " " + 80 * s2 + "," + -40 * s2 + " q30," + -50 * s2 + " " + 90 * s2 + "," + -12 * s2 + " q70," + -20 * s2 + " " + 90 * s2 + "," + 38 * s2 + " q30,4 40,14 Z", "#FFE3C2", { opacity: 0.75 });
    });
    P("M-900,-500 Q-650,-760 -420,-560 T60,-600 T520,-560 T900,-640 V0 H-900 Z", "#B5607A", { opacity: 0.6 });
    return box(1800, 2600);
  });
})(typeof window !== "undefined" ? window : globalThis);
