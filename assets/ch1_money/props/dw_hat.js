(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#0B0F24", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif";
  function T(G) {
    return { R: function(x, y, w, h, f, o) {
      return el("rect", Object.assign({ x, y, width: w, height: h, fill: f }, o || {}), G);
    }, P: function(d, f, o) {
      return el("path", Object.assign({ d, fill: f }, o || {}), G);
    }, C: function(x, y, r, f, o) {
      return el("circle", Object.assign({ cx: x, cy: y, r, fill: f }, o || {}), G);
    }, X: function(x, y, s, f, t, o) {
      el("text", Object.assign({ x, y, "text-anchor": "middle", "font-size": s, "font-weight": 900, "font-family": FONT, fill: f }, o || {}), G).textContent = t;
    } };
  }
  function box(w, h) {
    return { top: -h, w, h, noLabel: true, outline: [[-w / 2, 0], [-w / 2, -h], [w / 2, -h], [w / 2, 0]] };
  }
  S.registerProp("ch1_money/dw_hat", function(s, k) {
    var t = T(k.body), st = { stroke: OL, "stroke-width": 5, "stroke-linejoin": "round" };
    t.P("M-30,0 L0,-62 L30,0 Z", s.color || "#FFD35A", st);
    t.P("M-20,-20 L14,-34 L20,-22 L-26,-6 Z", "#FF4FA3");
    t.C(0, -64, 10, "#7FE3FF", { stroke: OL, "stroke-width": 4 });
    return box(60, 72);
  });
})(typeof window !== "undefined" ? window : globalThis);
