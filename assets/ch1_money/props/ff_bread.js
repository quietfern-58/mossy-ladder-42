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
  S.registerProp("ch1_money/ff_bread", function(s, k) {
    var q = kit(k.body), i, j;
    var b = +(s.bite || 0), w = [46, 34, 20][b];
    q.P("M" + -w / 2 + ",0 v-14 q0,-14 " + w / 2 + ",-14 q" + w / 2 + ",0 " + w / 2 + ",14 v14 Z", "#D99A4E", { stroke: O, "stroke-width": 4 });
    q.P("M" + (-w / 2 + 6) + ",-14 q" + (w / 2 - 6) + ",-12 " + (w - 12) + ",0", "none", { stroke: "#F6D9A0", "stroke-width": 4 });
    return { top: -28, outline: box(w, 28) };
  });
})(typeof window !== "undefined" ? window : globalThis);
