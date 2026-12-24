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
  S.registerProp("ch1_money/ff_chair", function(s, k) {
    var q = kit(k.body), i, j;
    var g = "#F2B33D";
    k.shadow(110);
    q.P("M-46,-60 V-170 Q-46,-196 -24,-182 Q0,-216 24,-182 Q46,-196 46,-170 V-60 Z", g, L);
    q.P("M-30,-66 V-152 Q0,-176 30,-152 V-66 Z", "#A31E4B", L);
    q.R(-52, -76, 104, 28, "#C22B5E", { rx: 10, stroke: O, "stroke-width": 5 });
    [-1, 1].forEach(function(d) {
      q.R(d * 48 - 9, -104, 18, 58, g, { rx: 8, stroke: O, "stroke-width": 5 });
      q.R(d * 42 - 8, -50, 16, 50, g, L);
    });
    q.C(0, -188, 9, "#FF5CA8", { stroke: O, "stroke-width": 3 });
    return { top: -196, outline: box(112, 196) };
  });
})(typeof window !== "undefined" ? window : globalThis);
