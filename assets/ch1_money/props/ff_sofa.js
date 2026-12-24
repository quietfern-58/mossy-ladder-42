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
  S.registerProp("ch1_money/ff_sofa", function(s, k) {
    var q = kit(k.body), i, j;
    var w = s.w || 210, h = s.h || 150, c = s.color || "#A31E4B", hi = mix(c, "#ffffff", 0.18), lo = darken(c, 0.35);
    k.shadow(w);
    var g = s.flip ? q.G("translate(0," + -h + ") scale(1,-1)") : q;
    function B(x, y, ww, hh, rx, f) {
      g.R(x, y, ww, hh, f, { rx, stroke: O, "stroke-width": 5 });
    }
    B(-w * 0.42, -14, 20, 14, 3, "#F2B33D");
    B(w * 0.42 - 20, -14, 20, 14, 3, "#F2B33D");
    B(-w * 0.44, -h, w * 0.44, h * 0.7, 20, c);
    B(0, -h, w * 0.44, h * 0.7, 20, c);
    B(-w * 0.44, -h * 0.3, w * 0.88, h * 0.22, 7, lo);
    B(-w * 0.41, -h * 0.48, w * 0.41, h * 0.22, 12, hi);
    B(0, -h * 0.48, w * 0.41, h * 0.22, 12, hi);
    B(-w / 2, -h * 0.68, w * 0.12, h * 0.6, 14, c);
    B(w * 0.38, -h * 0.68, w * 0.12, h * 0.6, 14, c);
    if (s.flip) q.P("M" + -w * 0.3 + "," + -h * 0.86 + " l20,14 18,-10 22,16 26,-14 30,10 -10,18 -90,0 Z", "#E9DCC4", { stroke: O, "stroke-width": 3 });
    return { top: -h * 0.48, outline: [[-w / 2, 0], [-w / 2, -h * 0.68], [-w * 0.42, -h], [w * 0.42, -h], [w / 2, -h * 0.68], [w / 2, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
