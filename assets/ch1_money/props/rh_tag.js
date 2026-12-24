(function(root) {
  var S = root.P3Set;
  if (!S || !S.registerProp) return;
  var U = S.util, el = U.svgEl, mix = U.mix, darken = U.darken, OL = "#24121C", FONT = "'Inter','Segoe UI','Helvetica Neue',Arial,sans-serif";
  function T(G) {
    return { R: function(x, y, w, h, f, o) {
      return el("rect", Object.assign({ x, y, width: w, height: h, fill: f }, o || {}), G);
    }, P: function(d, f, o) {
      return el("path", Object.assign({ d, fill: f }, o || {}), G);
    }, C: function(x, y, r, f, o) {
      return el("circle", Object.assign({ cx: x, cy: y, r, fill: f }, o || {}), G);
    }, X: function(x, y, s, f, t) {
      el("text", { x, y, "text-anchor": "middle", "font-size": s, "font-weight": 900, "font-family": FONT, fill: f }, G).textContent = t;
    } };
  }
  function box(w, h) {
    return { top: -h, w, h, outline: [[-w / 2, 0], [-w / 2, -h], [w / 2, -h], [w / 2, 0]] };
  }
  function wheel(t, x, y, r, ph) {
    t.C(x, y, r, "none", { stroke: "#1B1420", "stroke-width": r * 0.2 });
    t.C(x, y, r * 0.86, "none", { stroke: "#C9CED8", "stroke-width": r * 0.09 });
    for (var i = 0; i < 4; i++) {
      var a = (i * 45 + (ph ? 22.5 : 0)) * Math.PI / 180, c = Math.cos(a) * r * 0.86, s = Math.sin(a) * r * 0.86;
      t.P("M" + (x - c) + "," + (y - s) + " L" + (x + c) + "," + (y + s), "none", { stroke: "#E6E9F0", "stroke-width": Math.max(2, r * 0.06) });
    }
    t.C(x, y, r * 0.14, "#E0A93B", { stroke: "#1B1420", "stroke-width": 2 });
  }
  S.registerProp("ch1_money/rh_tag", function(s, k) {
    var t = T(k.body), w = s.w || 104, h = w * 0.62, L = String(s.text || "RENT|DUE").split("|");
    t.P("M" + -w / 2 + ",0 V" + -h + " H" + (w / 2 - 16) + " L" + w / 2 + "," + (-h + 16) + " V0 Z", s.color || "#E2413B", { stroke: OL, "stroke-width": 5, "stroke-linejoin": "round" });
    t.C(w / 2 - 15, -h + 17, 5, OL);
    L.forEach(function(x, i) {
      t.X(-3, -h / 2 + (L.length > 1 ? i ? w * 0.24 : -w * 0.02 : w * 0.09), w * (L.length > 1 ? 0.25 : 0.27), "#FFF6E4", x);
    });
    return box(w, h);
  });
})(typeof window !== "undefined" ? window : globalThis);
