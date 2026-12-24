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
  S.registerProp("ch1_money/ff_sky", function(s, k) {
    var q = kit(k.body), i, j;
    var day = s.time === "day", g = 1580;
    q.R(-700, -500, 3600, g + 500, day ? k.vgrad("#5AA9D6", "#FFE3A6") : k.vgrad("#120E2B", "#7A3B5E"));
    if (day) {
      q.C(330, 820, 190, "#FFF3C4", { opacity: 0.35 });
      q.C(330, 820, 105, "#FFF6D8");
      q.P("M60,470 q30,-60 90,-40 q40,-50 95,0 q60,-6 60,40 Z", "#FFFFFF", { opacity: 0.75 });
      q.P("M1500,150 q30,-60 90,-40 q40,-50 95,0 q60,-6 60,40 Z", "#FFFFFF", { opacity: 0.7 });
    } else {
      q.C(420, 330, 52, "#F6E6C0");
      q.C(442, 318, 46, "#2A1A3E");
      for (i = 0; i < 40; i++) q.C(-300 + i * 367 % 2500, -100 + i * 211 % 760, 2 + i % 3, "#F6E6C0", { opacity: 0.5 });
    }
    var hs = day ? ["#8FA7B5", "#A7B6BC", "#7F98A8"] : ["#251738", "#2E1B40", "#1E1330"], win = day ? "#D9ECF2" : "#F2B35A";
    for (i = 0; i < 13; i++) {
      var x = -640 + i * 260, h = 380 + i * 83 % 230, c = hs[i % 3];
      q.P("M" + x + "," + g + " V" + (g - h) + " l120,-90 120,90 V" + g + " Z", c);
      for (j = 0; j < 6; j++) if ((i * 5 + j * 3) % 4) q.R(x + 38 + j % 2 * 100, g - h + 40 + (j / 2 | 0) * 105, 50, 62, win, { opacity: (i + j) % 3 ? 0.55 : 0.2, rx: 4 });
    }
    q.R(-700, g, 3600, 60, day ? "#B9B2A4" : "#5A4A62");
    q.R(-700, g, 3600, 8, day ? "#E4DCCB" : "#80688A");
    q.R(-700, g + 60, 3600, 18, day ? "#8C867B" : "#3A2E44");
    for (i = 0; i < 22; i++) q.R(-700 + i * 170, g + 8, 4, 52, "#000000", { opacity: 0.18 });
    q.R(-700, g + 78, 3600, 900, day ? k.vgrad("#5C6068", "#3A3D45") : k.vgrad("#241C30", "#120D1A"));
    for (i = 0; i < 16; i++) q.R(-660 + i * 240, g + 190, 130, 16, "#F0DDA0", { opacity: day ? 0.8 : 0.45 });
    return { top: 0, noLabel: true, outline: [[-700, 2400], [-700, 0], [2900, 0], [2900, 2400]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
