(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var el = S.util.svgEl, T = { spring: "#59B35E", summer: "#A9B83B", autumn: "#C9722E", winter: "#F1F6FA" };
  S.registerProp("ch1_money/gr_island", function(s, k) {
    var w = +(s.w || 420), c = T[s.tone] || T.spring, B = k.body, i;
    el("path", { d: "M" + -w / 2 + ",0 H" + w / 2 + " Q" + w * 0.56 + ",120 " + w * 0.42 + ",1400 H" + -w * 0.42 + " Q" + -w * 0.56 + ",120 " + -w / 2 + ",0 Z", fill: k.vgrad("#8A5A36", "#3D2616"), stroke: "#2A180C", "stroke-width": 7, "stroke-linejoin": "round" }, B);
    for (i = 0; i < 7; i++) el("ellipse", { cx: -w * 0.36 + i * 97 % (w * 0.74), cy: 70 + i * 61 % 250, rx: 20, ry: 11, fill: "#5C3A22" }, B);
    var d = "M" + (-w / 2 - 12) + ",-4 H" + (w / 2 + 12);
    for (i = 0; i < 10; i++) d += " q" + -(w + 24) / 40 + "," + (30 + i * 13 % 20) + " " + -(w + 24) / 20 + ",0 t" + -(w + 24) / 20 + ",0";
    el("path", { d: d + " Z", fill: c, stroke: "#1E3318", "stroke-width": 5, "stroke-linejoin": "round", opacity: 1 }, B);
    return { top: 0, outline: [[-w / 2, 300], [-w / 2, 0], [w / 2, 0], [w / 2, 300]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
