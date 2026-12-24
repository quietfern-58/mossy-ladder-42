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
  S.registerProp("ch1_money/ap_theatre", function(s, k) {
    var t = tools(k.body), R = t.R, P = t.P, C = t.C, i, x;
    R(-1400, -2300, 2800, 2300, k.vgrad("#120305", "#3A0A10"));
    for (i = 0; i < 40; i++) {
      x = -1400 + i * 70;
      R(x, -1600, 70, 1560, i % 2 ? "#5E0E17" : "#741420");
      R(x + 8, -1600, 14, 1560, "#A32633", { opacity: 0.35 });
      R(x + 52, -1600, 18, 1560, "#2B0509", { opacity: 0.5 });
    }
    R(-1400, -1600, 2800, 1560, k.grad("l", [[0, "#0B0203", 0.72], [0.55, "#1C0408", 0.5], [1, "#2B0509", 0]], { x1: 0, y1: 0, x2: 0, y2: 1 }));
    for (i = 0; i < 12; i++) {
      x = -1380 + i * 230;
      P("M" + x + ",-1900 h230 v360 q-115,150 -230,0 Z", "#8E1824", { stroke: "#2B0509", "stroke-width": 6 });
      P("M" + (x + 4) + ",-1545 q111,146 222,0", "none", { stroke: "#D9A441", "stroke-width": 14, "stroke-dasharray": "7 4" });
      P("M" + (x + 4) + ",-1560 q111,146 222,0", "none", { stroke: "#F3CF7A", "stroke-width": 4 });
    }
    R(-1400, -1452, 2800, 16, "#1B1416", { stroke: "#6B5A3A", "stroke-width": 3 });
    [-1, 1].forEach(function(d) {
      var g = el("g", { transform: "scale(" + d + ",1)" }, k.body), q = tools(g);
      for (var j = 0; j < 5; j++) q.P("M" + (610 + j * 62) + ",-1700 h62 C" + (680 + j * 58) + ",-1100 " + (760 + j * 30) + ",-900 " + (790 + j * 22) + ",-640 h-22 C" + (740 + j * 30) + ",-900 " + (640 + j * 58) + ",-1100 " + (610 + j * 62) + ",-1700 Z", j % 2 ? "#A31E2B" : "#C02A38", { stroke: "#3A070D", "stroke-width": 3 });
      for (j = 0; j < 5; j++) q.P("M" + (768 + j * 22) + ",-640 h22 L" + (770 + j * 50) + ",-40 h-50 Z", j % 2 ? "#A31E2B" : "#B82736", { stroke: "#3A070D", "stroke-width": 3 });
      q.R(756, -662, 134, 34, "#E3B54A", { rx: 14, stroke: "#4A2F10", "stroke-width": 4 });
    });
    P("M-1400,-46 H1400 V72 H-1400 Z", k.vgrad("#8A5230", "#5E3219"));
    R(-1400, -48, 2800, 5, "#C98A55", { opacity: 0.55 });
    for (i = -16; i <= 16; i++) P("M" + i * 82 + ",-46 L" + i * 104 + ",72", "none", { stroke: "#3A1C0C", "stroke-width": 3, opacity: 0.6 });
    R(-1400, -12, 2800, 3, "#3A1C0C", { opacity: 0.45 });
    R(-1400, 72, 2800, 12, "#E3B54A");
    R(-1400, 84, 2800, 86, k.vgrad("#5A0F18", "#240508"));
    R(-1400, 162, 2800, 8, "#A8741C", { opacity: 0.8 });
    for (i = -11; i <= 11; i++) {
      x = i * 118;
      k.noshard(P("M" + (x - 26) + ",66 L" + (x - 70) + ",-60 H" + (x + 70) + " L" + (x + 26) + ",66 Z", "#FFD98A", { opacity: 0.07 }));
      P("M" + (x - 26) + ",74 a26,24 0 0 1 52,0 Z", "#F6C75A", { stroke: "#4A2F10", "stroke-width": 4 });
    }
    R(-1400, 170, 2800, 1100, k.vgrad("#120405", "#060102"));
    return { top: -2300, noLabel: true };
  });
})(typeof window !== "undefined" ? window : globalThis);
