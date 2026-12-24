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
  S.registerProp("ch1_money/rh_chain", function(s, k) {
    var t = T(k.body), w = s.w || 1400, d = s.dir || -1, n = Math.floor(w / 26), i, c = s.color || "#D8433F", up = +(s.up || 31), Y = function(i2) {
      return s.tight ? -up : -Math.max(0, up * (1 - i2 * 26 / (up * 1.9))) - 7 - 3 * Math.sin(i2 * 1.1);
    };
    for (i = 0; i < n; i++) {
      var x = d * (13 + i * 26), y = Y(i);
      if (i % 2) el("ellipse", { cx: x, cy: y, rx: 16, ry: 8, fill: "none", stroke: OL, "stroke-width": 11 }, k.body);
      else t.R(x - 15, y - 4, 30, 8, OL, { rx: 4, stroke: OL, "stroke-width": 5 });
    }
    for (i = 0; i < n; i++) {
      x = d * (13 + i * 26);
      y = Y(i);
      if (i % 2) el("ellipse", { cx: x, cy: y, rx: 16, ry: 8, fill: "none", stroke: c, "stroke-width": 5 }, k.body);
      else t.R(x - 14, y - 3, 28, 6, mix(c, "#ffffff", 0.25), { rx: 3 });
    }
    return { top: -44, noLabel: true, outline: [[0, 0], [0, -44], [d * w, -44], [d * w, 0]] };
  });
})(typeof window !== "undefined" ? window : globalThis);
