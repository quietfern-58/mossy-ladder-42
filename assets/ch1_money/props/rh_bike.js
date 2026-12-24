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
  S.registerProp("ch1_money/rh_bike", function(s, k) {
    var G = el("g", { transform: "scale(" + (s.dir || 1) + ",1)" }, k.body), t = T(G), r = 42, c = "#C4622E", o = { "stroke-linecap": "round", "stroke-linejoin": "round" }, d = "M-72,-46 L-24,-100 L48,-100 L2,-46 Z M2,-46 L-28,-112 M48,-100 L72,-46 M48,-100 L42,-134 M22,-134 H54";
    wheel(t, -72, -46, r, s.ph);
    if (s.wheels !== 1) wheel(t, 72, -46, r, s.ph);
    t.P(d, "none", Object.assign({ stroke: OL, "stroke-width": 16 }, o));
    t.P(d, "none", Object.assign({ stroke: c, "stroke-width": 9 }, o));
    t.P("M-46,-114 H-12", "none", Object.assign({ stroke: "#3B2A3A", "stroke-width": 13 }, o));
    t.C(52, -142, 9, "#F2B33D", { stroke: OL, "stroke-width": 4 });
    t.C(2, -46, 12, "#C9CED8", { stroke: OL, "stroke-width": 4 });
    return box(230, 146);
  });
})(typeof window !== "undefined" ? window : globalThis);
