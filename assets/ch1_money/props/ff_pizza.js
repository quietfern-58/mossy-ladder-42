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
  S.registerProp("ch1_money/ff_pizza", function(s, k) {
    var q = kit(k.body), i, j;
    q.P("M-94,-14 L-80,-96 H80 L94,-14 Z", "#E0BC86", L);
    q.P("M-104,0 h208 l-10,-14 h-188 Z", "#C9A06A", L);
    q.E(0, -30, 88, 23, "#C9812E", L);
    q.E(0, -33, 76, 18, "#F6C445");
    [[-46, -34], [-18, -42], [18, -40], [46, -33], [4, -26], [-28, -25]].forEach(function(p) {
      q.E(p[0], p[1], 10, 5, "#C8323C", { stroke: "#7A1A1A", "stroke-width": 2 });
    });
    q.P("M0,-33 L-70,-41 M0,-33 L70,-41 M0,-33 L-40,-17 M0,-33 L40,-17", "none", { stroke: "#A8661E", "stroke-width": 3 });
    return { top: -96, outline: box(200, 96) };
  });
})(typeof window !== "undefined" ? window : globalThis);
