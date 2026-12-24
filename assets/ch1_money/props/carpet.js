(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var el = S.util.svgEl;
  function kit(k) {
    var B = k.body;
    return { R: function(x, y, w, h, f, o) {
      return el("rect", Object.assign({ x, y, width: w, height: h, fill: f }, o || {}), B);
    }, P: function(d, f, o) {
      return el("path", Object.assign({ d, fill: f }, o || {}), B);
    }, C: function(x, y, r, f, o) {
      return el("circle", Object.assign({ cx: x, cy: y, r, fill: f }, o || {}), B);
    } };
  }
  S.registerProp("ch1_money/carpet", function(s, k) {
    var q = kit(k), w = +(s.w || 900), i;
    q.P("M" + -w / 2 + ",-10 H" + w / 2 + " L" + (w / 2 + 26) + ",62 H" + (-w / 2 - 26) + " Z", "#D6213F", { stroke: "#3A0712", "stroke-width": 7, "stroke-linejoin": "round" });
    q.R(-w / 2 - 2, -2, w + 4, 8, "#FFD25A");
    q.R(-w / 2 - 18, 46, w + 36, 8, "#FFD25A");
    for (i = 0; i < w / 100 - 1; i++) q.P("M" + (-w / 2 + 84 + i * 100) + ",38 l-30,-12 30,-12", "none", { stroke: "#FFD9DF", "stroke-width": 9, "stroke-linecap": "round", "stroke-linejoin": "round" });
    if (s.roll) {
      q.C(w / 2 + 8, -18, 78, "#D6213F", { stroke: "#3A0712", "stroke-width": 7 });
      q.C(w / 2 + 8, -18, 52, "none", { stroke: "#FFD25A", "stroke-width": 7 });
      q.C(w / 2 + 8, -18, 22, "#7E1026");
    }
    return { top: -30, outline: [[-w / 2, 0], [-w / 2, -16], [w / 2, -16], [w / 2, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
