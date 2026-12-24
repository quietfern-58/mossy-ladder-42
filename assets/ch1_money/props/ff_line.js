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
  S.registerProp("ch1_money/ff_line", function(s, k) {
    var q = kit(k.body), i, j;
    if (s.to) {
      var d = "M0,0 L" + s.to[0] + "," + s.to[1];
      q.P(d, "none", { stroke: O, "stroke-width": 9 });
      q.P(d, "none", { stroke: "#F4F0E2", "stroke-width": 4 });
      return { top: Math.min(0, s.to[1]), outline: [[0, 0], [s.to[0], s.to[1]], [s.to[0] + 4, s.to[1]], [4, 0]] };
    }
    var len = +(s.h || 900);
    q.R(-4.5, -len, 9, len - 34, O);
    q.R(-2, -len, 4, len - 34, "#F4F0E2");
    ["#150B12", "#D5DDE8"].forEach(function(c, n) {
      q.P("M0,-40 V-14 q0,16 -14,16 q-14,0 -14,-14", "none", { stroke: c, "stroke-width": n ? 6 : 12, "stroke-linecap": "round" });
    });
    return { top: -len, outline: box(40, 60) };
  });
})(typeof window !== "undefined" ? window : globalThis);
