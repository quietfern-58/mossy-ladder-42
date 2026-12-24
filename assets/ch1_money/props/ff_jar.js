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
  S.registerProp("ch1_money/ff_jar", function(s, k) {
    var q = kit(k.body), i, j;
    var w = +(s.w || 92), h = +(s.h || w * 1.3), f = +(s.fill || 0), g = q, nk = w * 0.72;
    if (s.flip) g = q.G("translate(0," + -h + ") scale(1,-1)");
    else if (s.tilt) g = q.G("translate(0," + -h / 2 + ") rotate(" + s.tilt + ") translate(0," + h / 2 + ")");
    else k.shadow(w);
    var gl = "M" + -w * 0.4 + ",0 H" + w * 0.4 + " Q" + w / 2 + ",0 " + w / 2 + "," + -h * 0.12 + " V" + -h * 0.7 + " Q" + w / 2 + "," + -h * 0.82 + " " + nk / 2 + "," + -h * 0.86 + " V" + -h + " H" + -nk / 2 + " V" + -h * 0.86 + " Q" + -w / 2 + "," + -h * 0.82 + " " + -w / 2 + "," + -h * 0.7 + " V" + -h * 0.12 + " Q" + -w / 2 + ",0 " + -w * 0.4 + ",0 Z";
    g.P(gl, "none", { stroke: O, "stroke-width": 11, "stroke-linejoin": "round" });
    g.P(gl, "#DDF1FF", { "fill-opacity": 0.26, stroke: "#EAF6FF", "stroke-width": 5, "stroke-linejoin": "round" });
    for (i = 0; i < f; i++) {
      var y = -h * 0.05 - i * h * 0.075, sh = (i * 7 % 5 - 2) * w * 0.02;
      [-1, 1].forEach(function(d) {
        g.E(d * w * 0.21 + sh, y - h * 0.035, w * 0.2, h * 0.05, i % 2 ? "#F2B33D" : "#FFC95C", { stroke: "#7A4A10", "stroke-width": 2.5 });
      });
    }
    if (s.btn) {
      g.C(4, -h * 0.22, 23, "#E9DCC4", { stroke: O, "stroke-width": 4 });
      g.C(4, -h * 0.22, 14, "none", { stroke: "#A8957A", "stroke-width": 2.5 });
      g.C(-2, -h * 0.22, 3.6, O);
      g.C(10, -h * 0.22, 3.6, O);
    }
    g.P("M" + -w * 0.33 + "," + -h * 0.2 + " V" + -h * 0.66, "none", { stroke: "#FFFFFF", "stroke-width": 6, opacity: 0.55, "stroke-linecap": "round" });
    if (s.lid) g.R(-nk / 2 - 7, -h - 12, nk + 14, 20, "#D9482B", { rx: 6, stroke: O, "stroke-width": 4 });
    else g.R(-nk / 2 - 4, -h - 3, nk + 8, 8, "#EAF6FF", { rx: 4 });
    return { top: -h - (s.lid ? 12 : 3), outline: box(w, h + 10) };
  });
})(typeof window !== "undefined" ? window : globalThis);
