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
  S.registerProp("ch1_money/rh_stand", function(s, k) {
    var t = T(k.body), R = t.R, P = t.P, C = t.C, st = { stroke: OL, "stroke-width": 6, "stroke-linejoin": "round" };
    R(-74, -170, 16, 170, "#8F5A33", st);
    R(58, -170, 16, 170, "#8F5A33", st);
    P("M-96,-166 L-78,-204 H78 L96,-166 Z", "#2E9E83", st);
    [-48, 0, 48].forEach(function(x) {
      P("M" + (x - 12) + ",-201 h24 l3,33 h-30 Z", "#F6EBD2");
    });
    R(-74, -60, 148, 20, "#B97C48", st);
    R(20, -58, 44, 16, "#E0A93B", { rx: 4, stroke: OL, "stroke-width": 4 });
    R(30, -52, 24, 4, OL);
    if (s.sign !== false) {
      P("M-58,-160 h40 v26 h-40 Z", "#FFF6E4", { stroke: OL, "stroke-width": 4 });
      C(-38, -147, 8, "#F2B33D", { stroke: OL, "stroke-width": 3 });
    }
    return Object.assign(box(192, 204), { noLabel: true });
  });
})(typeof window !== "undefined" ? window : globalThis);
