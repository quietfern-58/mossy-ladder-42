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
  S.registerProp("ch1_money/ff_plant", function(s, k) {
    var q = kit(k.body), i, j;
    if (s.flat) {
      k.shadow(80);
      q.P("M-46,0 q8,-14 24,-12 l50,2 q18,2 20,10 Z", "#B8652E", L);
      q.P("M-60,-8 q20,-14 40,-4 q18,-16 38,-2 q20,-10 38,6 q-60,12 -116,0 Z", "#3E8C4A", L);
      return { top: -24, outline: box(110, 24) };
    }
    k.shadow(60);
    [[-26, -120, -30], [26, -124, 30], [-12, -158, -10], [14, -152, 14], [-36, -86, -52], [36, -88, 52]].forEach(function(a) {
      q.P("M0,-50 Q" + a[2] + "," + (a[1] + 24) + " " + a[0] * 1.35 + "," + a[1] + " Q" + (a[0] * 0.2 + 10) + "," + (a[1] + 34) + " 6,-50 Z", "#4EAA5A", { stroke: O, "stroke-width": 4 });
    });
    q.P("M-26,-52 h52 l-8,52 h-36 Z", "#5CC0B0", L);
    q.R(-30, -60, 60, 14, "#7ADBCB", L);
    return { top: -158, outline: box(76, 158) };
  });
})(typeof window !== "undefined" ? window : globalThis);
