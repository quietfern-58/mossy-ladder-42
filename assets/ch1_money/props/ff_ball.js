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
  S.registerProp("ch1_money/ff_ball", function(s, k) {
    var q = kit(k.body), i, j;
    var r = +(s.r || 62), on = +(s.on || 0), c1 = on ? "#F3F7FF" : "#7C8294", c2 = on ? "#9FB4E8" : "#4B5060", hot = ["#FF5CA8", "#FFD84A", "#5CE0FF", "#FFFFFF"];
    if (s.cord !== 0) {
      q.R(-4, -2 * r - 60, 8, 64, "#2A1A20");
      q.R(-14, -2 * r - 12, 28, 18, "#A9B4C6", L);
    }
    if (on) k.noshard(q.C(0, -r, r * 1.55, "#FFFFFF", { opacity: 0.14 }));
    q.C(0, -r, r, c2, L);
    for (i = -4; i <= 4; i++) {
      var y = i * r / 4.6, hw = Math.sqrt(Math.max(0, r * r - y * y));
      for (j = -4; j < 4; j++) {
        var x0 = Math.sin(j / 4 * 1.45) * hw + 1.5, x1 = Math.sin((j + 1) / 4 * 1.45) * hw - 1.5;
        if (x1 - x0 < 2) continue;
        var n = ((i + 5) * 7 + (j + 5) * 3 + on * 5) % 9;
        q.R(x0, -r + y - r / 9.2 + 1, x1 - x0, r / 4.6 - 2, on && n < 3 ? hot[n] : n % 2 ? c1 : mix(c1, c2, 0.5), { opacity: 0.95 });
      }
    }
    q.C(-r * 0.35, -r * 1.4, r * 0.16, "#FFFFFF", { opacity: on ? 0.9 : 0.3 });
    return { top: -2 * r, outline: [[-r, -r], [-r * 0.7, -1.7 * r], [0, -2 * r], [r * 0.7, -1.7 * r], [r, -r], [r * 0.7, -0.3 * r], [0, 0], [-r * 0.7, -0.3 * r]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
