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
  S.registerProp("ch1_money/dw_door", function(s, k) {
    var t = T(k.body), i, st = { stroke: OL, "stroke-width": 7, "stroke-linejoin": "round" };
    t.R(-30, -450, 60, 450, "#8B4A3A", st);
    for (i = 0; i < 5; i++) {
      t.R(-30, -430 + i * 92, 60, 18, "#E0A93B", { stroke: OL, "stroke-width": 4 });
      t.C(0, -421 + i * 92, 5, OL);
    }
    t.P("M-34,-18 H34 V0 L23,14 L11,0 L0,14 L-11,0 L-23,14 L-34,0 Z", "#C9CED8", { stroke: OL, "stroke-width": 5, "stroke-linejoin": "round" });
    return box(60, 450);
  });
})(typeof window !== "undefined" ? window : globalThis);
