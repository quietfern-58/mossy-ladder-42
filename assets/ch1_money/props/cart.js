(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, uid = 0;
  S.registerProp("ch1_money/cart", function(s, k) {
    var w = +(s.w || 560), u = w / 560, front = s.part !== "back", B = k.body, i, O = "#14071A", M = "#D9DCEB", D = "#8C93B4", PK = "#FF4FA3";
    if (s.half) {
      var id = "cartclip" + uid++, cp = el("clipPath", { id }, B);
      el("path", { d: s.half === "l" ? "M-900,-1500 H-10 l30,360 -50,200 44,220 -36,200 24,520 H-900 Z" : "M900,-1500 H-10 l30,360 -50,200 44,220 -36,200 24,520 H900 Z" }, cp);
      B = el("g", { "clip-path": "url(#" + id + ")" }, B);
    }
    var g = el("g", { transform: s.flip ? "scale(" + u + ") translate(0,-650) scale(1,-1)" : "scale(" + u + ")" }, B);
    function L(x1, y1, x2, y2, c, t, o) {
      el("line", { x1, y1, x2, y2, stroke: c, "stroke-width": t, "stroke-linecap": "round", opacity: o == null ? 1 : o }, g);
    }
    function P(d, f, o) {
      return el("path", Object.assign({ d, fill: f }, o || {}), g);
    }
    function R(x, y, ww, h, f, o) {
      return el("rect", Object.assign({ x, y, width: ww, height: h, fill: f }, o || {}), g);
    }
    if (!front) {
      if (!s.half) k.shadow(w * 1.1);
      P("M-290,-560 L320,-520 L262,-206 L-222,-206 Z", "#1E0B28", { opacity: 0.72, stroke: D, "stroke-width": 9 });
      for (i = 1; i < 8; i++) L(-290 + i * 76, -555 + i * 5, -222 + i * 60, -206, D, 5, 0.7);
      if (!s.flip) [["#5BD1FF", -160, 92, 52], ["#FF7A59", -66, 84, 40], ["#FFD25A", 24, 90, 58], ["#B78CFF", 116, 88, 44], ["#FF4FA3", 196, 62, 60]].forEach(function(b) {
        R(b[1] - b[2] / 2, -206 - b[3], b[2], b[3], b[0], { stroke: O, "stroke-width": 6, rx: 5 });
      });
      if (s.tall) {
        [["#FF7A59", -210, 190, 150], ["#5BD1FF", -20, 170, 210], ["#FFD25A", 150, 150, 130]].forEach(function(b) {
          R(b[1] - b[2] / 2 + 20, -545 - b[3], b[2], b[3], b[0], { stroke: O, "stroke-width": 7, rx: 6 });
          R(b[1] + 12, -545 - b[3], 18, b[3], "#FFF3DD", { opacity: 0.85 });
        });
        P("M-270,-690 h250 l40,48 -40,48 h-250 Z", PK, { stroke: O, "stroke-width": 8, transform: "rotate(-14 -140 -650)" });
        P("M60,-800 h180 v96 h-180 Z", "#F3E3EE", { stroke: O, "stroke-width": 8, transform: "rotate(10 150 -750)" });
        L(150, -704, 150, -560, D, 12);
        [["%", 150, -722, 82, "#C8203F", "rotate(10 150 -750)"], ["SALE", -128, -624, 74, "#FFFFFF", "rotate(-14 -140 -650)"]].forEach(function(t) {
          el("text", { x: t[1], y: t[2], "text-anchor": "middle", "font-size": t[3], "font-weight": 900, "font-family": "'Inter','Segoe UI',Arial,sans-serif", fill: t[4], transform: t[5] }, g).textContent = t[0];
        });
      }
      return { top: (s.tall ? -860 : -580) * u, outline: [[-w * 0.55, 0], [-w * 0.55, -w], [w * 0.6, -w], [w * 0.6, 0]] };
    }
    L(-290, -556, -372, -640, M, 18);
    L(-392, -646, -340, -634, PK, 26);
    L(-250, -330, -236, -92, D, 16);
    P("M-250,-120 H250 L330,-66 H-250 Z", "#5D6386", { stroke: O, "stroke-width": 7 });
    L(262, -206, 250, -110, D, 16);
    [[-206, -46], [232, -46]].forEach(function(c) {
      el("circle", { cx: c[0], cy: c[1], r: 46, fill: "#1A1022", stroke: O, "stroke-width": 7 }, g);
      el("circle", { cx: c[0], cy: c[1], r: 22, fill: M }, g);
      L(c[0] - 14, c[1] - 14, c[0] + 14, c[1] + 14, "#5D6386", 6);
    });
    for (i = 1; i < 11; i++) L(-290 + i * 55.5, -556 + i * 3.6, -222 + i * 44, -206, M, 6, 0.85);
    [0.3, 0.6].forEach(function(f) {
      L(-290 + 68 * f, -560 + 354 * f, 320 - 58 * f, -520 + 314 * f, M, 7, 0.85);
    });
    P("M-290,-560 L320,-520 L262,-206 L-222,-206 Z", "none", { stroke: M, "stroke-width": 15, "stroke-linejoin": "round" });
    P("M322,-524 l42,26 -30,34 40,22 -36,32 34,26 -42,30 32,28 -46,26 24,28 -78,86 L320,-520 Z", "#F3E3EE", { stroke: O, "stroke-width": 7, "stroke-linejoin": "round" });
    P("M-296,-566 L326,-526", "none", { stroke: PK, "stroke-width": 20, "stroke-linecap": "round" });
    [[206, -590], [282, -584]].forEach(function(c) {
      el("circle", { cx: c[0], cy: c[1], r: 33, fill: "#FFF3DD", stroke: O, "stroke-width": 7 }, g);
      el("circle", { cx: c[0] + 12, cy: c[1] + 5, r: 12, fill: O }, g);
      L(c[0] - 34, c[1] - 40, c[0] + 28, c[1] - 24, O, 12);
    });
    return { top: (s.tall ? -860 : -660) * u, outline: [[-w * 0.65, 0], [-w * 0.65, -w * 1.1], [w * 0.65, -w * 1.1], [w * 0.65, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
