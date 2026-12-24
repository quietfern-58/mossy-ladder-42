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
  S.registerProp("ch1_money/window", function(s, k) {
    var q = kit(k), O = "#12061A";
    q.R(-190, -720, 380, 720, "#2A1030", { stroke: O, "stroke-width": 8 });
    q.R(-206, -742, 412, 34, "#4B2448", { rx: 6, stroke: O, "stroke-width": 6 });
    q.R(-130, -470, 260, 300, k.vgrad("#3B2B3A", "#6B5240"), { stroke: "#7A5A3A", "stroke-width": 14 });
    q.P("M0,-466 L-90,-184 H90 Z", "#FFE2A0", { opacity: 0.22 });
    q.R(-60, -214, 120, 34, "#7A5A3A", { stroke: O, "stroke-width": 5 });
    q.R(-150, -166, 300, 24, "#B98A55", { stroke: O, "stroke-width": 5 });
    return { top: -742, outline: [[-190, 0], [-190, -720], [190, -720], [190, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
