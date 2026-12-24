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
  S.registerProp("ch1_money/ff_speaker", function(s, k) {
    var q = kit(k.body), i, j;
    var w = +(s.w || 104), h = +(s.h || 310), b = s.boom ? 1.16 : 1;
    k.shadow(w);
    q.R(-w / 2, -h, w, h, "#2A2233", { rx: 8, stroke: O, "stroke-width": 6 });
    q.R(-w / 2 + 6, -h + 6, 6, h - 12, "#7A6A8A", { opacity: 0.7 });
    [[-h * 0.24, 38], [-h * 0.62, 38]].forEach(function(c) {
      q.C(0, c[0], c[1] * b, "#0E0A14", { stroke: "#F2B33D", "stroke-width": 5 });
      q.C(0, c[0], c[1] * 0.66 * b, "#4B3B5C");
      q.C(0, c[0], c[1] * 0.28 * b, "#F2B33D");
    });
    q.R(-w / 2, -h * 0.43 - 3, w, 6, O);
    q.C(0, -h * 0.87, 15, "#0E0A14", { stroke: "#F2B33D", "stroke-width": 4 });
    return { top: -h, outline: box(w, h) };
  });
})(typeof window !== "undefined" ? window : globalThis);
