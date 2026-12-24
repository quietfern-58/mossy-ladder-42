(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#170A1E";
  function turned(B, w, h, rot) {
    if (!rot) return el("g", {}, B);
    var a = rot * Math.PI / 180, H = (w * Math.abs(Math.sin(a)) + h * Math.abs(Math.cos(a))) / 2;
    return el("g", { transform: "translate(0," + -H + ") rotate(" + rot + ") translate(0," + h / 2 + ")" }, B);
  }
  function tools(G) {
    return { R: function(x, y, w, h, f, o) {
      return el("rect", Object.assign({ x, y, width: w, height: h, fill: f }, o || {}), G);
    }, P: function(d, f, o) {
      return el("path", Object.assign({ d, fill: f }, o || {}), G);
    }, C: function(x, y, r, f, o) {
      return el("circle", Object.assign({ cx: x, cy: y, r, fill: f }, o || {}), G);
    } };
  }
  function box(w, h, rot) {
    var t = rot && Math.abs(Math.sin(rot * Math.PI / 180)) > 0.7, W = t ? h : w, H = t ? w : h;
    return { top: -H, w: W, h: H, outline: [[-W / 2, 0], [-W / 2, -H], [W / 2, -H], [W / 2, 0]] };
  }
  S.registerProp("ch1_money/ap_house", function(s, k) {
    var t = tools(k.body), R = t.R, P = t.P, C = t.C, i, st = { stroke: OL, "stroke-width": 6, "stroke-linejoin": "round" };
    if (s.part === "roof") {
      P("M-385,0 L-300,-150 H300 L385,0 Z", "#7A2BA3", st);
      for (i = 0; i < 4; i++) for (var j = 0; j < 12; j++) {
        var y = -118 + i * 32, x = -330 + j * 58 + i % 2 * 28, hw = 300 + (150 + y) * 0.55;
        if (Math.abs(x + 28) < hw - 30) P("M" + x + "," + y + " h54 v14 a27,14 0 0 1 -54,0 Z", (i + j) % 3 ? "#9A44C4" : "#B565DB", { stroke: "#4A1868", "stroke-width": 3 });
      }
      R(-385, -8, 770, 18, "#E3B54A", Object.assign({}, st, { rx: 6 }));
      R(170, -205, 56, 80, "#5A2178", st);
      R(162, -214, 72, 16, "#E3B54A", st);
      return { top: -150, w: 770, h: 150, noLabel: true, outline: [[-385, 0], [-300, -150], [300, -150], [385, 0]] };
    }
    k.shadow(720);
    if (s.part === "ruin") {
      R(-350, -14, 700, 18, "#5A2178", st);
      P("M-345,-14 v-70 l8,-14 8,20 6,-10 v74 Z", "#7A2BA3", st);
      P("M-70,-14 v-46 l9,-16 6,18 6,-6 v50 Z", "#7A2BA3", st);
      P("M228,-14 v-60 l8,10 8,-22 6,14 v58 Z", "#7A2BA3", st);
      P("M322,-14 v-40 l10,-18 9,16 v42 Z", "#7A2BA3", st);
      return { top: -90, w: 700, h: 90, noLabel: true };
    }
    R(-345, -335, 280, 335, k.vgrad("#5B2A78", "#48205F"), st);
    for (i = 0; i < 6; i++) R(-332 + i * 46, -330, 16, 316, "#6E378E", { opacity: 0.7 });
    R(-340, -262, 122, 250, "#8A56A8", { rx: 22, opacity: 0.8 });
    P("M-214,-162 h148 v24 h-14 v126 h-20 v-126 h-80 v126 h-20 v-126 h-14 Z", "#8A56A8", { opacity: 0.8 });
    R(-65, -335, 300, 335, "#1E0A2A", st);
    for (i = 0; i < 4; i++) R(-34 + i * 76, -332, 14, 326, "#5E3A22", { stroke: "#2A160A", "stroke-width": 3 });
    R(235, -335, 110, 335, "#1E0A2A", st);
    R(235, -335, 110, 58, "#6E2C93", st);
    C(290, -306, 15, "#F6D98A", { stroke: OL, "stroke-width": 4 });
    R(-350, -12, 700, 16, "#E3B54A", st);
    [-350, -72, 228, 338].forEach(function(x2) {
      R(x2, -340, 14, 330, "#8E3BB5", { stroke: OL, "stroke-width": 4 });
    });
    return { top: -340, w: 700, h: 340, noLabel: true };
  });
})(typeof window !== "undefined" ? window : globalThis);
