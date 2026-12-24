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
  S.registerProp("ch1_money/ff_lamp", function(s, k) {
    var q = kit(k.body), i, j;
    var cl = s.cl == null ? 90 : +s.cl;
    if (cl) q.R(-3, -50 - cl, 6, cl + 4, "#0C1420");
    if (!s.off) k.noshard(q.P("M-40,0 L-120,170 H120 L40,0 Z", "#FFE9A8", { opacity: 0.16 }));
    q.P(s.off ? "M-46,0 L-14,-44 L22,-52 L48,-4 Z" : "M-46,0 L-18,-50 H18 L46,0 Z", "#4E9AB8", L);
    q.E(0, 2, 18, 9, s.off ? "#2A3440" : "#FFF1C2", { stroke: O, "stroke-width": 3 });
    return { top: -52, outline: box(92, 52) };
  });
})(typeof window !== "undefined" ? window : globalThis);
