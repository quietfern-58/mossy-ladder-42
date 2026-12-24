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
  S.registerProp("ch1_money/dw_flat", function(s, k) {
    var t = T(k.body), st = { stroke: OL, "stroke-width": 6, "stroke-linejoin": "round" };
    t.P("M-150,-3 q18,-14 44,-14 h200 q38,0 56,14 q-60,8 -150,8 t-150,-8 Z", "#C0202C", st);
    t.R(62, -40, 58, 34, "#E23B3B", Object.assign({ rx: 10 }, st));
    t.C(80, -27, 9, "#FFE9C9", { stroke: OL, "stroke-width": 3 });
    t.C(104, -29, 11, "#FFE9C9", { stroke: OL, "stroke-width": 3 });
    t.C(82, -27, 3, OL);
    t.C(107, -29, 3, OL);
    t.P("M-150,-6 l-26,-16 M-140,-10 l-14,-24 M150,-4 l24,-14", "none", { stroke: "#C0202C", "stroke-width": 12, "stroke-linecap": "round" });
    return box(300, 40);
  });
})(typeof window !== "undefined" ? window : globalThis);
