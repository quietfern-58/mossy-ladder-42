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
  S.registerProp("ch1_money/payroom", function(s, k) {
    var q = kit(k), W = +(s.w || 1500), i;
    q.R(-W / 2, -1500, W, 1500, k.vgrad("#3A200C", "#9A5A1C"));
    q.R(-W / 2, 0, W, 1100, k.vgrad("#7A4718", "#241306"));
    q.R(-W / 2, -5, W, 12, "#FFE9A8");
    for (i = 0; i < 7; i++) q.P("M" + (-W / 2 + 60 + i * 230) + ",-1500 l150,0 60,1500 h-270 Z", "#FFF1C2", { opacity: 0.09 });
    for (i = 0; i < 5; i++) {
      var x = -W / 2 + 120 + i * 320;
      q.R(x - 34, -900, 68, 900, "#8A561C", { stroke: "#3A200C", "stroke-width": 6 });
      q.R(x - 54, -930, 108, 40, "#B07A2A", { stroke: "#3A200C", "stroke-width": 6 });
      q.R(x - 54, -36, 108, 38, "#B07A2A", { stroke: "#3A200C", "stroke-width": 6 });
    }
    return { top: -1500, outline: [[-W / 2, 0], [-W / 2, -1500], [W / 2, -1500], [W / 2, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
