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
  S.registerProp("ch1_money/ff_daylight", function(s, k) {
    var q = kit(k.body), i, j;
    q.R(700, 1040, 1e3, 440, k.vgrad("#2A84BC", "#6CC4E8"));
    for (i = 0; i < 13; i++) q.R(712 + i * 78, 1040, 34, 440, "#FFFFFF", { opacity: 0.1 });
    [1560, 1330, 1100, 870].forEach(function(x) {
      q.P("M" + x + ",1040 h110 L" + (x - 70) + ",1480 h-190 Z", "#FFE9A0", { opacity: 0.38 });
    });
    q.R(700, 1454, 1e3, 26, "#C98A3E");
    q.R(700, 1451, 1e3, 5, "#FFF3C4");
    q.R(700, 1040, 1e3, 12, "#000000", { opacity: 0.16 });
    q.R(740, 1140, 150, 150, k.vgrad("#3F93C4", "#E9A95C"), { stroke: "#1B5A82", "stroke-width": 12 });
    q.C(850, 1255, 20, "#FFE9A0");
    q.R(811, 1140, 8, 150, "#1B5A82");
    q.R(740, 1211, 150, 8, "#1B5A82");
    q.R(728, 1292, 174, 14, "#1B5A82", L);
    q.P("M768,1292 v-34 q0,-12 12,-12 q12,0 12,12 v34 Z", "#4E9A62", L);
    q.R(762, 1280, 36, 14, "#B8652E");
    return { top: 0, noLabel: true, outline: [[700, 1480], [700, 1040], [1700, 1040], [1700, 1480]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
