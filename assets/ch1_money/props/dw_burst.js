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
  S.registerProp("ch1_money/dw_burst", function(s, k) {
    var t = T(k.body), r = +(s.r || 150), c = s.color || "#FFD35A", i;
    for (i = 0; i < 16; i++) {
      var a = i * Math.PI / 8, q = i % 2 ? 0.72 : 1;
      t.P("M" + Math.cos(a) * r * 0.25 + "," + (-r + Math.sin(a) * r * 0.25) + " L" + Math.cos(a) * r * q + "," + (-r + Math.sin(a) * r * q), "none", { stroke: i % 2 ? "#FFFFFF" : c, "stroke-width": 8, "stroke-linecap": "round" });
      t.C(Math.cos(a) * r * (q + 0.1), -r + Math.sin(a) * r * (q + 0.1), 7, c);
    }
    return box(r * 2, r * 2);
  });
})(typeof window !== "undefined" ? window : globalThis);
