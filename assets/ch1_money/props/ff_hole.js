(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, O = "#150B12";
  function A(o, d) {
    return Object.assign(d, o || {});
  }
  function kit(B) {
    return { R: function(x, y, w, h, f, o) {
      return el("rect", A(o, { x, y, width: w, height: h, fill: f }), B);
    }, P: function(d, f, o) {
      return el("path", A(o, { d, fill: f }), B);
    }, C: function(x, y, r, f, o) {
      return el("circle", A(o, { cx: x, cy: y, r, fill: f }), B);
    }, E: function(x, y, rx, ry, f, o) {
      return el("ellipse", A(o, { cx: x, cy: y, rx, ry, fill: f }), B);
    }, G: function(t) {
      return kit(el("g", { transform: t }, B));
    }, T: function(x, y, t, z, f, o) {
      el("text", A(o, { x, y, "text-anchor": "middle", "font-size": z, "font-weight": 900, "font-family": "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif", fill: f }), B).textContent = t;
    } };
  }
  function box(w, h) {
    return [[-w / 2, 0], [-w / 2, -h], [w / 2, -h], [w / 2, 0]];
  }
  var L = { stroke: O, "stroke-width": 5, "stroke-linejoin": "round" };
  S.registerProp("ch1_money/ff_hole", function(s, k) {
    var q = kit(k.body), i, j;
    var w = +(s.w || 100);
    q.P("M" + -w / 2 + ",4 l-8,-14 10,-12 -8,-12 6,-12 H" + w / 2 + " l8,12 -10,10 10,14 -6,14 Z", "#2A1420");
    q.R(-w / 2 + 4, -46, w - 8, 26, "#B5531F", { opacity: 0.55 });
    q.R(-w / 2 + 4, -20, w - 8, 26, "#235478", { opacity: 0.75 });
    [[-1, 0], [-1, -26], [1, -8], [1, -32]].forEach(function(p) {
      q.P("M" + p[0] * (w / 2 + 6) + "," + (p[1] - 6) + " l" + -p[0] * 24 + ",4 " + p[0] * 22 + ",10 Z", "#D9B27A", { stroke: O, "stroke-width": 3 });
    });
    return { top: -46, outline: box(w, 46) };
  });
})(typeof window !== "undefined" ? window : globalThis);
