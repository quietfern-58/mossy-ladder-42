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
  S.registerProp("ch1_money/lamp", function(s, k) {
    var q = kit(k), b = +(s.bend || 0), m = Math.abs(b), tx = 250 * b, ty = -720 + 210 * m, O = "#12061A", d = "M0,0 V-300 Q0," + (-560 - 60 * m) + " " + tx + "," + ty;
    q.P(d, "none", { stroke: O, "stroke-width": 34, "stroke-linecap": "round" });
    q.P(d, "none", { stroke: "#6E6A94", "stroke-width": 22, "stroke-linecap": "round" });
    q.R(-34, -40, 68, 42, "#4A4668", { stroke: O, "stroke-width": 6, rx: 6 });
    q.C(tx, ty - 20, 130, "#FFE9A8", { opacity: 0.16 });
    q.C(tx, ty - 20, 46, "#FFF1C2", { stroke: O, "stroke-width": 7 });
    return { top: ty - 70, outline: [[-30, 0], [-30, ty], [30, ty], [30, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
