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
  S.registerProp("ch1_money/ff_house", function(s, k) {
    var q = kit(k.body), i, j;
    var X0 = 700, X1 = 1900, g = 1580;
    function room(yc, yf, c1, c2, stripe, floor) {
      q.R(X0, yc, X1 - X0, yf - yc, k.vgrad(c1, c2));
      for (i = 0; i < 16; i++) q.R(X0 + 12 + i * 78, yc, 34, yf - yc, stripe, { opacity: 0.13 });
      q.R(X0, yf - 26, X1 - X0, 26, floor);
      q.R(X0, yf - 29, X1 - X0, 5, "#FFFFFF", { opacity: 0.18 });
      q.R(X0, yc, X1 - X0, 16, "#000000", { opacity: 0.22 });
    }
    room(560, 1e3, "#7E2A10", "#D9682A", "#FFC46A", "#4A1A0E");
    room(1040, 1480, "#122B45", "#2F6A90", "#9FD8FF", "#0D2033");
    q.R(1158, 625, 84, 104, "#4A1A0E", L);
    q.P("M1166,720 l20,-50 16,26 14,-34 18,58 Z", "#F2B33D", { opacity: 0.8 });
    q.R(740, 1140, 150, 150, "#0C1D30", { stroke: "#8FB7CF", "stroke-width": 12 });
    q.C(855, 1175, 15, "#F6E6C0");
    q.R(811, 1140, 8, 150, "#8FB7CF");
    q.R(740, 1211, 150, 8, "#8FB7CF");
    q.R(728, 1292, 174, 14, "#8FB7CF", L);
    q.P("M768,1292 v-34 q0,-12 12,-12 q12,0 12,12 v34 Z", "#4E9A62", L);
    q.R(762, 1280, 36, 14, "#B8652E");
    q.R(664, 1e3, X1 - 664, 40, "#6E4A3A", L);
    q.R(664, 1003, X1 - 664, 9, "#B98A68");
    for (i = 0; i < 15; i++) q.R(700 + i * 82, 1014, 5, 24, "#3A231B");
    q.R(650, 1480, X1 - 650, g - 1480, "#5B5560", L);
    for (i = 0; i < 26; i++) q.R(655 + i * 95 % 1240, 1500 + i % 3 * 27, 70, 20, "#6D6673", { rx: 5 });
    q.R(650, 1480, X1 - 650, 12, "#9A93A0");
    [980, 1260].forEach(function(x) {
      q.R(x, 1512, 110, 44, "#1C1824", L);
      q.R(x + 34, 1512, 5, 44, "#8B8494");
      q.R(x + 70, 1512, 5, 44, "#8B8494");
    });
    [[560, 640], [900, 1120], [1380, 1480]].forEach(function(a) {
      q.R(664, a[0], 36, a[1] - a[0], "#A8503A", L);
      for (j = a[0] + 18; j < a[1] - 6; j += 22) q.R(667, j, 30, 3, "#5E2A20");
    });
    [[640, 900, "#F2B33D"], [1120, 1380, "#7FB6D6"]].forEach(function(a) {
      q.R(646, a[1] - 8, 66, 16, "#E9DCC4", L);
      q.R(650, a[0] - 10, 58, 14, "#E9DCC4", L);
    });
    q.R(1700, 560, 36, 920, "#A8503A", L);
    return { top: 0, noLabel: true, outline: [[650, g], [650, 0], [1900, 0], [1900, g]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
