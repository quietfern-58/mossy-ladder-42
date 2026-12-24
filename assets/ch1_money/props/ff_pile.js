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
  S.registerProp("ch1_money/ff_pile", function(s, k) {
    var q = kit(k.body), i, j;
    var n = Math.max(1, +(s.n || 3)), rows = Math.min(5, 1 + Math.floor(n * 0.8)), b = 2 + n;
    for (i = 0; i < rows; i++) {
      var m = Math.max(1, b - i * 2);
      for (j = 0; j < m; j++) {
        var x = (j - (m - 1) / 2) * 25 + ((i * 5 + j * 3) % 5 - 2) * 2;
        q.E(x, -9 - i * 14, 18, 9, (i + j) % 2 ? "#F2B33D" : "#FFC95C", { stroke: "#7A4A10", "stroke-width": 3 });
        q.E(x, -11 - i * 14, 10, 4, "#FFE9A8", { opacity: 0.7 });
      }
    }
    return { top: -18 - rows * 14, outline: box(b * 25, 18 + rows * 14) };
  });
})(typeof window !== "undefined" ? window : globalThis);
